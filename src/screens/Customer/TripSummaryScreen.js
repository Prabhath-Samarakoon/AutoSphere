import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, ZoomIn } from 'react-native-reanimated';

import Screen from '../../components/Screen/Screen';
import Header from '../../components/Header/Header';
import Card from '../../components/Card/Card';
import PriceRow from '../../components/PriceRow/PriceRow';
import { DRIVER } from '../../data/driver';
import { Colors } from '../../theme';
import { styles } from './TripSummaryScreen.styles';

export default function TripSummaryScreen({ route, navigation }) {
  const destination = route.params?.destination || 'Galle Face Green';
  const pickup = route.params?.pickup || 'Current Location';
  const selectedVehicle = route.params?.selectedVehicle || {
    name: 'Car',
    price: 'Rs. 700',
    icon: 'car',
  };
  const totalFare = route.params?.totalFare || 700;
  const driver = route.params?.driver || DRIVER;
  const distance = route.params?.distance || '5.0 km';

  const discountVal = route.params?.discount || 0;
  const baseFare = Math.round(totalFare * 0.4);
  const distanceCost = Math.round(totalFare * 0.5);
  const serviceFee = totalFare - baseFare - distanceCost;

  const handleRateDriver = () => {
    navigation.navigate('Rating', {
      destination: destination,
      pickup: pickup,
      selectedVehicle: selectedVehicle,
      totalFare: totalFare,
      driver: driver,
    });
  };

  return (
    <Screen style={styles.container}>
      <Header title="Trip Summary" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Hero Section */}
        <Animated.View entering={FadeInUp.duration(400).delay(100)} style={styles.heroSection}>
          <Animated.View entering={ZoomIn.duration(400).delay(200)} style={styles.heroIconContainer}>
            <Ionicons name="checkmark" size={56} color={Colors.success} />
          </Animated.View>
          <Text style={styles.heroTitle}>Trip Completed</Text>
          <Text style={styles.heroSubtitle}>Thank you for riding with AutoSphere</Text>
        </Animated.View>

        {/* Driver Details Card */}
        <Animated.View entering={FadeInUp.duration(400).delay(200)}>
          <Card style={styles.driverCard}>
            <View style={styles.driverContent}>
              <Image source={{ uri: driver.photo || 'https://via.placeholder.com/150' }} style={styles.driverAvatar} />
              
              <View style={styles.ratingBadge}>
                <Ionicons name="star" size={14} color="#D97706" />
                <Text style={styles.ratingText}>{driver.rating}</Text>
              </View>

              <View style={styles.driverInfo}>
                <View style={styles.driverNameRow}>
                  <Text style={styles.driverName}>{driver.name}</Text>
                </View>
                <View style={styles.vehicleRow}>
                  <Ionicons name="car" size={16} color={Colors.gray} />
                  <Text style={styles.vehicleText}>{driver.vehicleColor} • {driver.vehicle}</Text>
                </View>
                <View style={styles.plateContainer}>
                  <Text style={styles.plateText}>{driver.plate}</Text>
                </View>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Trip Details Card */}
        <Animated.View entering={FadeInUp.duration(400).delay(300)}>
          <Card style={styles.tripCard}>
            <Text style={styles.cardTitle}>Trip Details</Text>
            
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <View style={styles.statIconContainer}>
                  <Ionicons name="navigate" size={18} color={Colors.primary} />
                </View>
                <Text style={styles.statValue}>{distance}</Text>
                <Text style={styles.statLabel}>Distance</Text>
              </View>
              <View style={styles.statBox}>
                <View style={styles.statIconContainer}>
                  <Ionicons name="time" size={18} color={Colors.info} />
                </View>
                <Text style={styles.statValue}>12 mins</Text>
                <Text style={styles.statLabel}>Duration</Text>
              </View>
            </View>

            <View style={styles.locationContainer}>
              <View style={styles.locationRow}>
                <View style={styles.locationIconContainer}>
                  <View style={[styles.locationDot, styles.pickupDot]} />
                  <View style={styles.locationLine} />
                </View>
                <View style={styles.locationTextContainer}>
                  <Text style={styles.locationLabel}>Pickup</Text>
                  <Text style={styles.locationValue}>{pickup}</Text>
                </View>
              </View>

              <View style={styles.locationRow}>
                <View style={styles.locationIconContainer}>
                  <View style={[styles.locationDot, styles.destinationDot]} />
                </View>
                <View style={styles.locationTextContainer}>
                  <Text style={styles.locationLabel}>Destination</Text>
                  <Text style={styles.locationValue}>{destination}</Text>
                </View>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Payment Summary Card */}
        <Animated.View entering={FadeInUp.duration(400).delay(400)}>
          <Card style={styles.paymentCard}>
            <View style={styles.paymentBadgeContainer}>
              <Ionicons name="card" size={16} color={Colors.success} />
              <Text style={styles.paymentBadgeText}>Paid Successfully</Text>
            </View>
            
            {baseFare > 0 && <PriceRow label="Base Fare" value={`Rs. ${baseFare}`} />}
            {distanceCost > 0 && <PriceRow label="Distance Charge" value={`Rs. ${distanceCost}`} />}
            {serviceFee > 0 && <PriceRow label="Service Fee" value={`Rs. ${serviceFee}`} />}
            {discountVal > 0 && <PriceRow label="Discount" value={`-Rs. ${discountVal}`} />}
            
            {(baseFare > 0 || distanceCost > 0 || serviceFee > 0 || discountVal > 0) && (
              <View style={styles.divider} />
            )}
            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{`Rs.${totalFare}`}</Text>
            </View>
          </Card>
        </Animated.View>

      </ScrollView>

      {/* Rate Driver Button */}
      <Animated.View entering={FadeInUp.duration(400).delay(500)} style={styles.bottomContainer}>
        <TouchableOpacity style={styles.rateButton} activeOpacity={0.8} onPress={handleRateDriver}>
          <Ionicons name="star" size={20} color={Colors.white} />
          <Text style={styles.rateButtonText}>Rate Driver</Text>
        </TouchableOpacity>
      </Animated.View>

    </Screen>
  );
}
