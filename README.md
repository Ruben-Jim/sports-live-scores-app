# Sports Live Scores App

A React Native Expo app for tracking live sports scores with team and league management. Features a freemium model with subscription-based limits.

## Features

### 🏆 Core Features
- **Live Score Tracking**: Real-time updates for ongoing matches
- **Team Management**: Add/remove favorite teams with subscription limits
- **League Tracking**: Follow specific leagues and competitions
- **Subscription Model**: Free (2 teams) vs Premium (100 teams)
- **Real-time Updates**: Auto-refresh every 30 seconds
- **Match Events**: Goals, cards, substitutions tracking

### 📱 App Screens
- **Home**: Overview of favorite teams and live matches
- **Live Scores**: All current live matches with detailed events
- **Teams**: Browse and manage favorite teams
- **Settings**: Subscription management and app preferences
- **Team Details**: Detailed team information and recent matches

### 💰 Subscription Tiers
- **Free Plan**: Track up to 2 teams and 1 league
- **Premium Plan**: Track up to 100 teams and 50 leagues

## Tech Stack

- **React Native** with Expo
- **React Navigation** for screen management
- **Expo SecureStore** for data persistence
- **Axios** for API calls
- **Expo Vector Icons** for UI icons

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sports-live-scores-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

### API Configuration

The app currently uses mock data for demonstration. To integrate with a real sports API:

1. **Choose a Sports API** (recommended options):
   - [API-Sports](https://api-sports.io/) - Football data
   - [TheSportsDB](https://www.thesportsdb.com/) - Free tier available
   - [Sportradar](https://www.sportradar.com/) - Professional sports data

2. **Update API Configuration**:
   - Edit `src/services/api.js`
   - Replace mock data with real API calls
   - Add your API key to the configuration

3. **Environment Variables**:
   ```bash
   # Create .env file
   SPORTS_API_KEY=your_api_key_here
   SPORTS_API_URL=https://api.example.com
   ```

## Project Structure

```
sports-live-scores-app/
├── App.js                 # Main app component
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── babel.config.js       # Babel configuration
├── src/
│   ├── context/
│   │   └── SubscriptionContext.js  # Subscription state management
│   ├── services/
│   │   └── api.js                  # API service layer
│   └── screens/
│       ├── HomeScreen.js           # Home dashboard
│       ├── LiveScoresScreen.js     # Live matches
│       ├── TeamsScreen.js          # Team management
│       ├── SettingsScreen.js       # App settings
│       └── TeamDetailScreen.js     # Team details
└── README.md
```

## Key Features Implementation

### Subscription Management
- **Context Provider**: Manages subscription state across the app
- **Secure Storage**: Persists user preferences using Expo SecureStore
- **Limit Enforcement**: Prevents adding teams beyond subscription limits
- **Upgrade Prompts**: Encourages free users to upgrade

### Real-time Updates
- **Polling**: Updates live scores every 30 seconds
- **Pull-to-refresh**: Manual refresh capability
- **Event Tracking**: Goals, cards, substitutions in real-time

### Team Management
- **Search**: Filter teams by name or league
- **Favorites**: Add/remove teams with visual feedback
- **Limits**: Enforce subscription-based team limits
- **Details**: Comprehensive team information pages

## Customization

### Adding New Sports
1. Update mock data in `src/services/api.js`
2. Add new team logos and information
3. Extend the data model for new sports

### Styling
- All styles are in StyleSheet format
- Primary color: `#3b82f6` (blue)
- Consistent card-based design
- Responsive layout for different screen sizes

### API Integration
The app is designed to easily integrate with real sports APIs:

```javascript
// Example API integration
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
```

## Deployment

### Expo Build
```bash
# Build for production
expo build:android
expo build:ios
```

### App Store Deployment
1. Configure app.json with your app details
2. Build production version
3. Submit to App Store/Google Play

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

---

**Note**: This is a demonstration app with mock data. For production use, integrate with a real sports API and implement proper error handling and data validation. 