import React from 'react';

/*
 * Decorative 3D objects built with CSS transforms only (no WebGL, no library).
 * Every shape is aria-hidden and pointer-events: none.
 *
 * Positioning: pass `className` for placement and `depth` (0–1) for how strongly the
 * object follows the pointer; `speed` adds scroll parallax via [data-parallax].
 */
function Float({ className = '', depth = 0.5, speed, children }) {
  return (
    <span
      className={`float-obj ${className}`}
      style={{ '--fd': depth }}
      data-parallax={speed}
      aria-hidden="true"
    >
      <span className="float-bob">{children}</span>
    </span>
  );
}

/** Frosted glass cube that slowly rotates in 3D. */
export function Cube({ size = 56, ...rest }) {
  return (
    <Float {...rest}>
      <span className="cube" style={{ '--s': `${size}px` }}>
        {['front', 'back', 'right', 'left', 'top', 'bottom'].map((f) => <i key={f} className={`cube-face ${f}`} />)}
      </span>
    </Float>
  );
}

/** Three interlocking rings, like a gyroscope / orbital model. */
export function Gyro({ size = 90, ...rest }) {
  return (
    <Float {...rest}>
      <span className="gyro" style={{ '--s': `${size}px` }}>
        <i className="gyro-ring r1" /><i className="gyro-ring r2" /><i className="gyro-ring r3" /><i className="gyro-core" />
      </span>
    </Float>
  );
}

/** Soft pearl sphere with a specular highlight. */
export function Pearl({ size = 22, tone = 'rose', ...rest }) {
  return (
    <Float {...rest}>
      <span className={`pearl pearl-${tone}`} style={{ '--s': `${size}px` }} />
    </Float>
  );
}
