import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { Header } from './components/layout/Header';
import { MatchGrid } from './features/predictions/MatchGrid';
import { LeagueList } from './features/leagues/LeagueList';
import { MatchDetail } from './features/predictions/MatchDetails';
import { MOCK_DATA } from './data/mockData';

// CRITICAL: Ensure this matches the physical filename exactly (ThemeContext.tsx)
import { ThemeProvider } from './context/ThemeContextTemp'; 

export default function App() {
  const [viewMode, setViewMode] = useState<'matches' | 'leagues'>('matches');

  // Flatten matches and include the leagueId for logos
  const allMatches = MOCK_DATA.flatMap(l => 
    l.matches.map(m => ({ 
      ...m, 
      leagueName: l.league, 
      leagueIcon: l.icon,
      leagueId: l.id 
    }))
  );

  return (
    <ThemeProvider>
      <BrowserRouter>
        {/* Main Wrapper:
          - Handles background transition between Light (#F5F5F7) and Dark (#0A0A0A)
          - Handles text color shift
        */}
        <div className="min-h-screen transition-colors duration-500 bg-[#F5F5F7] text-slate-900 dark:bg-[#0A0A0A] dark:text-white selection:bg-neon selection:text-black">
          
          {/* Header containing the View Switcher and Theme Toggle */}
          <Header viewMode={viewMode} setViewMode={setViewMode} />
          
          <main className="p-6 max-w-7xl mx-auto min-h-[calc(100vh-200px)]">
            <Routes>
              {/* Dashboard: Matches or Leagues */}
              <Route path="/" element={
                viewMode === 'matches' 
                  ? <MatchGrid matches={allMatches} /> 
                  : <LeagueList leagues={MOCK_DATA} />
              } />

              {/* Match Details with Real-Time H2H Data */}
              <Route path="/match/:id" element={<MatchDetail matches={allMatches} />} />
            </Routes>
          </main>

          <footer className="p-10 border-t border-black/5 dark:border-white/5 text-center transition-opacity">
            <div className="opacity-40 dark:opacity-20">
              <p className="text-[10px] font-mono uppercase tracking-[0.4em] mb-2">
                Predictive Intelligence Engine
              </p>
              <p className="text-xs font-mono uppercase tracking-[0.2em]">
                © 2026 FootballPredict AI • Data via API-Sports
              </p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}