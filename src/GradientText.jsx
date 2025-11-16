// src/GradientText.jsx
import './GradientText.css';

export default function GradientText({
  children,
  className = '',
  colors = ['#ff8a00', '#ff3b00', '#ff8a00'],
  animationSpeed = 8,
  showBorder = false
}) {
  // inline CSS vars for speed + gradient stops (used by CSS)
  const cssVars = {
    '--gt-gradient': `linear-gradient(90deg, ${colors.join(', ')})`,
    '--gt-speed': `${animationSpeed}s`
  };

  return (
    <div
      className={`animated-gradient-text ${className} ${showBorder ? 'with-border' : 'no-border'}`}
      style={cssVars}
    >
      {showBorder && <div className="gradient-overlay" aria-hidden="true" />}

      {/* Use a semantic tag and class for the gradient text */}
      <span className="gradient-text">
        {children}
      </span>
    </div>
  );
}
  