import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import MapView, { Marker, Polyline } from '../../components/MapView';

import { Colors, Typography, Spacing, Radius, Shadows } from '../../theme';
import Button from '../../components/Button/Button';
import MapMarker from '../../components/MapMarker';

const { width } = Dimensions.get('window');

// Colombo Wellawatte to Nugegoda coordinate path
const DRIVER_ROUTE = [
  { latitude: 6.8781, longitude: 79.8601, heading: 90 }, // Start (Wellawatte)
  { latitude: 6.8790, longitude: 79.8680, heading: 110 },
  { latitude: 6.8760, longitude: 79.8750, heading: 110 },
  { latitude: 6.8740, longitude: 79.8820, heading: 60 },
  { latitude: 6.8728, longitude: 79.8894, heading: 30 }  // Pickup (Nugegoda)
];

const PICKUP_INDEX = 4;

const INITIAL_REGION = {
  latitude: 6.875,
  longitude: 79.875,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

export default function NavigationToPickupScreen({ route }) {
  const navigation = useNavigation();
  const mapRef = useRef(null);
  const [currentPathIndex, setCurrentPathIndex] = useState(0);
  const [driverCoords, setDriverCoords] = useState(DRIVER_ROUTE[0]);

  const rideData = route.params?.rideData || {
    passengerName: 'Prabhath',
    pickup: 'High Level Road, Nugegoda',
    destination: 'Galle Face Green, Colombo',
    fare: 'Rs. 650',
    distance: '4.2 km',
    vehicleType: 'Car'
  };

  useEffect(() => {
    let timer;
    let startTime = Date.now();
    const duration = 2000;

    if (currentPathIndex < PICKUP_INDEX) {
      timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const t = Math.min(elapsed / duration, 1);

        const start = DRIVER_ROUTE[currentPathIndex];
        const end = DRIVER_ROUTE[currentPathIndex + 1];

        if (start && end) {
          const lat = start.latitude + (end.latitude - start.latitude) * t;
          const lng = start.longitude + (end.longitude - start.longitude) * t;
          const heading = start.heading + (end.heading - start.heading) * t;

          setDriverCoords({ latitude: lat, longitude: lng, heading });
        }

        if (t >= 1) {
          clearInterval(timer);
          setCurrentPathIndex((prev) => prev + 1);
        }
      }, 50);
    }
    return () => clearInterval(timer);
  }, [currentPathIndex]);

  // Camera follow effect centering on driver coordinate changes
  useEffect(() => {
    if (mapRef.current && driverCoords) {
      mapRef.current.animateToRegion({
        latitude: driverCoords.latitude,
        longitude: driverCoords.longitude,
        latitudeDelta: INITIAL_REGION.latitudeDelta,
        longitudeDelta: INITIAL_REGION.longitudeDelta,
      }, 1000);
    }
  }, [currentPathIndex]);

  // Compute live metrics
  const stepsLeft = PICKUP_INDEX - currentPathIndex;
  const eta = stepsLeft > 0 ? `${stepsLeft} mins` : 'Arriving now';
  const distance = stepsLeft > 0 ? `${(stepsLeft * 0.4).toFixed(1)} km` : '100 m';

  return (
    <View style={styles.container}>
      {/* Map Layout */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          initialRegion={INITIAL_REGION}
        >
          <Polyline
            coordinates={DRIVER_ROUTE}
            fillColor="none"
            strokeColor="rgba(71, 85, 105, 0.3)"
            strokeWidth={4}
          />
          <Polyline
            coordinates={DRIVER_ROUTE.slice(currentPathIndex)}
            fillColor="none"
            strokeColor={Colors.primary}
            strokeWidth={4}
            lineDashPattern={[6, 4]}
          />
          <Marker coordinate={DRIVER_ROUTE[PICKUP_INDEX]} anchor={{ x: 0.5, y: 0.5 }}>
            <MapMarker type="pickup" />
          </Marker>
          <Marker 
            coordinate={driverCoords} 
            anchor={{ x: 0.5, y: 0.5 }}
            rotation={driverCoords.heading}
            flat={true}
          >
            <MapMarker type="driver" heading={driverCoords.heading} />
          </Marker>
        </MapView>
      </View>

      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={Colors.black} />
      </Pressable>

      {/* Floating Bottom Sheet */}
      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />
        
        <View style={styles.statusRow}>
          <Text style={styles.statusText}>En route to Pickup</Text>
          <View style={styles.etaBadge}>
            <Text style={styles.etaText}>{eta}</Text>
          </View>
        </View>

        <View style={styles.passengerCard}>
          <View style={styles.passengerAvatar}>
            <Ionicons name="person" size={24} color={Colors.primary} />
          </View>
          <View style={styles.passengerInfo}>
            <Text style={styles.passengerName}>{rideData.passengerName}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color={Colors.warning} />
              <Text style={styles.ratingText}>4.9</Text>
            </View>
          </View>
          <View style={styles.actionButtons}>
            <Pressable style={[styles.iconButton, { backgroundColor: Colors.primary + '1A' }]}>
              <Ionicons name="chatbubble" size={20} color={Colors.primary} />
            </Pressable>
            <Pressable style={[styles.iconButton, { backgroundColor: Colors.success + '1A' }]}>
              <Ionicons name="call" size={20} color={Colors.success} />
            </Pressable>
          </View>
        </View>

        <View style={styles.locationInfo}>
          <View style={styles.locationDot} />
          <View style={styles.locationTextContainer}>
            <Text style={styles.locationLabel}>Pickup Location ({distance})</Text>
            <Text style={styles.locationAddress}>{rideData.pickup}</Text>
          </View>
        </View>

        <Button 
          title="Arrived at Pickup" 
          variant="primary" 
          onPress={() => navigation.navigate('Arrived', { rideData })} 
          style={styles.actionButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  mapContainer: {
    ...StyleSheet.absoluteFillObject,
    bottom: '40%', // Stop map right where the bottom sheet starts
  },
  backButton: {
    position: 'absolute',
    top: Spacing.xxl,
    left: Spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: '40%',
    backgroundColor: Colors.white,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.lg,
    paddingTop: Spacing.md,
    ...Shadows.lg,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.grayLight,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.lg,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  statusText: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
  },
  etaBadge: {
    backgroundColor: Colors.primary + '1A',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  etaText: {
    ...Typography.bodyMedium,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  passengerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    marginBottom: Spacing.lg,
  },
  passengerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
    ...Shadows.sm,
  },
  passengerInfo: {
    flex: 1,
  },
  passengerName: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginLeft: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.xs,
  },
  locationDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.info,
    marginRight: Spacing.md,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginBottom: 4,
  },
  locationAddress: {
    ...Typography.bodyLarge,
    color: Colors.black,
    fontWeight: '600',
  },
  actionButton: {
    width: '100%',
    marginTop: 'auto',
    marginBottom: Spacing.xxl, // Safe area
  }
});
