export default function ArsenalView({ stats }) {
  const leetCoins = Math.floor(stats.totalSolved * 10 + (stats.contributionPoints || 0));

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Arsenal Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b-2 border-outline-variant pb-4">
        <div>
          <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-secondary-fixed uppercase tracking-tight flex items-center gap-3">
            <span className="material-symbols-outlined text-4xl">inventory_2</span>
            ARSENAL
          </h2>
          <p className="font-body-md text-body-lg text-on-surface-variant mt-2 flex items-center gap-2 uppercase">
            <span className="text-secondary-fixed">&gt;</span> STORAGE CAPACITY: <span className="text-primary-container">42/100</span>
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-4">
          <div className="text-right">
            <p className="font-body-md text-label-sm text-on-surface-variant uppercase">Leet Coins</p>
            <p className="font-body-md text-headline-md text-tertiary-fixed drop-shadow-[0_0_5px_#cdcd00]">{leetCoins.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-24 md:pb-8 flex-1 overflow-y-auto custom-scrollbar">
        {/* Collectibles Showcase (Spans 8 cols on desktop) */}
        <section className="md:col-span-8 bg-surface-container-low border-2 border-outline p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary opacity-5 group-hover:opacity-10 transition-opacity"></div>
          <div className="flex justify-between items-center mb-6 relative z-10 border-b border-outline-variant pb-2">
            <h3 className="font-headline-md text-headline-md text-on-surface uppercase flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">diamond</span>
              RARE DROPS
            </h3>
            <button className="font-body-md text-label-sm text-secondary-fixed hover:text-primary transition-colors uppercase">View All [5]</button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 relative z-10">
            {/* Item 1: Legendary */}
            <div className="bg-surface-variant p-4 text-center border-2 border-outline hover:border-primary-container hover:shadow-[0_0_15px_#ff00ff] transition-all cursor-crosshair group/item relative">
              <div className="absolute top-2 right-2 flex gap-1">
                <span className="w-2 h-2 bg-primary-container rounded-full animate-pulse"></span>
              </div>
              <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center bg-surface border border-outline-variant transform group-hover/item:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              </div>
              <h4 className="font-body-md text-label-sm text-secondary uppercase mb-1">Dragon Flame</h4>
              <p className="font-body-md text-xs text-on-surface-variant uppercase">Badge</p>
              
              <div className="absolute inset-0 p-4 flex flex-col justify-center items-center opacity-0 group-hover/item:opacity-100 transition-opacity border-2 border-primary-container" style={{ backgroundColor: 'rgba(40, 41, 53, 0.95)' }}>
                <p className="font-body-md text-label-sm text-primary-container uppercase mb-2">LEGENDARY</p>
                <p className="font-body-md text-xs text-on-surface text-center uppercase">+10% XP on Hard Probs</p>
              </div>
            </div>

            {/* Item 2: Epic */}
            <div className="bg-surface-variant p-4 text-center border-2 border-outline hover:border-secondary-fixed-dim hover:shadow-[0_0_15px_#00dddd] transition-all cursor-crosshair group/item relative">
              <div className="absolute top-2 right-2 flex gap-1">
                <span className="w-2 h-2 bg-secondary-fixed-dim rounded-full"></span>
              </div>
              <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center bg-surface border border-outline-variant transform group-hover/item:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl text-secondary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <h4 className="font-body-md text-label-sm text-secondary uppercase mb-1">Brain Core</h4>
              <p className="font-body-md text-xs text-on-surface-variant uppercase">Skin</p>
              
              <div className="absolute inset-0 p-4 flex flex-col justify-center items-center opacity-0 group-hover/item:opacity-100 transition-opacity border-2 border-secondary-fixed-dim" style={{ backgroundColor: 'rgba(40, 41, 53, 0.95)' }}>
                <p className="font-body-md text-label-sm text-secondary-fixed-dim uppercase mb-2">EPIC</p>
                <p className="font-body-md text-xs text-on-surface text-center uppercase">Unlocks DP Theme</p>
              </div>
            </div>

            {/* Item 3: Rare */}
            <div className="bg-surface-variant p-4 text-center border-2 border-outline hover:border-tertiary hover:shadow-[0_0_15px_#cdcd00] transition-all cursor-crosshair group/item relative">
              <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center bg-surface border border-outline-variant transform group-hover/item:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
              </div>
              <h4 className="font-body-md text-label-sm text-secondary uppercase mb-1">Streak Shield</h4>
              <p className="font-body-md text-xs text-on-surface-variant uppercase">Consumable x3</p>
              
              <div className="absolute inset-0 p-4 flex flex-col justify-center items-center opacity-0 group-hover/item:opacity-100 transition-opacity border-2 border-tertiary" style={{ backgroundColor: 'rgba(40, 41, 53, 0.95)' }}>
                <p className="font-body-md text-label-sm text-tertiary uppercase mb-2">RARE</p>
                <p className="font-body-md text-xs text-on-surface text-center uppercase">Prevents 1 missed day</p>
              </div>
            </div>
          </div>
        </section>

        {/* Active Loadout (Spans 4 cols on desktop) */}
        <aside className="md:col-span-4 bg-surface-container-high border-2 border-outline p-6 flex flex-col min-h-[400px]">
          <h3 className="font-headline-md text-headline-md text-on-surface uppercase mb-6 border-b border-outline-variant pb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary-fixed">person_check</span>
            EQUIPPED
          </h3>
          <div className="flex-1 space-y-4">
            {/* Slot: Title */}
            <div className="flex items-center gap-4 bg-surface-dim p-3 border border-outline-variant">
              <div className="w-10 h-10 bg-surface flex items-center justify-center border border-outline text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">badge</span>
              </div>
              <div>
                <p className="font-body-md text-xs text-on-surface-variant uppercase">Title Slot</p>
                <p className="font-body-md text-label-sm text-primary uppercase mt-1">LVL {Math.floor(stats.totalSolved / 5) || 1} Architect</p>
              </div>
            </div>
            {/* Slot: Theme */}
            <div className="flex items-center gap-4 bg-surface-dim p-3 border border-outline-variant">
              <div className="w-10 h-10 bg-surface flex items-center justify-center border border-outline text-secondary-fixed">
                <span className="material-symbols-outlined text-sm">palette</span>
              </div>
              <div>
                <p className="font-body-md text-xs text-on-surface-variant uppercase">Dashboard Theme</p>
                <p className="font-body-md text-label-sm text-secondary uppercase mt-1">Neon Grid</p>
              </div>
            </div>
            {/* Slot: Companion */}
            <div className="flex items-center gap-4 bg-surface-dim p-3 border border-outline-variant opacity-50 cursor-not-allowed">
              <div className="w-10 h-10 bg-surface flex items-center justify-center border border-outline text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">pets</span>
              </div>
              <div>
                <p className="font-body-md text-xs text-on-surface-variant uppercase">Companion Slot</p>
                <p className="font-body-md text-label-sm text-on-surface-variant uppercase mt-1">Locked (LVL 20)</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
