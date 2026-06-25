import React, { useState } from 'react';
import { View, Text, Switch, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Screen from '../../components/Screen/Screen';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button/Button';
import { driverProfile } from '../../data/driverData';
import { styles } from './DriverDashboardScreen.styles';
import { Colors } from '../../theme';

export default function DriverDashboardScreen() {
  const [isOnline, setIsOnline] = useState(driverProfile.isOnline);
  const navigation = useNavigation();

  const toggleSwitch = () => setIsOnline(previousState => !previousState);

  return (
    <Screen style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Profile Hero Card */}
        <Pressable onPress={() => navigation.navigate('DriverProfileScreen')}>
          <View style={styles.heroCard}>
            <View style={styles.heroContent}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatarOuter}>
                  <Ionicons name="person" size={32} color={Colors.primary} />
                </View>
                <View style={[styles.onlineBadge, isOnline ? styles.badgeOnline : styles.badgeOffline]} />
              </View>
              <View style={styles.heroInfo}>
                <Text style={styles.driverName}>{driverProfile.name}</Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={16} color={Colors.warning} />
                  <Text style={styles.ratingText}>{driverProfile.rating} Rating</Text>
                </View>
              </View>
              <View style={styles.statusToggleContainer}>
                <Text style={[styles.statusText, isOnline ? styles.onlineText : styles.offlineText]}>
                  {isOnline ? 'ONLINE' : 'OFFLINE'}
                </Text>
                <Switch
                  trackColor={{ false: Colors.grayLight, true: Colors.success + '80' }}
                  thumbColor={isOnline ? Colors.success : Colors.gray}
                  ios_backgroundColor={Colors.grayLight}
                  onValueChange={toggleSwitch}
                  value={isOnline}
                />
              </View>
            </View>
          </View>
        </Pressable>

        {/* Earnings Summary Card */}
        <Pressable onPress={() => navigation.navigate('Earnings')}>
          <View style={styles.earningsCard}>
            <View style={styles.earningsHeader}>
              <Text style={styles.earningsLabel}>Today&apos;s Earnings</Text>
              <Ionicons name="chevron-forward" size={24} color={Colors.white} />
            </View>
            <Text style={styles.earningsValue}>Rs. {driverProfile.stats.todayEarnings.toLocaleString()}</Text>
          </View>
        </Pressable>

        {/* Statistics Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statBoxValue}>{driverProfile.stats.tripsCompleted}</Text>
            <Text style={styles.statBoxLabel}>Trips</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statBoxValue}>{driverProfile.rating}</Text>
            <Text style={styles.statBoxLabel}>Rating</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statBoxValue}>98%</Text>
            <Text style={styles.statBoxLabel}>Acceptance</Text>
          </View>
        </View>

        {/* Developer Tool */}
        {isOnline && (
          <View style={styles.devButtonContainer}>
            <Button
              title="Simulate Ride Request"
              onPress={() => navigation.navigate('RideRequest', {
                rideData: {
                  passengerName: 'Prabhath',
                  pickup: 'High Level Road, Nugegoda',
                  destination: 'Galle Face Green, Colombo',
                  fare: 'Rs. 650',
                  distance: '4.2 km',
                  vehicleType: 'Car'
                }
              })}
              variant="outline"
              style={{ borderColor: Colors.primary }}
              textStyle={{ color: Colors.primary }}
            />
          </View>
        )}

        {/* Recent Trips */}
        {isOnline ? (
          <>
            <Text style={styles.sectionTitle}>Recent Trips</Text>
            {driverProfile.recentTrips.map(trip => (
              <View key={trip.id} style={styles.tripCard}>
                <View style={styles.tripHeader}>
                  <Text style={styles.tripDate}>{trip.date}</Text>
                  <StatusBadge status={trip.status} label={trip.status.toUpperCase()} />
                </View>
                
                <View style={styles.tripLocations}>
                  <View style={styles.locationNode}>
                    <Ionicons name="navigate-circle" size={20} color={Colors.info} />
                    <Text style={styles.locationText}>{trip.pickup}</Text>
                  </View>
                  <View style={styles.locationDivider} />
                  <View style={styles.locationNode}>
                    <Ionicons name="location" size={20} color={Colors.success} />
                    <Text style={styles.locationText}>{trip.dropoff}</Text>
                  </View>
                </View>

                <View style={styles.tripFooter}>
                  <Text style={styles.tripFooterLabel}>Fare Earned</Text>
                  <Text style={styles.tripFare}>Rs. {trip.fare}</Text>
                </View>
              </View>
            ))}
          </>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="moon" size={48} color={Colors.gray} />
            </View>
            <Text style={styles.emptyTitle}>You&apos;re Offline</Text>
            <Text style={styles.emptyText}>Go online to start receiving ride requests and view your activity.</Text>
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}
