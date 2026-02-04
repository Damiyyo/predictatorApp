export interface Team {
  id: string;
  name: string;
  logo: string;
}

export interface Prediction {
  homeWinProb: number;  // e.g., 0.45 for 45%
  drawProb: number;
  awayWinProb: number;
  advice: string;       // e.g., "Home Win or Draw"
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  league: string;
  kickOff: string;      // ISO Date string
  prediction: Prediction;
}