import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      navigate(`/dashboard/${username.trim()}`);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-12">
      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center">
        {/* Decorative Retro Header */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-variant border-2 border-primary mb-8 tracking-wider uppercase shadow-[0_0_10px_rgba(255,171,243,0.5)]">
          <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
          <span className="font-body-md text-label-sm text-secondary">LVL 1 SYSTEM READY</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-4 text-primary drop-shadow-[0_0_10px_#ffabf3] uppercase">
          LEET_LEVEL_UP<span className="blinking-cursor">_</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mb-12 font-body-md uppercase tracking-wider">
          Insert coin to analyze player stats, unlock achievements, and view skill progression.
        </p>

        {/* Search Bar Terminal */}
        <div className="w-full max-w-md flex justify-center mb-16 relative">
          <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-6">
            <div className="w-full flex items-center bg-surface-container border-2 border-outline-variant px-4 py-3 focus-within:border-secondary-fixed focus-within:shadow-[0_0_10px_#00fbfb] transition-all">
              <span className="text-secondary-fixed mr-3 font-body-md font-bold">&gt;</span>
              <input
                id="player-username-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-transparent border-none outline-none text-on-surface font-body-md text-lg uppercase placeholder-on-surface-variant w-full focus:ring-0"
                placeholder="ENTER PLAYER ID..."
                required
              />
            </div>
            
            <button
              id="start-button"
              type="submit"
              className="w-full bg-secondary-fixed text-surface-container-lowest font-body-md uppercase py-4 border-2 border-transparent hover:bg-primary hover:border-secondary hover:text-secondary hover:shadow-[0_0_15px_#ffabf3] transition-all duration-200 active:scale-95 font-bold tracking-widest text-lg"
            >
              INSERT COIN / START
            </button>
          </form>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-left mt-8">
          <div className="bento-card p-6 flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-4xl text-primary mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>leaderboard</span>
            <h3 className="font-headline-md text-secondary tracking-wide uppercase text-lg mb-2">Track Output</h3>
            <p className="font-body-md text-sm text-on-surface-variant">Visualize your problem-solving frequency and level progress.</p>
          </div>
          <div className="bento-card p-6 flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-4xl text-secondary-fixed mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>swords</span>
            <h3 className="font-headline-md text-secondary tracking-wide uppercase text-lg mb-2">Quests</h3>
            <p className="font-body-md text-sm text-on-surface-variant">Complete daily coding objectives to earn Leet Coins.</p>
          </div>
          <div className="bento-card p-6 flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-4xl text-tertiary-fixed mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>backpack</span>
            <h3 className="font-headline-md text-secondary tracking-wide uppercase text-lg mb-2">Arsenal</h3>
            <p className="font-body-md text-sm text-on-surface-variant">Unlock profile badges, retro themes, and legendary items.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
