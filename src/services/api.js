import axios from 'axios';

// Mock API data for demonstration
// In a real app, you would use a real sports API like API-Sports, TheSportsDB, etc.

const MOCK_TEAMS = [
  { id: 1, name: 'Manchester United', league: 'Premier League', country: 'England', logo: '🔴' },
  { id: 2, name: 'Liverpool', league: 'Premier League', country: 'England', logo: '🔴' },
  { id: 3, name: 'Arsenal', league: 'Premier League', country: 'England', logo: '🔴' },
  { id: 4, name: 'Chelsea', league: 'Premier League', country: 'England', logo: '🔵' },
  { id: 5, name: 'Manchester City', league: 'Premier League', country: 'England', logo: '🔵' },
  { id: 6, name: 'Barcelona', league: 'La Liga', country: 'Spain', logo: '🔵🔴' },
  { id: 7, name: 'Real Madrid', league: 'La Liga', country: 'Spain', logo: '⚪' },
  { id: 8, name: 'Bayern Munich', league: 'Bundesliga', country: 'Germany', logo: '🔴' },
  { id: 9, name: 'PSG', league: 'Ligue 1', country: 'France', logo: '🔵🔴' },
  { id: 10, name: 'Juventus', league: 'Serie A', country: 'Italy', logo: '⚫⚪' },
];

const MOCK_LEAGUES = [
  { id: 1, name: 'Premier League', country: 'England', logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 2, name: 'La Liga', country: 'Spain', logo: '🇪🇸' },
  { id: 3, name: 'Bundesliga', country: 'Germany', logo: '🇩🇪' },
  { id: 4, name: 'Ligue 1', country: 'France', logo: '🇫🇷' },
  { id: 5, name: 'Serie A', country: 'Italy', logo: '🇮🇹' },
  { id: 6, name: 'Champions League', country: 'Europe', logo: '🏆' },
  { id: 7, name: 'Europa League', country: 'Europe', logo: '🏆' },
];

const MOCK_LIVE_MATCHES = [
  {
    id: 1,
    homeTeam: { id: 1, name: 'Manchester United', logo: '🔴' },
    awayTeam: { id: 2, name: 'Liverpool', logo: '🔴' },
    homeScore: 2,
    awayScore: 1,
    status: 'LIVE',
    time: '67\'',
    league: 'Premier League',
    events: [
      { type: 'goal', team: 'home', minute: 12, player: 'Rashford' },
      { type: 'goal', team: 'away', minute: 34, player: 'Salah' },
      { type: 'goal', team: 'home', minute: 58, player: 'Bruno' },
      { type: 'yellow', team: 'away', minute: 45, player: 'Van Dijk' },
    ]
  },
  {
    id: 2,
    homeTeam: { id: 6, name: 'Barcelona', logo: '🔵🔴' },
    awayTeam: { id: 7, name: 'Real Madrid', logo: '⚪' },
    homeScore: 0,
    awayScore: 0,
    status: 'LIVE',
    time: '23\'',
    league: 'La Liga',
    events: [
      { type: 'yellow', team: 'home', minute: 15, player: 'Gavi' },
    ]
  },
  {
    id: 3,
    homeTeam: { id: 8, name: 'Bayern Munich', logo: '🔴' },
    awayTeam: { id: 9, name: 'PSG', logo: '🔵🔴' },
    homeScore: 1,
    awayScore: 2,
    status: 'LIVE',
    time: '89\'',
    league: 'Champions League',
    events: [
      { type: 'goal', team: 'home', minute: 8, player: 'Kane' },
      { type: 'goal', team: 'away', minute: 32, player: 'Mbappé' },
      { type: 'goal', team: 'away', minute: 67, player: 'Messi' },
      { type: 'red', team: 'home', minute: 78, player: 'Upamecano' },
    ]
  },
];

class SportsAPI {
  constructor() {
    this.baseURL = 'https://api-football-v1.p.rapidapi.com/v3';
    this.apiKey = 'YOUR_API_KEY'; // Replace with actual API key
  }

  // Mock methods for demonstration
  async getTeams() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_TEAMS;
  }

  async getLeagues() {
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_LEAGUES;
  }

  async getLiveMatches() {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return MOCK_LIVE_MATCHES;
  }

  async getTeamMatches(teamId) {
    await new Promise(resolve => setTimeout(resolve, 800));
    return MOCK_LIVE_MATCHES.filter(match => 
      match.homeTeam.id === teamId || match.awayTeam.id === teamId
    );
  }

  async getLeagueMatches(leagueId) {
    await new Promise(resolve => setTimeout(resolve, 800));
    return MOCK_LIVE_MATCHES.filter(match => 
      match.league === MOCK_LEAGUES.find(l => l.id === leagueId)?.name
    );
  }

  // Real API methods (commented out for demonstration)
  /*
  async getTeams() {
    try {
      const response = await axios.get(`${this.baseURL}/teams`, {
        headers: {
          'X-RapidAPI-Key': this.apiKey,
          'X-RapidAPI-Host': 'api-football-v1.p.rapidapi.com'
        }
      });
      return response.data.response;
    } catch (error) {
      console.error('Error fetching teams:', error);
      throw error;
    }
  }

  async getLiveMatches() {
    try {
      const response = await axios.get(`${this.baseURL}/fixtures/live`, {
        headers: {
          'X-RapidAPI-Key': this.apiKey,
          'X-RapidAPI-Host': 'api-football-v1.p.rapidapi.com'
        }
      });
      return response.data.response;
    } catch (error) {
      console.error('Error fetching live matches:', error);
      throw error;
    }
  }
  */
}

export default new SportsAPI(); 