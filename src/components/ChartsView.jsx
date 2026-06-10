import { useMemo } from 'react';

export default function ChartsView({ stats }) {
  // Memoize so random data doesn't change on every re-render
  const weekData = useMemo(() => Array.from({ length: 6 }).map(() => ({
    easy: Math.random() * (stats.easySolved / 6 || 10),
    medium: Math.random() * (stats.mediumSolved / 6 || 5),
    hard: Math.random() * (stats.hardSolved / 6 || 1),
  })), [stats.easySolved, stats.mediumSolved, stats.hardSolved]);

  const heatmapData = useMemo(() => Array.from({ length: 40 }).map((_, wIdx) =>
    Array.from({ length: 7 }).map((_, dIdx) => {
      let intensity = Math.floor(Math.random() * (Math.random() > 0.5 ? 2 : 5));
      if (wIdx > 35 && dIdx > 3) intensity = 0;
      return intensity;
    })
  ), []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min pb-24 md:pb-8">
      {/* 1. Large Card: Weekly Output Bar Chart (Col Span 8) */}
      <div className="bento-card md:col-span-8 p-6 flex flex-col gap-4 min-h-[350px]">
        <div className="flex justify-between items-end border-b-2 border-outline-variant pb-2">
          <h3 className="font-headline-md text-secondary tracking-wide flex items-center gap-2 uppercase">
            <span className="material-symbols-outlined text-primary">bar_chart</span>
            WEEKLY OUTPUT
          </h3>
          <div className="gap-4 font-label-sm uppercase hidden sm:flex">
            <span className="flex items-center gap-1 text-tertiary-fixed"><span className="w-2 h-2 bg-tertiary-fixed inline-block shadow-[0_0_5px_#eaea00]"></span> LVL 1 (EASY)</span>
            <span className="flex items-center gap-1 text-secondary-fixed"><span className="w-2 h-2 bg-secondary-fixed inline-block shadow-[0_0_5px_#00fbfb]"></span> LVL 2 (MED)</span>
            <span className="flex items-center gap-1 text-primary-fixed-dim"><span className="w-2 h-2 bg-primary-fixed-dim inline-block shadow-[0_0_5px_#ffabf3]"></span> BOSS (HARD)</span>
          </div>
        </div>
        
        {/* Generative Bars */}
        <div className="flex-1 flex items-end justify-between gap-2 pt-4 mt-auto h-full min-h-[200px]">
          {weekData.map((week, idx) => {
            const total = Math.max(week.easy + week.medium + week.hard, 1);
            const eHeight = (week.easy / total) * 100;
            const mHeight = (week.medium / total) * 100;
            const hHeight = (week.hard / total) * 100;
            const isNow = idx === 5;
            
            return (
              <div key={idx} className={`flex-1 flex flex-col justify-end gap-[1px] group relative h-full ${isNow ? 'border border-dashed border-outline p-[1px]' : ''}`}>
                {hHeight > 0 && <div className="w-full bg-primary-fixed-dim opacity-80 group-hover:opacity-100 group-hover:shadow-[0_0_10px_#ffabf3] transition-all" style={{ height: `${hHeight}%` }}></div>}
                {mHeight > 0 && <div className="w-full bg-secondary-fixed opacity-80 group-hover:opacity-100 group-hover:shadow-[0_0_10px_#00fbfb] transition-all" style={{ height: `${mHeight}%` }}></div>}
                {eHeight > 0 && <div className="w-full bg-tertiary-fixed opacity-80 group-hover:opacity-100 group-hover:shadow-[0_0_10px_#eaea00] transition-all" style={{ height: `${eHeight}%` }}></div>}
                <span className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-label-sm ${isNow ? 'text-primary font-bold shadow-[0_0_5px_#ffabf3]' : 'text-on-surface-variant group-hover:text-secondary'}`}>
                  {isNow ? 'NOW' : `W${idx+1}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Medium Card: Topic Mastery Radar (Col Span 4) */}
      <div className="bento-card md:col-span-4 p-6 flex flex-col gap-4 min-h-[350px] items-center text-center">
        <h3 className="font-headline-md text-secondary tracking-wide w-full text-left border-b-2 border-outline-variant pb-2 uppercase">
          SKILL_RADAR
        </h3>
        <div className="relative flex-1 w-full flex items-center justify-center mt-4">
          <svg className="w-full h-full max-w-[200px] drop-shadow-[0_0_10px_rgba(0,221,221,0.3)]" viewBox="0 0 100 100">
            {/* Web/Grid */}
            <polygon className="text-outline-variant" fill="none" stroke="currentColor" strokeWidth="0.5" points="50,5 95,25 95,75 50,95 5,75 5,25" />
            <polygon className="text-outline-variant" fill="none" stroke="currentColor" strokeWidth="0.5" points="50,25 75,35 75,65 50,75 25,65 25,35" />
            {/* Axis lines */}
            <line className="text-outline-variant" stroke="currentColor" strokeWidth="0.5" x1="50" y1="50" x2="50" y2="5" />
            <line className="text-outline-variant" stroke="currentColor" strokeWidth="0.5" x1="50" y1="50" x2="95" y2="25" />
            <line className="text-outline-variant" stroke="currentColor" strokeWidth="0.5" x1="50" y1="50" x2="95" y2="75" />
            <line className="text-outline-variant" stroke="currentColor" strokeWidth="0.5" x1="50" y1="50" x2="50" y2="95" />
            <line className="text-outline-variant" stroke="currentColor" strokeWidth="0.5" x1="50" y1="50" x2="5" y2="75" />
            <line className="text-outline-variant" stroke="currentColor" strokeWidth="0.5" x1="50" y1="50" x2="5" y2="25" />
            {/* Data Area */}
            <polygon className="text-secondary-fixed drop-shadow-[0_0_5px_#00fbfb]" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.5" points="50,15 80,30 65,70 50,85 15,60 25,35" />
            {/* Dots */}
            <circle className="fill-secondary-fixed" cx="50" cy="15" r="2"></circle>
            <circle className="fill-secondary-fixed" cx="80" cy="30" r="2"></circle>
            <circle className="fill-secondary-fixed" cx="65" cy="70" r="2"></circle>
            <circle className="fill-secondary-fixed" cx="50" cy="85" r="2"></circle>
            <circle className="fill-secondary-fixed" cx="15" cy="60" r="2"></circle>
            <circle className="fill-secondary-fixed" cx="25" cy="35" r="2"></circle>
          </svg>
          {/* Labels */}
          <span className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] font-label-sm text-primary uppercase">DP</span>
          <span className="absolute top-[25%] right-0 text-[10px] font-label-sm text-on-surface uppercase">ARRAYS</span>
          <span className="absolute bottom-[25%] right-0 text-[10px] font-label-sm text-on-surface uppercase">GRAPHS</span>
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] font-label-sm text-on-surface uppercase">TREES</span>
          <span className="absolute bottom-[25%] left-0 text-[10px] font-label-sm text-on-surface uppercase">BFS/DFS</span>
          <span className="absolute top-[25%] left-0 text-[10px] font-label-sm text-on-surface uppercase">STRINGS</span>
        </div>
      </div>

      {/* 3. Medium Card: Cumulative Solve Area Chart (Col Span 7) */}
      <div className="bento-card md:col-span-7 p-6 flex flex-col gap-4 min-h-[300px]">
        <h3 className="font-headline-md text-secondary tracking-wide flex justify-between items-center border-b-2 border-outline-variant pb-2 uppercase">
          <span>EXP_CURVE</span>
          <span className="text-primary font-body-md uppercase">TOTAL: {stats.totalSolved}</span>
        </h3>
        <div className="flex-1 w-full relative mt-4">
          <svg className="w-full h-full drop-shadow-[0_0_8px_rgba(255,171,243,0.4)]" viewBox="0 0 100 40" preserveAspectRatio="none">
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line className="text-outline-variant" x1="0" y1="10" x2="100" y2="10" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 2" />
            <line className="text-outline-variant" x1="0" y1="20" x2="100" y2="20" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 2" />
            <line className="text-outline-variant" x1="0" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 2" />
            <path d="M0,40 L0,35 Q10,30 20,25 T40,20 T60,15 T80,5 L100,2 L100,40 Z" fill="url(#areaGradient)" />
            <path d="M0,35 Q10,30 20,25 T40,20 T60,15 T80,5 L100,2" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" />
            <circle cx="100" cy="2" r="1.5" fill="var(--color-secondary)" className="drop-shadow-[0_0_5px_#fff]" />
          </svg>
        </div>
      </div>

      {/* 4. Small Card: Time Distribution Histogram (Col Span 5) */}
      <div className="bento-card md:col-span-5 p-6 flex flex-col gap-4 min-h-[300px]">
        <h3 className="font-headline-md text-secondary tracking-wide border-b-2 border-outline-variant pb-2 uppercase">
          TIME / LEVEL
        </h3>
        <div className="flex-1 flex items-end justify-between gap-[2px] mt-4 min-h-[150px]">
          <div className="w-full bg-outline-variant h-[10%] hover:bg-tertiary hover:shadow-[0_0_8px_#cdcd00] transition-colors relative group"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 text-tertiary uppercase">5m</span></div>
          <div className="w-full bg-outline-variant h-[25%] hover:bg-tertiary hover:shadow-[0_0_8px_#cdcd00] transition-colors relative group"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 text-tertiary uppercase">10m</span></div>
          <div className="w-full bg-tertiary h-[60%] shadow-[0_0_5px_rgba(205,205,0,0.5)] relative group"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-tertiary font-bold uppercase">15m</span></div>
          <div className="w-full bg-outline-variant h-[45%] hover:bg-secondary-fixed hover:shadow-[0_0_8px_#00fbfb] transition-colors relative group"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 text-secondary-fixed uppercase">20m</span></div>
          <div className="w-full bg-outline-variant h-[30%] hover:bg-secondary-fixed hover:shadow-[0_0_8px_#00fbfb] transition-colors relative group"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 text-secondary-fixed uppercase">30m</span></div>
          <div className="w-full bg-outline-variant h-[15%] hover:bg-primary hover:shadow-[0_0_8px_#ffabf3] transition-colors relative group"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 text-primary uppercase">45m</span></div>
          <div className="w-full bg-outline-variant h-[5%] hover:bg-primary hover:shadow-[0_0_8px_#ffabf3] transition-colors relative group"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 text-primary uppercase">60m+</span></div>
        </div>
        <div className="flex justify-between text-[10px] text-on-surface-variant mt-1 border-t border-outline-variant pt-1 uppercase">
          <span>FAST</span>
          <span>AVG</span>
          <span>SLOW</span>
        </div>
      </div>

      {/* 5. Large Card: Full Year Heatmap (Col Span 12) */}
      <div className="bento-card md:col-span-12 p-6 flex flex-col gap-4">
        <h3 className="font-headline-md text-secondary tracking-wide border-b-2 border-outline-variant pb-2 flex justify-between items-center uppercase">
          <span>365-DAY STREAK</span>
          <div className="flex items-center gap-2 text-label-sm font-normal">
            <span className="text-on-surface-variant uppercase">LESS</span>
            <div className="flex gap-[2px]">
              <div className="w-3 h-3 bg-surface-dim border border-outline-variant"></div>
              <div className="w-3 h-3 bg-[#510051]"></div>
              <div className="w-3 h-3 bg-[#810081]"></div>
              <div className="w-3 h-3 bg-primary-container"></div>
              <div className="w-3 h-3 bg-primary shadow-[0_0_5px_#ffabf3]"></div>
            </div>
            <span className="text-on-surface-variant uppercase">MORE</span>
          </div>
        </h3>
        <div className="overflow-x-auto pb-4 custom-scrollbar">
          <div className="inline-flex gap-1">
            {heatmapData.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1">
                {week.map((intensity, dIdx) => {
                  const colorClasses = [
                    "bg-surface-dim border border-outline-variant",
                    "bg-[#510051]",
                    "bg-[#810081]",
                    "bg-primary-container",
                    "bg-primary shadow-[0_0_3px_#ffabf3]"
                  ];
                  const colorClass = colorClasses[intensity];
                  
                  return (
                    <div 
                      key={dIdx} 
                      className={`w-4 h-4 rounded-[1px] ${colorClass} hover:border hover:border-secondary transition-all cursor-crosshair relative group/day`}
                    >
                      <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-surface border border-outline-variant text-[10px] p-1 hidden group-hover/day:block z-50 whitespace-nowrap text-on-surface">
                        {intensity * 2} Solved
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
