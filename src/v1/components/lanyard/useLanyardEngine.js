import { useEffect, useRef } from 'react';

import { placeHanging, stepSimulation } from './lanyardPhysics';
import { createBandUpdater, createPhysicsParams } from './lanyardBandRenderer';
import { attachLanyardPointer } from './lanyardPointer';
import { createLanyardScene } from './lanyardScene';

export const useLanyardEngine = (settings) => {
  const containerRef = useRef(null);
  const settingsRef = useRef(null);
  const applyRef = useRef(null);

  settingsRef.current = settings;

  useEffect(() => {
    applyRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let raf = 0;
    let last = performance.now();
    let time = 0;
    let visible = true;
    let alive = true;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const start = () => {
      if (raf || !visible || !alive) return;
      sceneApi.sim.calm = 0;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const sceneApi = createLanyardScene({
      container,
      settingsRef,
      reducedMotion,
      isAlive: () => alive,
      onStart: start,
    });
    if (!sceneApi) return undefined;

    const {
      renderer,
      canvas,
      scene,
      camera,
      cardGroup,
      cardMeshes,
      bandGeometry,
      clampGroup,
      sim,
      view,
      getLayout,
      getStrapScale,
      getTileRatio,
      apply,
      dispose,
    } = sceneApi;

    const updateBand = createBandUpdater({ sim, camera, bandGeometry, clampGroup });

    const render = () => {
      cardGroup.position.copy(sim.body.position);
      cardGroup.quaternion.copy(sim.body.quaternion);
      updateBand(getStrapScale(), getTileRatio());
      renderer.render(scene, camera);
    };

    function tick(now) {
      raf = 0;
      if (!alive) return;
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
      last = now;
      time += dt;
      const current = createPhysicsParams(settingsRef.current, reducedMotion);
      stepSimulation(sim, dt, current, time);
      const body = sim.body;
      if (!Number.isFinite(body.position.x + body.position.y + body.position.z + body.quaternion.w)) {
        sim.grab = null;
        placeHanging(sim, getLayout(), false);
      }
      render();
      const resting = sim.calm > 1.2 && !sim.grab && current.breeze === 0;
      if (visible && !resting) raf = requestAnimationFrame(tick);
    }

    const detachPointer = attachLanyardPointer({
      canvas,
      container,
      camera,
      cardGroup,
      cardMeshes,
      sim,
      settingsRef,
      start,
    });

    const resize = () => {
      view.width = Math.max(1, container.clientWidth);
      view.height = Math.max(1, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(view.width, view.height, false);
      apply();
      render();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    intersectionObserver.observe(container);
    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    applyRef.current = apply;
    resize();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      applyRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      detachPointer();
      dispose();
    };
  }, []);

  return containerRef;
};
