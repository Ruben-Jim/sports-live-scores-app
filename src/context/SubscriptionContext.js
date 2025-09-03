import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';

const SubscriptionContext = createContext();

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }) => {
  const [isPaid, setIsPaid] = useState(false);
  const [favoriteTeams, setFavoriteTeams] = useState([]);
  const [favoriteLeagues, setFavoriteLeagues] = useState([]);

  const maxTeams = isPaid ? 100 : 2;
  const maxLeagues = isPaid ? 50 : 1;

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const storedIsPaid = await SecureStore.getItemAsync('isPaid');
      const storedTeams = await SecureStore.getItemAsync('favoriteTeams');
      const storedLeagues = await SecureStore.getItemAsync('favoriteLeagues');

      if (storedIsPaid !== null) {
        setIsPaid(JSON.parse(storedIsPaid));
      }
      if (storedTeams !== null) {
        setFavoriteTeams(JSON.parse(storedTeams));
      }
      if (storedLeagues !== null) {
        setFavoriteLeagues(JSON.parse(storedLeagues));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const saveUserData = async () => {
    try {
      await SecureStore.setItemAsync('isPaid', JSON.stringify(isPaid));
      await SecureStore.setItemAsync('favoriteTeams', JSON.stringify(favoriteTeams));
      await SecureStore.setItemAsync('favoriteLeagues', JSON.stringify(favoriteLeagues));
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  };

  const toggleSubscription = async () => {
    const newIsPaid = !isPaid;
    setIsPaid(newIsPaid);
    
    // If downgrading to free, remove excess teams
    if (!newIsPaid && favoriteTeams.length > 2) {
      setFavoriteTeams(favoriteTeams.slice(0, 2));
    }
    
    await saveUserData();
  };

  const addFavoriteTeam = async (team) => {
    if (favoriteTeams.length >= maxTeams) {
      throw new Error(`You can only track ${maxTeams} teams with your current plan.`);
    }
    
    if (favoriteTeams.find(t => t.id === team.id)) {
      throw new Error('Team is already in your favorites.');
    }
    
    const newTeams = [...favoriteTeams, team];
    setFavoriteTeams(newTeams);
    await saveUserData();
  };

  const removeFavoriteTeam = async (teamId) => {
    const newTeams = favoriteTeams.filter(team => team.id !== teamId);
    setFavoriteTeams(newTeams);
    await saveUserData();
  };

  const addFavoriteLeague = async (league) => {
    if (favoriteLeagues.length >= maxLeagues) {
      throw new Error(`You can only track ${maxLeagues} leagues with your current plan.`);
    }
    
    if (favoriteLeagues.find(l => l.id === league.id)) {
      throw new Error('League is already in your favorites.');
    }
    
    const newLeagues = [...favoriteLeagues, league];
    setFavoriteLeagues(newLeagues);
    await saveUserData();
  };

  const removeFavoriteLeague = async (leagueId) => {
    const newLeagues = favoriteLeagues.filter(league => league.id !== leagueId);
    setFavoriteLeagues(newLeagues);
    await saveUserData();
  };

  const value = {
    isPaid,
    favoriteTeams,
    favoriteLeagues,
    maxTeams,
    maxLeagues,
    toggleSubscription,
    addFavoriteTeam,
    removeFavoriteTeam,
    addFavoriteLeague,
    removeFavoriteLeague,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
}; 