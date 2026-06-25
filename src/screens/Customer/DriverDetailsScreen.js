import React from 'react';
import { View, Text, ScrollView, Share, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInUp, ZoomIn } from 'react-native-reanimated';

import Screen from '../../components/Screen/Screen';
import Header from '../../components/Header/Header';
import Button from '../../components/Button/Button';
import DriverInfoCard from '../../components/DriverInfoCard';
import ActionButton from '../../components/ActionButton';
import { DRIVER } from '../../data/driver';
import { Colors } from '../../theme';
import { styles } from './DriverDetailsScreen.styles';

export default function DriverDetailsScreen({ route, navigation }) {
  const destination = route.params?.destination || 'Colombo 03';
  const pickup = route.params?.pickup || 'Current Location';
  const selectedVehicle = route.params?.selectedVehicle || {
    name: 'Car',
    price: 'Rs. 700',
    icon: 'car',
  };
  const totalFare = route.params?.totalFare || 700;

  // Derive driver vehicle metadata from the selected vehicle
  const getDynamicDriver = (vehicle) => {
    const baseDriver = { ...DRIVER };
    switch (vehicle.name) {
      case 'Bike':
        baseDriver.vehicle = 'Honda Super Cub';
        baseDriver.vehicleType = 'Bike';
        baseDriver.plate = 'WP BCD-1234';
        baseDriver.vehicleColor = 'Black';
        break;
      case 'Tuk':
        baseDriver.vehicle = 'Bajaj RE';
        baseDriver.vehicleType = 'Tuk';
        baseDriver.plate = 'WP QB-5678';
        baseDriver.vehicleColor = 'Green';
        break;
      case 'Van':
        baseDriver.vehicle = 'Toyota KDH';
        baseDriver.vehicleType = 'Van';
        baseDriver.plate = 'WP ND-9876';
        baseDriver.vehicleColor = 'Silver';
        break;
      case 'Luxury':
        baseDriver.vehicle = 'Mercedes-Benz C200';
        baseDriver.vehicleType = 'Luxury';
        baseDriver.plate = 'WP CAS-1122';
        baseDriver.vehicleColor = 'Black';
        break;
      default:
        // Default Car
        baseDriver.vehicle = 'Toyota Prius';
        baseDriver.vehicleType = 'Car';
        baseDriver.plate = 'CAB-4587';
        baseDriver.vehicleColor = 'White';
        break;
    }
    return baseDriver;
  };

  const dynamicDriver = getDynamicDriver(selectedVehicle);

  const handleTrackDriver = () => {
    navigation.navigate('LiveTracking', {
      destination: destination,
      pickup: pickup,
      selectedVehicle: selectedVehicle,
      totalFare: totalFare,
      driver: dynamicDriver,
      distance: route.params?.distance || '8.4 km',
      pickupCoords: route.params?.pickupCoords,
      destinationCoords: route.params?.destinationCoords,
    });
  };

  const handleShareTrip = async () => {
    try {
      const result = await Share.share({
        message: `Track my AutoSphere ride! Driver ${dynamicDriver.name} is arriving in ${dynamicDriver.arrival} in a ${dynamicDriver.vehicleColor} ${dynamicDriver.vehicle} (${dynamicDriver.plate}).`,
        title: 'Track my ride',
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      Alert.alert('Error sharing trip', error.message);
    }
  };

  return (
    <Screen style={styles.screen}>
      <Header title="Driver Details" showBack={true} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Success Banner */}
        <Animated.View entering={ZoomIn.duration(400).springify()} style={styles.successBanner}>
          <View style={styles.successTitleRow}>
            <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
            <Text style={styles.successTitle}>Driver Accepted!</Text>
          </View>
          <Text style={styles.successSubtitle}>Your ride has been confirmed.</Text>
        </Animated.View>

        {/* Driver Profile Card */}
        <Animated.View entering={ZoomIn.duration(500).delay(200).springify()}>
          <DriverInfoCard driver={dynamicDriver} />
        </Animated.View>

        {/* ETA Section */}
        <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.etaSection}>
          <View style={[styles.etaCard, styles.etaCardLeft]}>
            <Ionicons name="time" size={28} color={Colors.primary} />
            <Text style={styles.etaValue}>{dynamicDriver.arrival}</Text>
            <Text style={styles.etaLabel}>Arrival</Text>
          </View>
          <View style={[styles.etaCard, styles.etaCardRight]}>
            <Ionicons name="navigate" size={28} color={Colors.primary} />
            <Text style={styles.etaValue}>{dynamicDriver.distance}</Text>
            <Text style={styles.etaLabel}>Distance Away</Text>
          </View>
        </Animated.View>

        {/* Driver Statistics */}
        <Animated.View entering={FadeInUp.duration(400).delay(500)} style={styles.statsCard}>
          <View style={styles.statBlock}>
            <View style={styles.statValueRow}>
              <Text style={styles.statValueText}>⭐ {dynamicDriver.rating}</Text>
            </View>
            <Text style={styles.statLabelText}>Rating</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBlock}>
            <View style={styles.statValueRow}>
              <Text style={styles.statValueText}>🚗 {dynamicDriver.completedTrips}</Text>
            </View>
            <Text style={styles.statLabelText}>Trips</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBlock}>
            <View style={styles.statValueRow}>
              <Text style={styles.statValueText}>✔ {dynamicDriver.acceptanceRate}</Text>
            </View>
            <Text style={styles.statLabelText}>Acceptance</Text>
          </View>
        </Animated.View>

        {/* Quick Actions */}
        <View style={styles.actionsRow}>
          <Animated.View entering={FadeIn.duration(300).delay(600)}>
            <ActionButton 
              icon="call" 
              label="Call" 
              color={Colors.success} 
              onPress={() => {}} 
            />
          </Animated.View>
          <Animated.View entering={FadeIn.duration(300).delay(700)}>
            <ActionButton 
              icon="chatbubble" 
              label="Message" 
              color={Colors.info} 
              onPress={() => {}} 
            />
          </Animated.View>
          <Animated.View entering={FadeIn.duration(300).delay(800)}>
            <ActionButton 
              icon="share-social" 
              label="Share Trip" 
              color={Colors.primary} 
              onPress={handleShareTrip} 
            />
          </Animated.View>
        </View>

        {/* Vehicle Information */}
        <Animated.View entering={FadeInUp.duration(400).delay(900)} style={styles.vehicleInfoCard}>
          <View style={styles.vehicleInfoRow}>
            <Text style={styles.vehicleInfoLabel}>Vehicle</Text>
            <Text style={styles.vehicleInfoValue}>{dynamicDriver.vehicle}</Text>
          </View>
          <View style={styles.vehicleInfoRow}>
            <Text style={styles.vehicleInfoLabel}>Colour</Text>
            <Text style={styles.vehicleInfoValue}>{dynamicDriver.vehicleColor}</Text>
          </View>
          <View style={[styles.vehicleInfoRow, styles.vehicleInfoRowLast]}>
            <Text style={styles.vehicleInfoLabel}>Plate</Text>
            <Text style={styles.vehicleInfoValue}>{dynamicDriver.plate}</Text>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Track Driver Button */}
      <Animated.View entering={FadeInUp.duration(500).delay(1000)} style={styles.footer}>
        <Button
          title="Track Driver"
          onPress={handleTrackDriver}
          style={styles.trackButton}
          rightIcon={<Ionicons name="arrow-forward" size={20} color={Colors.white} />}
        />
      </Animated.View>
    </Screen>
  );
}
