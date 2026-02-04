// 2026 Season Data - Last Updated: Feb 2, 2026
export interface Match {
  id: string; 
  home: string;
  away: string;
  homeId: number; 
  awayId: number; 
  prob: string;
  advice: string;
  leagueId: number; // Added to match interface for easier access to logos
  leagueName?: string;
  leagueIcon?: string;
}

export interface League {
  id: number; // This is the Official API League ID
  league: string;
  icon: string;
  clubs: string[];
  matches: Match[];
}

export const MOCK_DATA: League[] = [
  { 
    id: 39, // Premier League API ID
    league: "Premier League", 
    icon: "🦁", 
    clubs: ["Arsenal", "Manchester City", "Aston Villa", "Manchester United", "Chelsea", "Liverpool", "Brentford", "Fulham", "Everton", "Newcastle", "Sunderland", "Bournemouth", "Brighton", "Tottenham", "Crystal Palace", "Leeds", "Nottingham Forest", "West Ham", "Burnley", "Wolves"],
    matches: [{ 
      id: "pl-1",
      home: "Liverpool", 
      away: "Man City", 
      homeId: 40, 
      awayId: 50, 
      leagueId: 39,
      prob: "45%", 
      advice: "Home Win" 
    }]
  },
  { 
    id: 203, // Süper Lig API ID
    league: "Süper Lig", 
    icon: "🇹🇷", 
    clubs: ["Galatasaray", "Fenerbahçe", "Trabzonspor", "Göztepe", "Beşiktaş", "Başakşehir", "Samsunspor", "Gaziantep", "Kocaelispor", "Alanyaspor", "Gençlerbirliği", "Rizespor", "Antalyaspor","Konyaspor", "Eyüpspor", "Kasımpaşa", "Kayserispor", "Karagümrük"],
    matches: [{ 
      id: "sl-1",
      home: "Galatasaray", 
      away: "Fenerbahçe", 
      homeId: 610, 
      awayId: 611, 
      leagueId: 203,
      prob: "38%", 
      advice: "Draw" 
    }]
  },
  { 
    id: 140, // La Liga API ID
    league: "La Liga", 
    icon: "🇪🇸", 
    clubs: ["Real Madrid", "Barcelona", "Atletico Madrid", "Girona", "Real Sociedad", "Athletic Bilbao", "Villarreal", "Real Betis", "Espanyol", "Celta Vigo", "Osasuna", "Alaves", "Elche", "Getafe", "Sevilla", "Valencia", "Rayo Vallecano", "Real Oviedo", "Levante", "Mallorca"],
    matches: [{ 
      id: "ll-1",
      home: "Real Madrid", 
      away: "Barcelona", 
      homeId: 541, 
      awayId: 529, 
      leagueId: 140,
      prob: "52%", 
      advice: "Over 2.5 Goals" 
    }]
  },
  { 
    id: 78, // Bundesliga API ID
    league: "Bundesliga", 
    icon: "🇩🇪", 
    clubs: ["Bayer Leverkusen", "Bayern Munich", "RB Leipzig", "Dortmund", "Stuttgart", "Eintracht Frankfurt", "Hoffenheim", "Freiburg", "Union Berlin", "FC Köln", "Wolfsburg", "Hamburger SV", "Mainz", "Werder Bremen", "St. Pauli", "Heidenheim", "Augsburg", "Mönchengladbach"],
    matches: [{ 
      id: "bl-1",
      home: "Bayern Munich", 
      away: "Dortmund", 
      homeId: 157, 
      awayId: 165, 
      leagueId: 78,
      prob: "61%", 
      advice: "Home Win" 
    }]
  },
  { 
    id: 88, // Eredivisie API ID
    league: "Eredivisie", 
    icon: "🇳🇱", 
    clubs: ["PSV Eindhoven", "Feyenoord", "Ajax", "AZ Alkmaar", "Twente", "Sparta Rotterdam", "Groningen", "Zwolle", "Heerenveen", "Utrecht","Excelsior", "G.A. Eagles", "FC Volendam", "Telstar", "NAC Breda", "Nijmegen", "Sittard"],
    matches: [{ 
      id: "ed-1",
      home: "AZ Alkmaar", 
      away: "Ajax", 
      homeId: 201, 
      awayId: 194, 
      leagueId: 88,
      prob: "50%", 
      advice: "Away Win" 
    }]
  },
  { 
    id: 135, // Serie A API ID
    league: "Serie A", 
    icon: "🇮🇹", 
    clubs: ["Inter Milan", "AC Milan", "Napoli", "Juventus", "AS Roma", "Como", "Atalanta", "Lazio", "Bologna", "Udinese", "Sassuolo", "Cagliari","Torino", "Genoa", "Cremonese", "Parma", "US Lecce", "Fiorentina", "SC Pisa", "Verona"],
    matches: [{ 
      id: "sa-1",
      home: "Sassuolo", 
      away: "Inter Milan", 
      homeId: 489, 
      awayId: 496, 
      leagueId: 135,
      prob: "69%", 
      advice: "Away Win" 
    }]
  }
];