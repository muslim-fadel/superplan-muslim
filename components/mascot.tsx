import type { MascotState } from "@/lib/mascot-state";
import "./mascot.css";

type MascotProps = {
  state: MascotState;
  reducedMotion?: boolean;
  shakeKey?: number;
  onShakeEnd?: () => void;
};

export function Mascot({
  state,
  reducedMotion = false,
  shakeKey = 0,
  onShakeEnd,
}: MascotProps) {
  return (
    <div
      aria-hidden="true"
      data-state={state}
      data-reduced-motion={reducedMotion ? "true" : "false"}
      className={`mascot-root pointer-events-none h-[4.5rem] w-[4.5rem] shrink-0 sm:h-32 sm:w-32${reducedMotion ? " mascot-still" : ""}`}
    >
      <svg
        viewBox="0 0 220 180"
        className="h-full w-full overflow-visible"
        focusable="false"
      >
        <ellipse cx="110" cy="170" rx="42" ry="6" fill="#e3d0f0" opacity="0.65" />
        <g className="character">
          <g className="ear ear-left">
            <ellipse cx="46" cy="78" rx="34" ry="40" fill="#f6b7cb" />
            <ellipse cx="50" cy="82" rx="18" ry="24" fill="#ffe7ef" />
          </g>
          <g className="ear ear-right">
            <ellipse cx="174" cy="78" rx="34" ry="40" fill="#f6b7cb" />
            <ellipse cx="170" cy="82" rx="18" ry="24" fill="#ffe7ef" />
          </g>
          <g
            key={shakeKey}
            className="head"
            onAnimationEnd={(event) => {
              if (event.animationName === "head-shake") {
                onShakeEnd?.();
              }
            }}
          >
            <ellipse cx="110" cy="84" rx="52" ry="48" fill="#e7cdf6" />
            <ellipse cx="110" cy="68" rx="26" ry="14" fill="#ffffff" opacity="0.35" />
            <g className="eye eye-left">
              <ellipse cx="90" cy="76" rx="16" ry="18" fill="#fffbff" />
              <g className="pupil pupil-left">
                <circle cx="92" cy="80" r="7" fill="#3e3558" />
                <circle cx="95" cy="77" r="2.4" fill="#ffffff" />
              </g>
              <ellipse className="lid" cx="90" cy="76" rx="17" ry="19" fill="#e7cdf6" />
            </g>
            <g className="eye eye-right">
              <ellipse cx="130" cy="76" rx="16" ry="18" fill="#fffbff" />
              <g className="pupil pupil-right">
                <circle cx="132" cy="80" r="7" fill="#3e3558" />
                <circle cx="135" cy="77" r="2.4" fill="#ffffff" />
              </g>
              <ellipse className="lid" cx="130" cy="76" rx="17" ry="19" fill="#e7cdf6" />
            </g>
            <ellipse cx="66" cy="96" rx="8" ry="5" fill="#f4a4be" opacity="0.9" />
            <ellipse cx="154" cy="96" rx="8" ry="5" fill="#f4a4be" opacity="0.9" />
            <ellipse cx="110" cy="104" rx="24" ry="16" fill="#f8f1fc" />
            <g className="trunk">
              <circle cx="110" cy="116" r="8" fill="#d2a6e4" />
              <circle cx="108" cy="126" r="7.5" fill="#d2a6e4" />
              <circle cx="100" cy="134" r="7" fill="#d2a6e4" />
              <circle cx="90" cy="138" r="6.2" fill="#c996dc" />
              <circle cx="82" cy="133" r="5.2" fill="#c996dc" />
            </g>
          </g>
          <g className="cover-ear cover-ear-left" opacity="0">
            <ellipse cx="90" cy="78" rx="30" ry="34" fill="#f6b7cb" />
            <ellipse cx="90" cy="82" rx="16" ry="20" fill="#ffe7ef" />
          </g>
          <g className="cover-ear cover-ear-right" opacity="0">
            <ellipse cx="130" cy="78" rx="30" ry="34" fill="#f6b7cb" />
            <ellipse cx="130" cy="82" rx="16" ry="20" fill="#ffe7ef" />
          </g>
        </g>
      </svg>
    </div>
  );
}
