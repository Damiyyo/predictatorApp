// Use local proxy endpoint instead of direct external API calls
const BASE_URL = '/api';

export const footballApi = {
  /**
   * Fetches H2H stats strictly between 2024 and 2025
   */
  getH2H: async (teamA: number, teamB: number) => {
    // Setting the requested timeline (Modern Era)
    const fromDate = '2024-01-01';
    const toDate = '2025-12-31';

    try {
      const res = await fetch(
        `${BASE_URL}/fixtures/headtohead?h2h=${teamA}-${teamB}&from=${fromDate}&to=${toDate}`, 
        { 
          method: 'GET',
        }
      );
      
      const data = await res.json();
      
      if (data.errors && Object.keys(data.errors).length > 0) {
        console.error("API Error:", data.errors);
        return [];
      }
      
      // Returns results sorted by date (most recent first)
      return data.response;
    } catch (error) {
      console.error("Fetch failed:", error);
      return [];
    }
  },

  /**
   * Monitoring your 100 requests/day limit
   */
  getAccountStatus: async () => {
    try {
      const res = await fetch(`${BASE_URL}/status`, { method: 'GET' });
      return await res.json();
    } catch (error) {
      console.error("Status check failed:", error);
      return null;
    }
  }
};
