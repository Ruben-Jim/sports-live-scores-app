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
import { useSubscription } from '../context/SubscriptionContext';
import api from '../services/api';

const TeamDetailScreen = ({ route, navigation }) => {
  const { teamId, teamName } = route.params;
  const { addFavoriteTeam, removeFavoriteTeam, favoriteTeams } = useSubscription();
  
  const [team, setTeam] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadTeamData();
  }, [teamId]);

  const loadTeamData = async () => {
    try {
      setLoading(true);
      // In a real app, you would fetch team details from API
      const teamData = {
        id: teamId,
        name: teamName,
        logo: '🔴', // This would come from API
        league: 'Premier League',
        country: 'England',
        founded: 1878,
        stadium: 'Old Trafford',
        manager: 'Erik ten Hag',
      };
      setTeam(teamData);

      const teamMatches = await api.getTeamMatches(teamId);
      setMatches(teamMatches);
    } catch (error) {
      console.error('Error loading team data:', error);
      Alert.alert('Error', 'Failed to load team data');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTeamData();
    setRefreshing(false);
  };

  const handleToggleFavorite = async () => {
    try {
      if (isFavorite) {
        await removeFavoriteTeam(team.id);
        Alert.alert('Success', 'Team removed from favorites');
      } else {
        await addFavoriteTeam(team);
        Alert.alert('Success', 'Team added to favorites');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const isFavorite = favoriteTeams.some(t => t.id === teamId);

  const renderMatchCard = (match) => (
    <View key={match.id} style={styles.matchCard}>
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
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Ionicons name="football" size={48} color="#3b82f6" />
        <Text style={styles.loadingText}>Loading team data...</Text>
      </View>
    );
  }

  if (!team) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle" size={48} color="#ef4444" />
        <Text style={styles.errorText}>Team not found</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Team Header */}
      <View style={styles.teamHeader}>
        <View style={styles.teamInfo}>
          <Text style={styles.teamLogo}>{team.logo}</Text>
          <View style={styles.teamDetails}>
            <Text style={styles.teamName}>{team.name}</Text>
            <Text style={styles.teamLeague}>{team.league}</Text>
            <Text style={styles.teamCountry}>{team.country}</Text>
          </View>
        </View>
        
        <TouchableOpacity
          style={[
            styles.favoriteButton,
            isFavorite ? styles.favoriteButtonActive : styles.favoriteButtonInactive
          ]}
          onPress={handleToggleFavorite}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite ? '#fff' : '#666'}
          />
        </TouchableOpacity>
      </View>

      {/* Team Stats */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Team Information</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Founded</Text>
            <Text style={styles.statValue}>{team.founded}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Stadium</Text>
            <Text style={styles.statValue}>{team.stadium}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Manager</Text>
            <Text style={styles.statValue}>{team.manager}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Status</Text>
            <Text style={styles.statValue}>
              {isFavorite ? 'Favorite' : 'Not Following'}
            </Text>
          </View>
        </View>
      </View>

      {/* Recent Matches */}
      <View style={styles.matchesSection}>
        <Text style={styles.sectionTitle}>Recent Matches</Text>
        
        {matches.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="football-outline" size={48} color="#ccc" />
            <Text style={styles.emptyText}>No recent matches</Text>
          </View>
        ) : (
          matches.map(renderMatchCard)
        )}
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsSection}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="calendar-outline" size={24} color="#3b82f6" />
            <Text style={styles.actionText}>Schedule</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="stats-chart-outline" size={24} color="#3b82f6" />
            <Text style={styles.actionText}>Stats</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="people-outline" size={24} color="#3b82f6" />
            <Text style={styles.actionText}>Squad</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="trophy-outline" size={24} color="#3b82f6" />
            <Text style={styles.actionText}>Trophies</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    marginTop: 16,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#ef4444',
    marginTop: 16,
  },
  teamHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  teamInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  teamLogo: {
    fontSize: 48,
    marginRight: 15,
  },
  teamDetails: {
    flex: 1,
  },
  teamName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  teamLeague: {
    fontSize: 16,
    color: '#666',
    marginBottom: 2,
  },
  teamCountry: {
    fontSize: 14,
    color: '#999',
  },
  favoriteButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButtonActive: {
    backgroundColor: '#ef4444',
  },
  favoriteButtonInactive: {
    backgroundColor: '#f3f4f6',
  },
  statsSection: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  statsGrid: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  matchesSection: {
    marginTop: 20,
    paddingHorizontal: 20,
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
  liveIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
    marginRight: 6,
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
  },
  teamContainer: {
    flex: 1,
    alignItems: 'center',
  },
  teamName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: 8,
  },
  scoreContainer: {
    paddingHorizontal: 20,
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 10,
  },
  actionsSection: {
    marginTop: 20,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  actionText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
  },
});

export default TeamDetailScreen; 