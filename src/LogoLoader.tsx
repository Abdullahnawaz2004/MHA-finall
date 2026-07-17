import React from 'react';

export interface LogoLoaderProps {
  /** The SVG component to render as the logo. Should accept standard SVG props. */
  LogoSvg?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  /** The brand name / wordmark text to display underneath the logo. */
  brandName?: string;
  /** Solid background color of the card container (default: "#2D1B69") */
  backgroundColor?: string;
  /** Muted base silhouette color of the logo (default: "#432E93") */
  silhouetteColor?: string;
  /** Bright accent color that sweeps over the logo (default: "#00E5FF") */
  fillColor?: string;
  /** Duration of the sweep animation in seconds (default: 2.0) */
  duration?: number;
  /** Text color of the brand name wordmark (default: "#FFFFFF") */
  textColor?: string;
  /** Optional custom CSS classes for the card container */
  className?: string;
}

/**
 * A beautiful, premium, geometric shield logo used as a default fallback.
 */
const DefaultLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* Sleek outer shield shape */}
    <path d="M 50 10 L 85 25 L 85 55 C 85 75, 50 90, 50 90 C 50 90, 15 75, 15 55 L 15 25 Z" />
    {/* Inner shadow/facet for 3D depth */}
    <path d="M 50 10 L 85 25 L 85 55 C 85 75, 50 90, 50 90 Z" fill="black" opacity="0.15" />
    {/* Centered tactical crosshair cut */}
    <circle cx="50" cy="45" r="15" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.5" />
    <line x1="50" y1="25" x2="50" y2="65" stroke="currentColor" strokeWidth="3" opacity="0.5" />
    <line x1="30" y1="45" x2="70" y2="45" stroke="currentColor" strokeWidth="3" opacity="0.5" />
  </svg>
);

export const LogoLoader: React.FC<LogoLoaderProps> = ({
  LogoSvg = DefaultLogo,
  brandName = "MHA TACTICAL",
  backgroundColor = "#2D1B69",
  silhouetteColor = "#432E93",
  fillColor = "#00E5FF",
  duration = 2.0,
  textColor = "#FFFFFF",
  className = "",
}) => {
  // Unique animation ID to avoid collisions in document styles when multiple loaders are used
  const animId = React.useId().replace(/:/g, "");
  const animationName = `logo-sweep-${animId}`;

  return (
    <div
      className={`flex flex-col items-center justify-center p-12 rounded-2xl shadow-2xl ${className}`}
      style={{
        backgroundColor,
        width: '320px',
        minHeight: '280px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Styles Injection for dynamically configured colors and durations */}
      <style>{`
        @keyframes ${animationName} {
          0% {
            clip-path: polygon(-20% 120%, -20% 120%, -20% 120%, -20% 120%);
          }
          40% {
            clip-path: polygon(-20% 120%, 120% 120%, 120% -20%, -20% -20%);
          }
          65% {
            clip-path: polygon(-20% 120%, 120% 120%, 120% -20%, -20% -20%);
          }
          90% {
            clip-path: polygon(120% -20%, 120% 120%, 120% -20%, 120% -20%);
          }
          100% {
            clip-path: polygon(-20% 120%, -20% 120%, -20% 120%, -20% 120%);
          }
        }

        .logo-loader-container-${animId} {
          position: relative;
          width: 80px;
          height: 80px;
          margin-bottom: 24px;
        }

        .logo-layer-${animId} {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          transition: color 0.3s ease;
        }

        .logo-base-${animId} {
          z-index: 1;
        }

        .logo-fill-${animId} {
          z-index: 2;
          animation: ${animationName} ${duration}s cubic-bezier(0.76, 0, 0.24, 1) infinite;
          will-change: clip-path;
        }

        .brand-text-${animId} {
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 4px;
          text-transform: uppercase;
          transition: color 0.3s ease;
          text-align: center;
        }
      `}</style>

      {/* SVG Icon Stacking Container */}
      <div className={`logo-loader-container-${animId}`}>
        {/* Base Layer - Muted Silhouette */}
        <div className={`logo-layer-${animId} logo-base-${animId}`} style={{ color: silhouetteColor }}>
          <LogoSvg className="w-full h-full" />
        </div>

        {/* Top Layer - Bright Color Fill with clip-path wipe animation */}
        <div className={`logo-layer-${animId} logo-fill-${animId}`} style={{ color: fillColor }}>
          <LogoSvg className="w-full h-full" />
        </div>
      </div>

      {/* Static Brand Name / Wordmark */}
      {brandName && (
        <div className={`brand-text-${animId}`} style={{ color: textColor }}>
          {brandName}
        </div>
      )}
    </div>
  );
};

export default LogoLoader;
