import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import MapView, { Marker, Polyline } from '../../components/MapView';

import { Colors, Typography, Spacing, Radius, Shadows } from '../../theme';
import Button from '../../components/Button/Button';
import MapMarker from '../../components/MapMarker';

const { width } = Dimensions.get('window');

// Colombo Nugegoda to Galle Face Green coordinate path
const DRIVER_ROUTE = [
  { latitude: 6.8728, longitude: 79.8894, heading: 90 }, // Start (Nugegoda)
  { latitude: 6.8950, longitude: 79.8700, heading: 110 },
  { latitude: 6.9100, longitude: 79.8600, heading: 110 },
  { latitude: 6.9200, longitude: 79.8500, heading: 60 },
  { latitude: 6.9271, longitude: 79.8402, heading: 30 }  // Destination (Galle Face Green)
];

const DESTINATION_INDEX = 4;

const INITIAL_REGION = {
  latitude: 6.900,
  longitude: 79.865,
  latitudeDelta: 0.07,
  longitudeDelta: 0.07,
};

export default function NavigationToDestinationScreen({ route }) {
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

    if (currentPathIndex < DESTINATION_INDEX) {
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
  const stepsLeft = DESTINATION_INDEX - currentPathIndex;
  const eta = stepsLeft > 0 ? `${stepsLeft * 3} mins` : 'Arrived';
  const distance = stepsLeft > 0 ? `${(stepsLeft * 1.5).toFixed(1)} km` : '0 km';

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
          <Marker coordinate={DRIVER_ROUTE[DESTINATION_INDEX]} anchor={{ x: 0.5, y: 0.5 }}>
            <MapMarker type="destination" />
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

        {/* Floating status badge */}
        <View style={styles.statusBadgeTop}>
          <View style={styles.pulseDot} />
          <Text style={styles.statusBadgeText}>IN PROGRESS</Text>
        </View>
      </View>

      {/* Floating Bottom Sheet */}
      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />
        
        <View style={styles.passengerRow}>
          <Text style={styles.passengerStatus}>Passenger On Board</Text>
          <View style={styles.passengerCard}>
             <Ionicons name="person-circle" size={28} color={Colors.primary} />
             <Text style={styles.passengerName}>{rideData.passengerName}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Distance Remaining</Text>
            <Text style={styles.statValue}>{distance}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>ETA</Text>
            <Text style={styles.statValue}>{eta}</Text>
          </View>
        </View>

        <View style={styles.locationInfo}>
          <View style={styles.locationSquare} />
          <View style={styles.locationTextContainer}>
            <Text style={styles.locationLabel}>Destination</Text>
            <Text style={styles.locationAddress}>{rideData.destination}</Text>
          </View>
        </View>

        <Button 
          title="Complete Trip" 
          variant="primary" 
          onPress={() => navigation.navigate('TripCompleted', { rideData })} 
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
  statusBadgeTop: {
    position: 'absolute',
    top: Spacing.xxl,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.success + '40',
    ...Shadows.md,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.success,
    marginRight: Spacing.sm,
  },
  statusBadgeText: {
    ...Typography.bodyLarge,
    fontWeight: 'bold',
    color: Colors.success,
    letterSpacing: 0.5,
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
    marginBottom: Spacing.md,
  },
  passengerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.background,
  },
  passengerStatus: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
  },
  passengerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  passengerName: {
    ...Typography.bodyMedium,
    fontWeight: '700',
    color: Colors.black,
    marginLeft: Spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.grayLight,
  },
  statLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginBottom: 4,
  },
  statValue: {
    ...Typography.h1,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.xs,
  },
  locationSquare: {
    width: 14,
    height: 14,
    backgroundColor: Colors.success,
    marginRight: Spacing.md,
    borderRadius: 2,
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
