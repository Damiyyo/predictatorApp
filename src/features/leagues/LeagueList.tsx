import { useState } from 'react';

interface League {
  id: number;
  league: string;
  icon: string;
  clubs: string[];
}

export const LeagueList = ({ leagues }: { leagues: League[] }) => {
  const [expandedLeague, setExpandedLeague] = useState<string | null>(null);

  return (
    <div className="space-y-3 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700">
      <div className="mb-8">
        <h2 className="text-xl font-bold tracking-tight text-white/90">Available Leagues</h2>
        <p className="text-sm text-white/40">Select a league to view participating clubs and active insights.</p>
      </div>

      {leagues.map((league) => {
        const isOpen = expandedLeague === league.league;
        
        return (
          <div 
            key={league.id} 
            className={`group border transition-all duration-500 rounded-3xl overflow-hidden
              ${isOpen 
                ? 'bg-white/5 border-neon/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)]' 
                : 'bg-[#121212] border-white/5 hover:border-white/20'}`}
          >
            <button 
              onClick={() => setExpandedLeague(isOpen ? null : league.league)}
              className="w-full p-6 flex justify-between items-center outline-none"
            >
              <div className="flex items-center gap-5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-all duration-500
                  ${isOpen ? 'bg-neon text-black scale-110' : 'bg-white/5 text-white'}`}>
                  {league.icon}
                </div>
                <div className="text-left">
                  <h3 className={`font-bold text-lg transition-colors ${isOpen ? 'text-neon' : 'text-white'}`}>
                    {league.league}
                  </h3>
                  <p className="text-xs text-white/30 uppercase tracking-widest">{league.clubs.length} Clubs</p>
                </div>
              </div>
              <div className={`w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all duration-500
                ${isOpen ? 'rotate-180 bg-neon border-neon text-black' : 'text-white/20 group-hover:text-white'}`}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
            
            {/* --- IMPROVED DROPDOWN --- */}
            <div className={`transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] 
              ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="px-6 pb-8 pt-2 border-t border-white/5">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mt-4">
                  {league.clubs.sort().map((club) => (
                    <div 
                      key={club} 
                      className="group/item flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-neon hover:border-neon transition-all cursor-pointer"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-neon group-hover/item:bg-black transition-colors" />
                      <span className="text-sm font-medium text-white/60 group-hover/item:text-black truncate">
                        {club}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};