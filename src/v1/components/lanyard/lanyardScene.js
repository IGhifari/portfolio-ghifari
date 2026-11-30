import * as THREE from 'three';

import {
  ANCHORS,
  BEVEL,
  CLAMP_BODY,
  EYELET_RADIUS,
  FACE_WIDTH,
  FINISHES,
  FOIL_FRAGMENT_BODY,
  FOIL_FRAGMENT_HEAD,
  FOIL_VERTEX_BODY,
  FOIL_VERTEX_HEAD,
  FOV,
  METALS,
  RING_RADIUS,
  RING_TUBE,
  SAMPLES,
  STRAP_WIDTH,
  THICKNESS,
} from './lanyardShaders';
import {
  buildBandGeometry,
  buildCardGeometry,
  buildClampGeometry,
  buildEnvironment,
  buildGrainTexture,
  buildWeaveTexture,
  cardLayout,
  clamp,
  loadImage,
  makeCanvasTexture,
  mix,
  paintFace,
  paintStrap,
  parseColor,
} from './lanyardGeometry';
import {
  configureSimulation,
  createSimulation,
  placeHanging,
} from './lanyardPhysics';

export const createLanyardScene = ({
  container,
  settingsRef,
  reducedMotion,
  isAlive,
  onStart,
}) => {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  const canvas = renderer.domElement;
  canvas.className = 'block w-full h-full';
  canvas.setAttribute('aria-hidden', 'true');
  container.appendChild(canvas);

  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const scene = new THREE.Scene();
  const environment = buildEnvironment(renderer);
  scene.environment = environment.texture;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 60);
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
  keyLight.position.set(-2.5, 4, 6);
  const fillLight = new THREE.DirectionalLight(0xffffff, 0.35);
  fillLight.position.set(3, -1, 4);
  scene.add(keyLight, fillLight);

  const imageCache = new Map();
  const images = { front: null, back: null, strap: null };
  const frontCanvas = document.createElement('canvas');
  const backCanvas = document.createElement('canvas');
  const strapCanvas = document.createElement('canvas');
  const frontTexture = makeCanvasTexture(frontCanvas, anisotropy);
  const backTexture = makeCanvasTexture(backCanvas, anisotropy);
  const strapTexture = makeCanvasTexture(strapCanvas, anisotropy);
  strapTexture.wrapS = THREE.ClampToEdgeWrapping;
  strapTexture.wrapT = THREE.RepeatWrapping;
  const grain = buildGrainTexture();
  const weave = buildWeaveTexture();
  const foilUniforms = {
    foilStrength: { value: 0 },
    foilAspect: { value: 1.4 },
    foilKey: { value: new THREE.Vector3() },
    foilFill: { value: new THREE.Vector3() },
    foilTop: { value: new THREE.Vector3() },
  };
  const injectFoil = (shader) => {
    Object.assign(shader.uniforms, foilUniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${FOIL_VERTEX_HEAD}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n${FOIL_VERTEX_BODY}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${FOIL_FRAGMENT_HEAD}`)
      .replace('#include <opaque_fragment>', `${FOIL_FRAGMENT_BODY}\n#include <opaque_fragment>`);
  };

  const frontMaterial = new THREE.MeshPhysicalMaterial({
    map: frontTexture,
    normalMap: grain,
    normalScale: new THREE.Vector2(0.06, 0.06),
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -4,
  });
  const backMaterial = new THREE.MeshPhysicalMaterial({
    map: backTexture,
    normalMap: grain,
    normalScale: new THREE.Vector2(0.06, 0.06),
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -4,
  });
  frontMaterial.onBeforeCompile = injectFoil;
  backMaterial.onBeforeCompile = injectFoil;
  const edgeMaterial = new THREE.MeshPhysicalMaterial({
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 4,
  });
  const metalMaterial = new THREE.MeshStandardMaterial({ metalness: 1 });
  const bandMaterial = new THREE.MeshPhysicalMaterial({
    map: strapTexture,
    normalMap: weave,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughness: 0.68,
    sheen: 1,
    sheenRoughness: 0.42,
    sheenColor: new THREE.Color(0.32, 0.32, 0.34),
    side: THREE.DoubleSide,
  });

  const cardGroup = new THREE.Group();
  const bodyMesh = new THREE.Mesh(undefined, edgeMaterial);
  const frontMesh = new THREE.Mesh(undefined, frontMaterial);
  const backMesh = new THREE.Mesh(undefined, backMaterial);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(RING_RADIUS, RING_TUBE, 18, 72), metalMaterial);
  ring.rotation.y = Math.PI / 2 - 0.7;
  cardGroup.add(bodyMesh, frontMesh, backMesh, ring);
  scene.add(cardGroup);

  const bandGeometry = buildBandGeometry(SAMPLES);
  const band = new THREE.Mesh(bandGeometry, bandMaterial);
  band.frustumCulled = false;
  scene.add(band);

  const clampGroup = new THREE.Group();
  const clampMesh = new THREE.Mesh(buildClampGeometry(STRAP_WIDTH), metalMaterial);
  clampMesh.position.y = EYELET_RADIUS + CLAMP_BODY / 2 - 0.004;
  const eyelet = new THREE.Mesh(new THREE.TorusGeometry(EYELET_RADIUS, 0.0105, 14, 40), metalMaterial);
  clampGroup.add(clampMesh, eyelet);
  scene.add(clampGroup);

  const sim = createSimulation();
  const view = { width: 1, height: 1 };
  let layout = cardLayout('portrait', 0.3);
  let applied = {};
  let strapScale = STRAP_WIDTH;
  let tileRatio = 2;
  let placed = false;
  let imageToken = 0;

  const paintFaces = () => {
    const s = settingsRef.current;
    const color = parseColor(s.cardColor, [1, 1, 1]);
    const width = FACE_WIDTH;
    const height = Math.round((FACE_WIDTH * layout.height) / layout.width);
    if (frontCanvas.width !== width || frontCanvas.height !== height) {
      frontCanvas.width = width;
      frontCanvas.height = height;
      backCanvas.width = width;
      backCanvas.height = height;
      frontTexture.dispose();
      backTexture.dispose();
    }
    paintFace(frontCanvas, images.front, color, s.imageFit);
    paintFace(backCanvas, images.back || images.front, color, s.imageFit);
    frontTexture.needsUpdate = true;
    backTexture.needsUpdate = true;
    onStart();
  };

  const repaintStrap = () => {
    const s = settingsRef.current;
    tileRatio = paintStrap(strapCanvas, images.strap, parseColor(s.strapColor, [0.07, 0.07, 0.07]));
    weave.repeat.set(2, 2 * tileRatio);
    strapTexture.dispose();
    strapTexture.needsUpdate = true;
    onStart();
  };

  const frameView = () => {
    const s = settingsRef.current;
    const aspect = view.width / view.height;
    let viewHeight = layout.height / clamp(s.size, 0.15, 0.9);
    const minimumWidth = layout.width / 0.72;
    if (viewHeight * aspect < minimumWidth) viewHeight = minimumWidth / aspect;
    const viewWidth = viewHeight * aspect;
    camera.aspect = aspect;
    camera.position.set(0, 0, viewHeight / 2 / Math.tan((FOV * Math.PI) / 360));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    foilUniforms.foilKey.value.set(-2.5, 4, 6).normalize().transformDirection(camera.matrixWorldInverse);
    foilUniforms.foilFill.value.set(3, -1, 4).normalize().transformDirection(camera.matrixWorldInverse);
    foilUniforms.foilTop.value.set(0.5, 4.5, 8).normalize().transformDirection(camera.matrixWorldInverse);
    const maxContainerWidth = Math.min(view.width, 1152);
    const containerRatio = maxContainerWidth / Math.max(1, view.width);
    const rawAnchorOffset = (ANCHORS[s.anchor] ?? 0.5) - 0.5;
    const anchorX = rawAnchorOffset * viewWidth * containerRatio;
    const topOffsetWorld = s.anchorOffsetY > 0 ? (s.anchorOffsetY / view.height) * viewHeight : -0.2;
    const anchorY = viewHeight / 2 - topOffsetWorld;
    const cardTop = anchorY - viewHeight * mix(0.12, 0.42, clamp(s.strapLength, 0, 1));
    const hangTop = cardTop + (layout.hangY - layout.height / 2);
    sim.anchor.set(anchorX, anchorY, 0);
    configureSimulation(sim, layout, anchorY - hangTop);
    sim.nodes[0].copy(sim.anchor);
    sim.previous[0].copy(sim.anchor);
  };

  const apply = () => {
    const s = settingsRef.current;
    const layoutKey = `${s.orientation}|${s.cornerRadius}`;
    if (layoutKey !== applied.layoutKey) {
      layout = cardLayout(s.orientation, s.cornerRadius);
      const geometry = buildCardGeometry(layout);
      bodyMesh.geometry.dispose();
      frontMesh.geometry.dispose();
      backMesh.geometry.dispose();
      bodyMesh.geometry = geometry.body;
      frontMesh.geometry = geometry.face;
      backMesh.geometry = geometry.face.clone();
      frontMesh.position.z = THICKNESS / 2 + BEVEL + 0.002;
      backMesh.rotation.y = Math.PI;
      backMesh.position.z = -(THICKNESS / 2 + BEVEL + 0.002);
      ring.position.set(0, layout.ringY, 0);
      applied.framingKey = '';
    }
    const framingKey = `${layoutKey}|${s.size}|${s.anchor}|${s.anchorOffsetY}|${s.strapLength}|${view.width}|${view.height}`;
    if (framingKey !== applied.framingKey) {
      frameView();
      if (!placed) {
        placeHanging(sim, layout, s.intro && !reducedMotion);
        placed = true;
      } else if (layoutKey !== applied.layoutKey) {
        placeHanging(sim, layout, false);
      }
    }

    const imageKey = `${s.frontImage}|${s.backImage}|${s.strapImage}`;
    if (imageKey !== applied.imageKey) {
      const token = ++imageToken;
      Promise.all([
        loadImage(imageCache, s.frontImage),
        loadImage(imageCache, s.backImage),
        loadImage(imageCache, s.strapImage),
      ]).then(([front, back, strap]) => {
        if (!isAlive() || token !== imageToken) return;
        images.front = front;
        images.back = back;
        images.strap = strap;
        paintFaces();
        repaintStrap();
      });
    }
    const faceKey = `${layoutKey}|${s.cardColor}|${s.imageFit}`;
    if (faceKey !== applied.faceKey) paintFaces();
    if (s.strapColor !== applied.strapColor) repaintStrap();

    const finish = FINISHES[s.finish] || FINISHES.glossy;
    const card = parseColor(s.cardColor, [1, 1, 1]);
    [frontMaterial, backMaterial].forEach(material => {
      material.roughness = finish.roughness;
      material.metalness = finish.metalness;
      material.clearcoat = finish.clearcoat;
      material.clearcoatRoughness = finish.clearcoatRoughness;
      material.anisotropy = finish.anisotropy;
    });
    foilUniforms.foilStrength.value = finish.foil;
    foilUniforms.foilAspect.value = layout.height / layout.width;
    edgeMaterial.color.setRGB(card[0] * 0.92, card[1] * 0.92, card[2] * 0.92, THREE.SRGBColorSpace);
    edgeMaterial.roughness = Math.min(finish.roughness, 0.35);
    edgeMaterial.metalness = finish.metalness;
    edgeMaterial.clearcoat = 1;
    edgeMaterial.clearcoatRoughness = 0.08;
    const metalLook = METALS[s.metal] || METALS.silver;
    metalMaterial.color.set(metalLook.color);
    metalMaterial.roughness = metalLook.roughness;
    strapScale = STRAP_WIDTH * clamp(s.strapWidth, 0.4, 2);
    if (strapScale !== applied.strapScale) {
      clampMesh.geometry.dispose();
      clampMesh.geometry = buildClampGeometry(strapScale);
    }
    canvas.style.touchAction = s.interactive ? 'pan-y' : 'auto';

    applied = { layoutKey, framingKey, imageKey, faceKey, strapColor: s.strapColor, strapScale };
    onStart();
  };

  const dispose = () => {
    [bodyMesh, frontMesh, backMesh, ring, clampMesh, eyelet, band].forEach(mesh => mesh.geometry?.dispose());
    [frontMaterial, backMaterial, edgeMaterial, metalMaterial, bandMaterial].forEach(material => material.dispose());
    [frontTexture, backTexture, strapTexture, grain, weave].forEach(texture => texture.dispose());
    environment.dispose();
    renderer.dispose();
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
  };

  return {
    renderer,
    canvas,
    scene,
    camera,
    cardGroup,
    cardMeshes: [bodyMesh, frontMesh, backMesh],
    bandGeometry,
    clampGroup,
    sim,
    view,
    getLayout: () => layout,
    getStrapScale: () => strapScale,
    getTileRatio: () => tileRatio,
    apply,
    dispose,
  };
};
