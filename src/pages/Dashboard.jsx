import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchUserStats } from '../services/leetcodeApi';
import DashboardSummary from '../components/DashboardSummary';
import ChartsView from '../components/ChartsView';
import QuestsView from '../components/QuestsView';
import ArsenalView from '../components/ArsenalView';

export default function Dashboard() {
  const { username } = useParams();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('DASHBOARD');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const loadStats = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchUserStats(username);
        if (active) setStats(data);
      } catch (err) {
        if (active) setError(err.message || 'Failed to connect to mainframe');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadStats();
    return () => { active = false; };
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-on-surface">
        <div className="text-center">
          <div className="inline-flex items-center gap-4 mb-4">
            <span className="material-symbols-outlined text-4xl text-primary animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>radar</span>
            <h2 className="font-display-lg text-primary text-3xl uppercase tracking-widest drop-shadow-[0_0_5px_#ffabf3]">SCANNING...</h2>
          </div>
          <p className="font-body-md text-on-surface-variant uppercase tracking-widest text-sm">Locating player <span className="text-secondary-fixed">[{username}]</span> in database</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-on-surface px-4">
        <div className="bento-card max-w-md w-full p-8 text-center border-error shadow-[0_0_20px_rgba(255,180,171,0.2)]">
          <span className="material-symbols-outlined text-5xl text-error mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
          <h2 className="font-display-lg text-error text-2xl uppercase mb-2">SYSTEM ERROR</h2>
          <p className="font-body-md text-on-surface-variant mb-8 uppercase text-sm">
            {error === 'User not found' ? `PLAYER ${username} DOES NOT EXIST.` : `CONNECTION FAILED: ${error}`}
          </p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-surface-variant text-on-surface font-body-md uppercase py-3 border border-error hover:bg-error hover:text-on-error transition-colors duration-200"
          >
            RETURN TO START
          </button>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'DASHBOARD', icon: 'grid_view' },
    { id: 'CHARTS', icon: 'leaderboard' },
    { id: 'QUESTS', icon: 'swords' },
    { id: 'ARSENAL', icon: 'backpack' },
  ];

  const level = Math.floor(stats.totalSolved / 5) || 1;

  return (
    <div className="flex h-screen overflow-hidden bg-background text-on-surface relative">
      
      {/* SideNavBar */}
      <nav className={`${mobileMenuOpen ? 'flex' : 'hidden'} absolute inset-0 z-40 bg-surface-container/95 md:relative md:flex flex-col h-full py-8 gap-6 border-r-2 border-outline-variant w-64 md:w-64`}>
        
        <div className="px-6 mb-4 text-center relative">
          {mobileMenuOpen && (
            <button className="md:hidden absolute top-0 right-4 text-primary" onClick={() => setMobileMenuOpen(false)}>
              <span className="material-symbols-outlined">close</span>
            </button>
          )}
          <div className="w-20 h-20 mx-auto bg-surface-variant rounded-sm border-2 border-primary flex items-center justify-center mb-4 overflow-hidden relative shadow-[0_0_10px_rgba(255,171,243,0.5)]">
            <span className="material-symbols-outlined text-5xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
          </div>
          <h2 className="font-display-lg text-primary drop-shadow-[0_0_5px_#ffabf3] truncate text-xl uppercase tracking-tighter">
            {username}
          </h2>
          <p className="font-body-md text-label-sm text-on-surface-variant uppercase mt-1">LVL {level} ARCHITECT</p>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-4 py-3 font-body-md uppercase transition-colors duration-150 group ${isActive ? 'text-secondary-fixed-dim border-l-4 border-secondary-fixed-dim pl-2 bg-surface-variant' : 'text-on-surface-variant hover:text-secondary pl-3 hover:bg-surface-bright'}`}
                  >
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>
                      {item.icon}
                    </span>
                    <span className={isActive ? "font-bold drop-shadow-[0_0_5px_#00dddd]" : ""}>{item.id}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="px-6 mt-auto">
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-secondary-fixed text-surface-container-lowest font-body-md text-sm font-bold uppercase py-3 border-2 border-transparent hover:bg-primary hover:border-white hover:text-white transition-all duration-200 active:scale-95 mb-4"
          >
            INSERT COIN
          </button>
          <button onClick={() => navigate('/')} className="flex items-center gap-3 py-2 font-body-md uppercase text-on-surface-variant hover:text-secondary transition-colors duration-150 text-sm">
            <span className="material-symbols-outlined text-lg">power_settings_new</span>
            LOGOUT
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative z-10 overflow-hidden">
        
        {/* TopAppBar */}
        <header className="flex justify-between items-center px-6 py-4 w-full bg-surface border-b-2 border-outline-variant z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-primary hover:text-secondary-fixed" onClick={() => setMobileMenuOpen(true)}>
              <span className="material-symbols-outlined text-3xl">menu</span>
            </button>
            <div className="flex items-center gap-2">
              <span className="text-primary font-bold hidden sm:inline">&gt;</span>
              <h2 className="font-display-lg text-primary uppercase tracking-tighter text-2xl md:text-3xl drop-shadow-[0_0_5px_#ffabf3]">
                DATA_TERMINAL<span className="blinking-cursor">_</span>
              </h2>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center bg-surface-container border-2 border-outline-variant px-3 py-1.5 focus-within:border-secondary-fixed transition-all">
              <span className="text-secondary-fixed mr-2 font-body-md">&gt;</span>
              <input 
                className="bg-transparent border-none outline-none text-on-surface font-body-md text-xs uppercase placeholder-on-surface-variant w-32 lg:w-48 focus:ring-0" 
                placeholder="SEARCH_INV..." 
                type="text" 
              />
              <span className="material-symbols-outlined text-on-surface-variant text-sm">search</span>
            </div>
          </div>
        </header>

        {/* Canvas */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar relative z-10">
          <div className="max-w-[1200px] mx-auto h-full">
            {activeTab === 'DASHBOARD' && <DashboardSummary stats={stats} username={username} />}
            {activeTab === 'CHARTS' && <ChartsView stats={stats} />}
            {activeTab === 'QUESTS' && <QuestsView stats={stats} />}
            {activeTab === 'ARSENAL' && <ArsenalView stats={stats} />}
          </div>
        </main>
      </div>

    </div>
  );
}
