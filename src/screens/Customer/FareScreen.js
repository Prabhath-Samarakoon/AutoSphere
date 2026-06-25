import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Screen from '../../components/Screen/Screen';
import Header from '../../components/Header/Header';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import PriceRow from '../../components/PriceRow';
import { Colors } from '../../theme';
import { styles } from './FareScreen.styles';

const AnimatedCard = ({ children, style }) => (
  <Pressable style={({ pressed }) => [pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 }]}>
    <Card style={style}>{children}</Card>
  </Pressable>
);

export default function FareScreen({ route, navigation }) {
  const destination = route.params?.destination || 'Colombo 03';
  const pickup = route.params?.pickup || 'Current Location';
  const selectedVehicle = route.params?.selectedVehicle || {
    name: 'Car',
    price: 'Rs. 700',
    eta: '5 min',
    capacity: '4 Seats',
    icon: 'car',
  };

  const distanceStr = route.params?.distance || '8.4 km';
  const distanceVal = parseFloat(distanceStr) || 8.4;

  const parsePrice = (priceStr) => {
    if (!priceStr) return 700;
    const num = parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
    return isNaN(num) ? 700 : num;
  };

  const basePriceValue = parsePrice(selectedVehicle.price);
  const totalFare = Math.max(Math.round(basePriceValue * (distanceVal / 8.4)), 100);
  const baseFare = Math.round(totalFare * 0.4);
  const distanceCost = Math.round(totalFare * 0.5);
  const serviceFee = totalFare - baseFare - distanceCost;

  const handleConfirm = () => {
    navigation.navigate('SearchingDriver', {
      destination: destination,
      pickup: pickup,
      selectedVehicle: selectedVehicle,
      totalFare: totalFare,
      distance: distanceStr,
      pickupCoords: route.params?.pickupCoords,
      destinationCoords: route.params?.destinationCoords,
    });
  };

  return (
    <Screen style={styles.screen}>
      <Header 
        title="Fare Preview" 
        subtitle="Review your trip before requesting a driver." 
        showBack={true} 
      />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Hero Summary Card */}
        <AnimatedCard style={styles.summaryCard}>
          <View style={styles.routeRow}>
            <Ionicons name="location" size={24} color={Colors.primary} />
            <View style={styles.routeTextContainer}>
              <Text style={styles.routeLabel}>Pickup</Text>
              <Text style={styles.routeValue}>{pickup}</Text>
            </View>
          </View>
          
          <View style={styles.routeDividerContainer}>
            <View style={styles.routeLine} />
          </View>
          
          <View style={styles.routeRow}>
            <Ionicons name="flag" size={24} color={Colors.secondary} />
            <View style={styles.routeTextContainer}>
              <Text style={styles.routeLabel}>Destination</Text>
              <Text style={styles.routeValue}>{destination}</Text>
            </View>
          </View>
        </AnimatedCard>

        {/* Vehicle Summary Card */}
        <AnimatedCard style={styles.vehicleCard}>
          <View style={styles.vehicleRow}>
            <View style={styles.vehicleLeft}>
              <View style={styles.vehicleIconContainer}>
                <Ionicons name={selectedVehicle.icon} size={28} color={Colors.primary} />
              </View>
              <View style={styles.vehicleDetails}>
                <Text style={styles.vehicleName}>{selectedVehicle.name}</Text>
                <Text style={styles.vehicleMeta}>{selectedVehicle.capacity} • {selectedVehicle.eta} away</Text>
              </View>
            </View>
            <View style={styles.etaBadge}>
              <Text style={styles.etaBadgeLabel}>ETA</Text>
              <Text style={styles.etaBadgeText}>{selectedVehicle.eta}</Text>
            </View>
          </View>
        </AnimatedCard>

        {/* Trip Statistics Card */}
        <AnimatedCard style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.statBlock}>
              <Text style={styles.statLabel}>Distance</Text>
              <Text style={styles.statValue}>{distanceStr}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBlock}>
              <Text style={styles.statLabel}>Estimated Time</Text>
              <Text style={styles.statValue}>18 mins</Text>
            </View>
          </View>
        </AnimatedCard>

        {/* Fare Breakdown Card */}
        <AnimatedCard style={styles.breakdownCard}>
          <Text style={styles.breakdownTitle}>Fare Breakdown</Text>
          <PriceRow label="Base Fare" value={`Rs.${baseFare}`} />
          <PriceRow label="Distance Cost" value={`Rs.${distanceCost}`} />
          <PriceRow label="Service Fee" value={`Rs.${serviceFee}`} />
          <View style={styles.divider} />
          <PriceRow label="TOTAL" value={`Rs.${totalFare}`} highlight={true} />
        </AnimatedCard>

        {/* Payment Method Card */}
        <AnimatedCard style={styles.paymentCard}>
          <View style={styles.paymentRow}>
            <View style={styles.paymentLeft}>
              <Ionicons name="card" size={24} color={Colors.secondary} />
              <Text style={styles.paymentText}>Cash</Text>
            </View>
            <View style={styles.defaultBadge}>
              <Text style={styles.defaultBadgeText}>DEFAULT</Text>
            </View>
          </View>
        </AnimatedCard>
      </ScrollView>

      {/* Fixed Footer with Button at the bottom */}
      <View style={styles.footer}>
        <Button
          title="Confirm Ride"
          onPress={handleConfirm}
          style={styles.confirmButton}
          rightIcon={<Ionicons name="arrow-forward" size={20} color={Colors.white} />}
        />
      </View>
    </Screen>
  );
}

