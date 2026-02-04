import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { footballApi } from '../../services/api'; // Ensure this path is correct
import { GlassButton } from '../../components/core/GlassButton';

interface MatchDetailsProps {
  matches: any[];
}

export const MatchDetail = ({ matches }: MatchDetailsProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [h2hData, setH2hData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Find the specific match details from our data
  const currentMatch = matches.find((m) => m.id === id);

  useEffect(() => {
    const fetchStats = async () => {
      if (currentMatch?.homeId && currentMatch?.awayId) {
        setLoading(true);
        // 2. Call the API using the IDs from mockData
        const data = await footballApi.getH2H(currentMatch.homeId, currentMatch.awayId);
        setH2hData(data);
        setLoading(false);
      }
    };

    fetchStats();
  }, [currentMatch]);

  if (!currentMatch) return <div className="p-20 text-center">Match not found.</div>;

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <GlassButton onClick={() => navigate(-1)}>← Back to Predictions</GlassButton>

      {/* Header Section */}
      <div className="mt-10 mb-12 text-center">
        <div className="flex justify-around items-center bg-[#121212] p-8 rounded-3xl border border-white/5 shadow-2xl">
          <div className="flex-1">
            <h2 className="text-3xl font-black uppercase tracking-tighter">{currentMatch.home}</h2>
            <p className="text-neon text-xs font-mono mt-2 uppercase">Home</p>
          </div>
          <div className="px-6 text-white/10 font-black italic text-5xl">VS</div>
          <div className="flex-1">
            <h2 className="text-3xl font-black uppercase tracking-tighter">{currentMatch.away}</h2>
            <p className="text-white/30 text-xs font-mono mt-2 uppercase">Away</p>
          </div>
        </div>
      </div>

      {/* Head to Head Results Section */}
      <div className="bg-[#121212] rounded-3xl border border-white/5 p-6 md:p-10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-xl font-bold italic tracking-tight uppercase">Head to Head History</h3>
            <p className="text-white/40 text-sm">Real-time data from past encounters</p>
          </div>
          <div className="text-right">
             <span className="text-[10px] bg-neon/10 text-neon px-3 py-1 rounded-full font-bold uppercase tracking-widest">Verified Stats</span>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-8 h-8 border-4 border-neon border-t-transparent rounded-full animate-spin"></div>
            <p className="text-neon font-mono text-xs animate-pulse">ANALYZING API-SPORTS DATA...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {h2hData.length > 0 ? (
              h2hData.slice(0, 6).map((item: any) => (
                <div key={item.fixture.id} className="group flex justify-between items-center p-5 bg-black/40 border border-white/5 rounded-2xl hover:border-neon/30 transition-all">
                  <div className={`flex-1 text-sm font-bold ${item.goals.home > item.goals.away ? 'text-white' : 'text-white/40'}`}>
                    {item.teams.home.name}
                  </div>
                  <div className="px-6 flex flex-col items-center">
                    <span className="text-xs text-white/20 mb-1 font-mono">{new Date(item.fixture.date).getFullYear()}</span>
                    <div className="bg-white/5 px-4 py-1 rounded-lg font-black text-neon tracking-widest">
                      {item.goals.home} - {item.goals.away}
                    </div>
                  </div>
                  <div className={`flex-1 text-right text-sm font-bold ${item.goals.away > item.goals.home ? 'text-white' : 'text-white/40'}`}>
                    {item.teams.away.name}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center py-10 text-white/20 uppercase text-xs tracking-widest font-bold">No H2H Data Found in API-Sports Database</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};