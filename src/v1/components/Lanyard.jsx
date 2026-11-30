'use client';
import PropTypes from 'prop-types';

import { useLanyardEngine } from './lanyard/useLanyardEngine';

const Lanyard = ({
  frontImage,
  backImage,
  imageFit = 'cover',
  cardColor = '#ffffff',
  orientation = 'portrait',
  finish = 'glossy',
  cornerRadius = 0.3,
  size = 0.6,
  anchor = 'center',
  anchorOffsetY = 0,
  strapLength = 0.5,
  strapImage,
  strapColor = '#111111',
  strapWidth = 0.65,
  metal = 'silver',
  gravity = 1,
  damping = 0.5,
  elasticity = 0.5,
  breeze = 0.5,
  interactive = true,
  intro = true,
  className = '',
  style,
}) => {
  const containerRef = useLanyardEngine({
    frontImage,
    backImage,
    imageFit: imageFit === 'contain' ? 'contain' : 'cover',
    cardColor,
    orientation: orientation === 'landscape' ? 'landscape' : 'portrait',
    finish,
    cornerRadius,
    size,
    anchor,
    anchorOffsetY,
    strapLength,
    strapImage,
    strapColor,
    strapWidth,
    metal,
    gravity,
    damping,
    elasticity,
    breeze,
    interactive,
    intro,
  });

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden pointer-events-none ${className}`.trim()} style={style} />
  );
};

Lanyard.propTypes = {
  frontImage: PropTypes.string,
  backImage: PropTypes.string,
  imageFit: PropTypes.oneOf(['cover', 'contain']),
  cardColor: PropTypes.string,
  orientation: PropTypes.oneOf(['portrait', 'landscape']),
  finish: PropTypes.oneOf(['glossy', 'matte', 'holographic', 'metallic']),
  cornerRadius: PropTypes.number,
  size: PropTypes.number,
  anchor: PropTypes.oneOf(['left', 'center', 'right']),
  anchorOffsetY: PropTypes.number,
  strapLength: PropTypes.number,
  strapImage: PropTypes.string,
  strapColor: PropTypes.string,
  strapWidth: PropTypes.number,
  metal: PropTypes.oneOf(['silver', 'gold', 'graphite']),
  gravity: PropTypes.number,
  damping: PropTypes.number,
  elasticity: PropTypes.number,
  breeze: PropTypes.number,
  interactive: PropTypes.bool,
  intro: PropTypes.bool,
  className: PropTypes.string,
  style: PropTypes.object,
};

export default Lanyard;
