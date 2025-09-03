import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSubscription } from '../context/SubscriptionContext';

const SettingsScreen = () => {
  const { 
    isPaid, 
    toggleSubscription, 
    favoriteTeams, 
    favoriteLeagues, 
    maxTeams, 
    maxLeagues 
  } = useSubscription();

  const handleSubscriptionToggle = async () => {
    try {
      await toggleSubscription();
      Alert.alert(
        'Success', 
        `Subscription ${isPaid ? 'downgraded' : 'upgraded'} to ${isPaid ? 'Free' : 'Premium'}!`
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to update subscription');
    }
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will remove all your favorite teams and leagues. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => {
          // This would clear all data in a real app
          Alert.alert('Success', 'All data cleared!');
        }},
      ]
    );
  };

  const renderSettingItem = (icon, title, subtitle, onPress, rightComponent = null) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon} size={24} color="#3b82f6" style={styles.settingIcon} />
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent || <Ionicons name="chevron-forward" size={20} color="#ccc" />}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      {/* Subscription Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Subscription</Text>
        
        <View style={styles.subscriptionCard}>
          <View style={styles.subscriptionInfo}>
            <Text style={styles.subscriptionType}>
              {isPaid ? 'Premium Plan' : 'Free Plan'}
            </Text>
            <Text style={styles.subscriptionDescription}>
              {isPaid 
                ? 'Track up to 100 teams and 50 leagues' 
                : 'Track up to 2 teams and 1 league'
              }
            </Text>
          </View>
          
          <TouchableOpacity
            style={[
              styles.subscriptionToggle,
              isPaid ? styles.premiumToggle : styles.freeToggle
            ]}
            onPress={handleSubscriptionToggle}
          >
            <Text style={styles.toggleText}>
              {isPaid ? 'Downgrade' : 'Upgrade'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{favoriteTeams.length}</Text>
            <Text style={styles.statLabel}>Teams</Text>
            <Text style={styles.statLimit}>/ {maxTeams}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{favoriteLeagues.length}</Text>
            <Text style={styles.statLabel}>Leagues</Text>
            <Text style={styles.statLimit}>/ {maxLeagues}</Text>
          </View>
        </View>
      </View>

      {/* App Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Settings</Text>
        
        {renderSettingItem(
          'notifications-outline',
          'Push Notifications',
          'Get live score updates',
          () => Alert.alert('Info', 'Push notifications coming soon!'),
          <Switch value={false} onValueChange={() => {}} />
        )}
        
        {renderSettingItem(
          'refresh-outline',
          'Auto Refresh',
          'Update scores every 30 seconds',
          () => Alert.alert('Info', 'Auto refresh is enabled'),
          <Switch value={true} onValueChange={() => {}} />
        )}
        
        {renderSettingItem(
          'language-outline',
          'Language',
          'English',
          () => Alert.alert('Info', 'Language settings coming soon!')
        )}
      </View>

      {/* Data Management */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Management</Text>
        
        {renderSettingItem(
          'trash-outline',
          'Clear All Data',
          'Remove all favorite teams and leagues',
          handleClearData
        )}
        
        {renderSettingItem(
          'download-outline',
          'Export Data',
          'Download your data as JSON',
          () => Alert.alert('Info', 'Export feature coming soon!')
        )}
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        
        {renderSettingItem(
          'information-circle-outline',
          'App Version',
          '1.0.0',
          () => {}
        )}
        
        {renderSettingItem(
          'document-text-outline',
          'Terms of Service',
          'Read our terms and conditions',
          () => Alert.alert('Info', 'Terms of service coming soon!')
        )}
        
        {renderSettingItem(
          'shield-checkmark-outline',
          'Privacy Policy',
          'How we handle your data',
          () => Alert.alert('Info', 'Privacy policy coming soon!')
        )}
        
        {renderSettingItem(
          'mail-outline',
          'Contact Support',
          'Get help and report issues',
          () => Alert.alert('Info', 'Contact support coming soon!')
        )}
      </View>

      {/* Premium Features */}
      {!isPaid && (
        <View style={styles.section}>
          <View style={styles.premiumBanner}>
            <View style={styles.premiumContent}>
              <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
              <Text style={styles.premiumFeatures}>
                • Track up to 100 teams{'\n'}
                • Track up to 50 leagues{'\n'}
                • Priority support{'\n'}
                • Ad-free experience
              </Text>
            </View>
            <TouchableOpacity style={styles.premiumButton}>
              <Text style={styles.premiumButtonText}>Upgrade Now</Text>
            </TouchableOpacity>
          </View>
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
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  subscriptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  subscriptionInfo: {
    flex: 1,
  },
  subscriptionType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subscriptionDescription: {
    fontSize: 14,
    color: '#666',
  },
  subscriptionToggle: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  premiumToggle: {
    backgroundColor: '#ef4444',
  },
  freeToggle: {
    backgroundColor: '#3b82f6',
  },
  toggleText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  statLimit: {
    fontSize: 12,
    color: '#999',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 15,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  premiumBanner: {
    backgroundColor: '#3b82f6',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
  },
  premiumContent: {
    marginBottom: 15,
  },
  premiumTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  premiumFeatures: {
    fontSize: 14,
    color: '#dbeafe',
    lineHeight: 20,
  },
  premiumButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  premiumButtonText: {
    color: '#3b82f6',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SettingsScreen; 