export default function DashboardSummary({ stats, username }) {
  const level = Math.floor(stats.totalSolved / 5) || 1;
  const leetCoins = Math.floor(stats.totalSolved * 10 + (stats.contributionPoints || 0));

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min pb-24 md:pb-8">
      {/* 1. Terminal Log (Col Span 8) */}
      <div className="bento-card md:col-span-8 p-6 flex flex-col gap-4 min-h-[350px]">
        <div className="flex justify-between items-end border-b-2 border-outline-variant pb-2">
          <h3 className="font-headline-md text-secondary tracking-wide flex items-center gap-2 uppercase">
            <span className="material-symbols-outlined text-primary">terminal</span>
            SYSTEM_LOG
          </h3>
        </div>
        <div className="flex-1 bg-surface-dim border border-outline-variant p-4 overflow-y-auto font-body-md text-sm text-secondary custom-scrollbar flex flex-col gap-2">
          <p className="text-primary">&gt; INITIALIZING PLAYER PROFILE...</p>
          <p className="text-on-surface-variant">&gt; USER: <span className="text-secondary-fixed">{username}</span></p>
          <p className="text-on-surface-variant">&gt; RANKING: <span className="text-tertiary-fixed">#{(stats.ranking || 0).toLocaleString()}</span></p>
          <p className="text-on-surface-variant">&gt; TOTAL_SOLVED: <span className="text-primary-fixed">{stats.totalSolved} / {stats.totalQuestions}</span></p>
          <p className="text-on-surface-variant">&gt; ACCEPTANCE_RATE: <span className="text-secondary-fixed">{stats.acceptanceRate}%</span></p>
          <p className="text-on-surface-variant">&gt; SYNCING LEET_COINS... <span className="text-tertiary-fixed">{leetCoins} COINS FOUND</span></p>
          <p className="text-on-surface-variant">&gt; COMPUTING LEVEL... <span className="text-primary">LVL {level}</span></p>
          <p className="text-primary mt-4">&gt; READY.<span className="blinking-cursor">_</span></p>
        </div>
      </div>

      {/* 2. Quick Stats Radar (Col Span 4) */}
      <div className="bento-card md:col-span-4 p-6 flex flex-col gap-4">
        <h3 className="font-headline-md text-secondary tracking-wide border-b-2 border-outline-variant pb-2 uppercase">
          CORE_METRICS
        </h3>
        <div className="flex-1 flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-label-sm">
              <span className="text-tertiary-fixed">EASY</span>
              <span className="text-on-surface-variant">{stats.easySolved} / {stats.totalEasy}</span>
            </div>
            <div className="w-full bg-surface-dim h-2 border border-outline-variant">
              <div className="bg-tertiary-fixed h-full" style={{ width: `${(stats.easySolved / stats.totalEasy) * 100}%` }}></div>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-label-sm">
              <span className="text-secondary-fixed">MEDIUM</span>
              <span className="text-on-surface-variant">{stats.mediumSolved} / {stats.totalMedium}</span>
            </div>
            <div className="w-full bg-surface-dim h-2 border border-outline-variant">
              <div className="bg-secondary-fixed h-full" style={{ width: `${(stats.mediumSolved / stats.totalMedium) * 100}%` }}></div>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-label-sm">
              <span className="text-primary-fixed-dim">HARD</span>
              <span className="text-on-surface-variant">{stats.hardSolved} / {stats.totalHard}</span>
            </div>
            <div className="w-full bg-surface-dim h-2 border border-outline-variant">
              <div className="bg-primary-fixed-dim h-full" style={{ width: `${(stats.hardSolved / stats.totalHard) * 100}%` }}></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 3. Equipped Arsenal (Col Span 12) */}
      <div className="bento-card md:col-span-12 p-6 flex flex-col gap-4">
        <h3 className="font-headline-md text-secondary tracking-wide border-b-2 border-outline-variant pb-2 uppercase flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary-fixed">person_check</span>
          ACTIVE_LOADOUT
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
          <div className="flex items-center gap-4 bg-surface-dim p-3 border border-outline-variant">
            <div className="w-10 h-10 bg-surface flex items-center justify-center border border-outline text-on-surface-variant">
              <span className="material-symbols-outlined text-sm">badge</span>
            </div>
            <div>
              <p className="font-body-md text-xs text-on-surface-variant uppercase">Title Slot</p>
              <p className="font-body-md text-label-sm text-primary uppercase mt-1">LVL {level} ARCHITECT</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-surface-dim p-3 border border-outline-variant">
            <div className="w-10 h-10 bg-surface flex items-center justify-center border border-outline text-secondary-fixed">
              <span className="material-symbols-outlined text-sm">palette</span>
            </div>
            <div>
              <p className="font-body-md text-xs text-on-surface-variant uppercase">Dashboard Theme</p>
              <p className="font-body-md text-label-sm text-secondary uppercase mt-1">Neon Grid</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-surface-dim p-3 border border-outline-variant">
            <div className="w-10 h-10 bg-surface flex items-center justify-center border border-outline text-tertiary-fixed">
              <span className="material-symbols-outlined text-sm">psychology</span>
            </div>
            <div>
              <p className="font-body-md text-xs text-on-surface-variant uppercase">Equipped Badge</p>
              <p className="font-body-md text-label-sm text-secondary uppercase mt-1">Brain Core</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
