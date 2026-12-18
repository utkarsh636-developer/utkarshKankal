/* ═══════════════════════════════════════════════════════════════════════
   CONTINUOUS SURVEY RULERS
   Unbroken cartographic measurement rails running along both left and right
   edges across all portfolio sections.
═══════════════════════════════════════════════════════════════════════ */
export default function ContinuousSurveyRulers() {
  const step = 12; // 12px per tick -> 12 ticks = 144px repeating cycle
  const cycleHeight = step * 12;

  return (
    <>
      {/* Left continuous measurement rail */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute left-2 2xl:left-5 top-8 bottom-[116px] w-6 z-20 pointer-events-none select-none"
        style={{ opacity: 0.22 }}
      >
        <svg className="w-full h-full" fill="none">
          <defs>
            <pattern
              id="continuous-survey-left"
              width="24"
              height={cycleHeight}
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="6"
                y1="0"
                x2="6"
                y2={cycleHeight}
                stroke="#C6A16A"
                strokeWidth="0.75"
              />
              {Array.from({ length: 12 }).map((_, i) => {
                const y = i * step + 0.5;
                const isMajor = i === 0;
                const isMid = i === 6;
                return (
                  <line
                    key={i}
                    x1="6"
                    y1={y}
                    x2={6 + (isMajor ? 14 : isMid ? 9 : 5)}
                    y2={y}
                    stroke="#C6A16A"
                    strokeWidth={isMajor ? 1 : 0.65}
                  />
                );
              })}
            </pattern>
          </defs>
          <rect
            x="0"
            y="0"
            width="24"
            height="100%"
            fill="url(#continuous-survey-left)"
          />
        </svg>
        {/* Bottom major end-cap matching the top start cap */}
        <span
          className="block absolute bottom-0 left-[6px] w-[14px] h-[1px]"
          style={{ backgroundColor: "#C6A16A" }}
        />
      </div>

      {/* Right continuous measurement rail */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute right-2 2xl:right-5 top-8 bottom-[116px] w-6 z-20 pointer-events-none select-none"
        style={{ opacity: 0.22 }}
      >
        <svg className="w-full h-full" fill="none">
          <defs>
            <pattern
              id="continuous-survey-right"
              width="24"
              height={cycleHeight}
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="18"
                y1="0"
                x2="18"
                y2={cycleHeight}
                stroke="#C6A16A"
                strokeWidth="0.75"
              />
              {Array.from({ length: 12 }).map((_, i) => {
                const y = i * step + 0.5;
                const isMajor = i === 0;
                const isMid = i === 6;
                return (
                  <line
                    key={i}
                    x1="18"
                    y1={y}
                    x2={18 - (isMajor ? 14 : isMid ? 9 : 5)}
                    y2={y}
                    stroke="#C6A16A"
                    strokeWidth={isMajor ? 1 : 0.65}
                  />
                );
              })}
            </pattern>
          </defs>
          <rect
            x="0"
            y="0"
            width="24"
            height="100%"
            fill="url(#continuous-survey-right)"
          />
        </svg>
        {/* Bottom major end-cap matching the top start cap */}
        <span
          className="block absolute bottom-0 right-[6px] w-[14px] h-[1px]"
          style={{ backgroundColor: "#C6A16A" }}
        />
      </div>
    </>
  );
}
