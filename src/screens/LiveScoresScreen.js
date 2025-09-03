import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';

const LiveScoresScreen = ({ navigation }) => {
  const [liveMatches, setLiveMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadLiveMatches();
    // Set up polling for live updates every 30 seconds
    const interval = setInterval(loadLiveMatches, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadLiveMatches = async () => {
    try {
      setLoading(true);
      const matches = await api.getLiveMatches();
      setLiveMatches(matches);
    } catch (error) {
      console.error('Error loading live matches:', error);
      Alert.alert('Error', 'Failed to load live matches');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadLiveMatches();
    setRefreshing(false);
  };

  const getEventIcon = (eventType) => {
    switch (eventType) {
      case 'goal':
        return '⚽';
      case 'yellow':
        return '🟨';
      case 'red':
        return '🟥';
      case 'substitution':
        return '🔄';
      default:
        return '•';
    }
  };

  const renderMatchCard = (match) => (
    <TouchableOpacity
      key={match.id}
      style={styles.matchCard}
      onPress={() => navigation.navigate('TeamDetail', { 
        teamId: match.homeTeam.id,
        teamName: match.homeTeam.name 
      })}
    >
      <View style={styles.matchHeader}>
        <Text style={styles.leagueText}>{match.league}</Text>
        <View style={styles.statusContainer}>
          <View style={styles.liveIndicator} />
          <Text style={styles.statusText}>{match.status} {match.time}</Text>
        </View>
      </View>
      
      <View style={styles.matchContent}>
        <View style={styles.teamContainer}>
          <Text style={styles.teamLogo}>{match.homeTeam.logo}</Text>
          <Text style={styles.teamName}>{match.homeTeam.name}</Text>
        </View>
        
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>
            {match.homeScore} - {match.awayScore}
          </Text>
        </View>
        
        <View style={styles.teamContainer}>
          <Text style={styles.teamLogo}>{match.awayTeam.logo}</Text>
          <Text style={styles.teamName}>{match.awayTeam.name}</Text>
        </View>
      </View>

      {/* Match Events */}
      {match.events && match.events.length > 0 && (
        <View style={styles.eventsContainer}>
          <Text style={styles.eventsTitle}>Key Events:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {match.events.map((event, index) => (
              <View key={index} style={styles.eventItem}>
                <Text style={styles.eventIcon}>{getEventIcon(event.type)}</Text>
                <Text style={styles.eventText}>
                  {event.player} ({event.minute}')
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>Live Scores</Text>
        <View style={styles.liveIndicator}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <Ionicons name="football" size={48} color="#3b82f6" />
          <Text style={styles.loadingText}>Loading live matches...</Text>
        </View>
      ) : liveMatches.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="football-outline" size={64} color="#ccc" />
          <Text style={styles.emptyTitle}>No Live Matches</Text>
          <Text style={styles.emptyText}>
            There are no live matches at the moment. Check back later!
          </Text>
        </View>
      ) : (
        <View style={styles.matchesContainer}>
          {liveMatches.map(renderMatchCard)}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
    marginRight: 6,
  },
  liveText: {
    fontSize: 12,
    color: '#ef4444',
    fontWeight: 'bold',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    marginTop: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  matchesContainer: {
    padding: 20,
  },
  matchCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  leagueText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    color: '#ef4444',
    fontWeight: 'bold',
  },
  matchContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  teamContainer: {
    flex: 1,
    alignItems: 'center',
  },
  teamLogo: {
    fontSize: 32,
    marginBottom: 8,
  },
  teamName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  scoreContainer: {
    paddingHorizontal: 20,
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  eventsContainer: {
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 15,
  },
  eventsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 10,
  },
  eventIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  eventText: {
    fontSize: 12,
    color: '#666',
  },
});

export default LiveScoresScreen; 