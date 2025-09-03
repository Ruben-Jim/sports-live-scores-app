import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSubscription } from '../context/SubscriptionContext';
import api from '../services/api';

const TeamsScreen = () => {
  const { 
    favoriteTeams, 
    addFavoriteTeam, 
    removeFavoriteTeam, 
    maxTeams, 
    isPaid 
  } = useSubscription();
  
  const [teams, setTeams] = useState([]);
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadTeams();
  }, []);

  useEffect(() => {
    filterTeams();
  }, [teams, searchQuery]);

  const loadTeams = async () => {
    try {
      setLoading(true);
      const teamsData = await api.getTeams();
      setTeams(teamsData);
    } catch (error) {
      console.error('Error loading teams:', error);
      Alert.alert('Error', 'Failed to load teams');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTeams();
    setRefreshing(false);
  };

  const filterTeams = () => {
    if (!searchQuery.trim()) {
      setFilteredTeams(teams);
    } else {
      const filtered = teams.filter(team =>
        team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        team.league.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredTeams(filtered);
    }
  };

  const handleAddTeam = async (team) => {
    try {
      await addFavoriteTeam(team);
      Alert.alert('Success', `${team.name} added to favorites!`);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleRemoveTeam = async (teamId) => {
    try {
      await removeFavoriteTeam(teamId);
      Alert.alert('Success', 'Team removed from favorites');
    } catch (error) {
      Alert.alert('Error', 'Failed to remove team');
    }
  };

  const isTeamFavorite = (teamId) => {
    return favoriteTeams.some(team => team.id === teamId);
  };

  const renderTeamCard = (team) => {
    const isFavorite = isTeamFavorite(team.id);
    
    return (
      <View key={team.id} style={styles.teamCard}>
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
          onPress={() => isFavorite ? handleRemoveTeam(team.id) : handleAddTeam(team)}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavorite ? '#fff' : '#666'}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>Teams</Text>
        <View style={styles.subscriptionInfo}>
          <Text style={styles.teamCount}>
            {favoriteTeams.length}/{maxTeams}
          </Text>
          <Text style={styles.subscriptionType}>
            {isPaid ? 'Premium' : 'Free'}
          </Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search teams or leagues..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Subscription Limit Warning */}
      {favoriteTeams.length >= maxTeams && (
        <View style={styles.warningContainer}>
          <Ionicons name="warning" size={20} color="#f59e0b" />
          <Text style={styles.warningText}>
            You've reached your team limit ({maxTeams}). 
            {!isPaid && ' Upgrade to Premium to track up to 100 teams!'}
          </Text>
        </View>
      )}

      {/* Teams List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <Ionicons name="football" size={48} color="#3b82f6" />
          <Text style={styles.loadingText}>Loading teams...</Text>
        </View>
      ) : filteredTeams.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="people-outline" size={64} color="#ccc" />
          <Text style={styles.emptyTitle}>No Teams Found</Text>
          <Text style={styles.emptyText}>
            {searchQuery ? 'Try adjusting your search terms.' : 'No teams available at the moment.'}
          </Text>
        </View>
      ) : (
        <View style={styles.teamsContainer}>
          {filteredTeams.map(renderTeamCard)}
        </View>
      )}

      {/* Upgrade Banner */}
      {!isPaid && (
        <View style={styles.upgradeBanner}>
          <View style={styles.upgradeContent}>
            <Text style={styles.upgradeTitle}>Upgrade to Premium</Text>
            <Text style={styles.upgradeText}>
              Track up to 100 teams and get unlimited access to live scores!
            </Text>
          </View>
          <TouchableOpacity style={styles.upgradeButton}>
            <Text style={styles.upgradeButtonText}>Upgrade</Text>
          </TouchableOpacity>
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
  subscriptionInfo: {
    alignItems: 'flex-end',
  },
  teamCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  subscriptionType: {
    fontSize: 12,
    color: '#666',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 12,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#333',
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: '#92400e',
    marginLeft: 10,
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
  teamsContainer: {
    paddingHorizontal: 20,
  },
  teamCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  teamInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  teamLogo: {
    fontSize: 32,
    marginRight: 15,
  },
  teamDetails: {
    flex: 1,
  },
  teamName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  teamLeague: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  teamCountry: {
    fontSize: 12,
    color: '#999',
  },
  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButtonActive: {
    backgroundColor: '#ef4444',
  },
  favoriteButtonInactive: {
    backgroundColor: '#f3f4f6',
  },
  upgradeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3b82f6',
    margin: 20,
    padding: 20,
    borderRadius: 12,
  },
  upgradeContent: {
    flex: 1,
  },
  upgradeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  upgradeText: {
    fontSize: 14,
    color: '#dbeafe',
    lineHeight: 20,
  },
  upgradeButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  upgradeButtonText: {
    color: '#3b82f6',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default TeamsScreen; 