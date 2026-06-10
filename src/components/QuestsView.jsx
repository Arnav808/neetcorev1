export default function QuestsView({ stats }) {
  // Determine quest completion based on their total solved counts to make it somewhat dynamic
  const quests = [
    {
      title: "Novice Challenger",
      desc: "Solve 50 Easy Problems to unlock",
      reward: 100,
      completed: stats.easySolved >= 50,
      progress: Math.min(stats.easySolved, 50),
      total: 50,
      color: "var(--color-tertiary-fixed)"
    },
    {
      title: "Medium Mastery",
      desc: "Solve 100 Medium Problems to unlock",
      reward: 250,
      completed: stats.mediumSolved >= 100,
      progress: Math.min(stats.mediumSolved, 100),
      total: 100,
      color: "var(--color-secondary-fixed)"
    },
    {
      title: "Boss Slayer",
      desc: "Solve 25 Hard Problems to unlock",
      reward: 500,
      completed: stats.hardSolved >= 25,
      progress: Math.min(stats.hardSolved, 25),
      total: 25,
      color: "var(--color-primary-fixed-dim)"
    },
    {
      title: "Global Contributor",
      desc: "Earn 100 Contribution Points",
      reward: 300,
      completed: (stats.contributionPoints || 0) >= 100,
      progress: Math.min((stats.contributionPoints || 0), 100),
      total: 100,
      color: "var(--color-outline)"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min pb-24 md:pb-8">
      <div className="bento-card md:col-span-12 p-6 flex flex-col gap-4 min-h-[500px]">
        <h3 className="font-headline-md text-secondary tracking-wide border-b-2 border-outline-variant pb-2 uppercase flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary-fixed text-3xl">swords</span>
          ACTIVE_QUESTS
        </h3>
        <p className="font-body-md text-on-surface-variant text-sm mb-4">Complete objectives to earn Leet Coins and level up your player profile.</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {quests.map((q, idx) => (
            <div key={idx} className={`p-4 border-2 transition-all flex flex-col gap-3 ${q.completed ? 'bg-surface border-secondary-fixed shadow-[0_0_10px_rgba(0,251,251,0.2)]' : 'bg-surface-dim border-outline-variant'}`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 flex items-center justify-center border-2 ${q.completed ? 'border-secondary-fixed text-secondary-fixed bg-surface' : 'border-outline text-outline bg-surface-container'}`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {q.completed ? 'task_alt' : 'lock'}
                    </span>
                  </div>
                  <div>
                    <h4 className={`font-headline-md uppercase text-lg ${q.completed ? 'text-secondary-fixed' : 'text-on-surface'}`}>{q.title}</h4>
                    <p className="font-body-md text-xs text-on-surface-variant">{q.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-body-md text-xs text-on-surface-variant uppercase">Reward</p>
                  <p className="font-body-md text-tertiary-fixed font-bold drop-shadow-[0_0_2px_#eaea00]">+{q.reward} C</p>
                </div>
              </div>
              
              <div className="mt-2">
                <div className="flex justify-between text-xs mb-1 font-body-md uppercase">
                  <span className={q.completed ? 'text-secondary-fixed' : 'text-on-surface-variant'}>
                    {q.completed ? 'COMPLETED' : 'IN PROGRESS'}
                  </span>
                  <span className="text-on-surface">{q.progress} / {q.total}</span>
                </div>
                <div className="w-full h-2 bg-surface-container border border-outline-variant overflow-hidden">
                  <div 
                    className="h-full transition-all duration-1000" 
                    style={{ 
                      width: `${(q.progress / q.total) * 100}%`,
                      backgroundColor: q.color,
                      boxShadow: `0 0 5px ${q.color}`
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
