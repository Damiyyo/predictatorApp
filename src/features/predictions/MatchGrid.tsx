import { Link } from "react-router-dom";
import type { Match } from "../../data/mockData";

export const MatchGrid = ({ matches }: { matches: Match[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-700">
    {matches.map((match, i) => (
      <Link to={`/match/${match.id || i}`} key={i} className="block no-underline">
        <div className="bg-[#121212] border border-white/5 rounded-3xl p-6 hover:border-neon/30 hover:bg-white/[0.02] transition-all group cursor-pointer h-full">
          
          {/* League Header with Logo */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10">
              <img 
                src={`https://media.api-sports.io/football/leagues/${match.leagueId}.png`} 
                alt="" 
                className="w-4 h-4 object-contain"
                onError={(e) => (e.currentTarget.style.display = 'none')} 
              />
              <span className="text-[11px] font-bold text-white/70 uppercase tracking-tight">
                {match.leagueName}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-neon/40">● LIVE</span>
            </div>
          </div>

          {/* Teams with Logos */}
          <div className="flex justify-between items-center mb-8 px-2 text-center gap-4">
            <div className="flex-1 flex flex-col items-center gap-3">
              <img 
                src={`https://media.api-sports.io/football/teams/${match.homeId}.png`} 
                alt={match.home} 
                className="w-12 h-12 object-contain filter drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform" 
              />
              <div className="font-bold text-sm uppercase tracking-tight line-clamp-1">{match.home}</div>
            </div>

            <div className="px-2 text-white/10 font-black italic text-xl">VS</div>

            <div className="flex-1 flex flex-col items-center gap-3">
              <img 
                src={`https://media.api-sports.io/football/teams/${match.awayId}.png`} 
                alt={match.away} 
                className="w-12 h-12 object-contain filter drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform" 
              />
              <div className="font-bold text-sm uppercase tracking-tight line-clamp-1">{match.away}</div>
            </div>
          </div>

          {/* Prediction Section */}
          <div className="bg-black/40 rounded-2xl p-4 flex justify-between items-center border border-white/5 group-hover:border-neon/20 transition-colors">
            <div>
              <p className="text-[10px] text-white/30 uppercase font-bold mb-1">Pick</p>
              <span className="text-neon font-black tracking-tight">{match.advice}</span>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-white/30 uppercase font-bold mb-1">Conf.</p>
              <span className="text-white/80 font-mono text-sm">{match.prob}</span>
            </div>
          </div>
        </div>
      </Link>
    ))}
  </div>
);