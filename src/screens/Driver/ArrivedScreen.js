import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Screen from '../../components/Screen/Screen';
import Button from '../../components/Button/Button';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../theme';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';

export default function ArrivedScreen({ route }) {
  const navigation = useNavigation();
  const [waitingTime, setWaitingTime] = useState(0);

  const rideData = route.params?.rideData || {
    passengerName: 'Prabhath',
    pickup: 'High Level Road, Nugegoda',
    destination: 'Galle Face Green, Colombo',
    fare: 'Rs. 650',
    distance: '4.2 km',
    vehicleType: 'Car'
  };

  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.5);

  useEffect(() => {
    pulseScale.value = withRepeat(
      withTiming(1.5, { duration: 1500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    pulseOpacity.value = withRepeat(
      withTiming(0, { duration: 1500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setWaitingTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const animatedPulseStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseScale.value }],
      opacity: pulseOpacity.value,
    };
  });

  return (
    <Screen style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header Hero Area */}
        <View style={styles.heroArea}>
          <View style={styles.iconContainer}>
            <Animated.View style={[styles.pulseCircle, animatedPulseStyle]} />
            <View style={styles.solidCircle}>
              <Ionicons name="checkmark" size={40} color={Colors.white} />
            </View>
          </View>
          <Text style={styles.title}>Arrived at Pickup</Text>
          <Text style={styles.subtitle}>Waiting for the passenger...</Text>
        </View>

        {/* Live Timer Card */}
        <View style={styles.timerCard}>
          <View style={styles.timerIconBox}>
            <Ionicons name="time" size={24} color={Colors.primary} />
          </View>
          <View style={styles.timerInfo}>
            <Text style={styles.timerLabel}>Elapsed Waiting Time</Text>
            <Text style={styles.timerValue}>{formatTime(waitingTime)}</Text>
          </View>
        </View>

        {/* Passenger Info Card */}
        <View style={styles.passengerCard}>
          <Text style={styles.sectionTitle}>Passenger</Text>
          <View style={styles.passengerRow}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={24} color={Colors.primary} />
            </View>
            <View style={styles.passengerInfoContainer}>
              <Text style={styles.passengerName}>{rideData.passengerName}</Text>
              <View style={styles.ratingBadge}>
                <Ionicons name="star" size={12} color={Colors.warning} />
                <Text style={styles.ratingText}>4.9</Text>
              </View>
            </View>
            <View style={styles.contactIcons}>
              <View style={[styles.iconCircle, { backgroundColor: Colors.info + '20' }]}>
                <Ionicons name="chatbubble" size={20} color={Colors.info} />
              </View>
              <View style={[styles.iconCircle, { backgroundColor: Colors.success + '20' }]}>
                <Ionicons name="call" size={20} color={Colors.success} />
              </View>
            </View>
          </View>
        </View>

        {/* Trip Information */}
        <View style={styles.tripCard}>
          <Text style={styles.sectionTitle}>Trip Details</Text>
          <View style={styles.locationRow}>
            <View style={styles.locationIcon}>
              <View style={styles.locationDot} />
            </View>
            <View style={styles.locationTextContainer}>
              <Text style={styles.locationLabel}>Current Location</Text>
              <Text style={styles.locationValue}>{rideData.pickup}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.locationRow}>
            <View style={styles.locationIcon}>
              <View style={styles.locationSquare} />
            </View>
            <View style={styles.locationTextContainer}>
              <Text style={styles.locationLabel}>Destination</Text>
              <Text style={styles.locationValue}>{rideData.destination}</Text>
            </View>
          </View>
        </View>

      </ScrollView>

      {/* Footer Action */}
      <View style={styles.footer}>
        <Button 
          title="Start Trip" 
          onPress={() => navigation.navigate('NavigationToDestination', { rideData })}
          style={styles.startButton}
          textStyle={{ color: Colors.white, fontSize: 18 }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.xl,
    paddingBottom: Spacing.xxl * 2,
  },
  heroArea: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
    marginTop: Spacing.xl,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    width: 100,
    height: 100,
  },
  pulseCircle: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.success,
  },
  solidCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  title: {
    ...Typography.h1,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 4,
  },
  subtitle: {
    ...Typography.bodyLarge,
    color: Colors.gray,
  },
  timerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
    ...Shadows.sm,
  },
  timerIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '1A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  timerInfo: {
    flex: 1,
  },
  timerLabel: {
    ...Typography.bodyMedium,
    color: Colors.gray,
    marginBottom: 4,
  },
  timerValue: {
    ...Typography.h1,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  passengerCard: {
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  sectionTitle: {
    ...Typography.bodyLarge,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  passengerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  passengerInfoContainer: {
    flex: 1,
  },
  passengerName: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    ...Typography.bodySmall,
    fontWeight: 'bold',
    color: Colors.gray,
    marginLeft: 4,
  },
  contactIcons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tripCard: {
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    ...Shadows.sm,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    width: 24,
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  locationDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.info,
  },
  locationSquare: {
    width: 12,
    height: 12,
    backgroundColor: Colors.success,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginBottom: 2,
  },
  locationValue: {
    ...Typography.bodyLarge,
    fontWeight: '500',
    color: Colors.black,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.grayLight,
    marginVertical: Spacing.md,
    marginLeft: 40, // align with text
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.grayLight,
  },
  startButton: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
    height: 56,
  }
});
