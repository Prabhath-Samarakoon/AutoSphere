import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, Polyline } from '../../components/MapView';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { styles } from './LiveTrackingScreen.styles';
import { Colors } from '../../theme';
import MapMarker from '../../components/MapMarker';
import DriverBottomSheet from '../../components/DriverBottomSheet';
import { DRIVER } from '../../data/driver';

// Real GPS route path coordinates in Colombo, Sri Lanka
const DRIVER_ROUTE = [
  { latitude: 6.8781, longitude: 79.8601, heading: 40 }, // 0: Wellawatte (Start)
  { latitude: 6.8850, longitude: 79.8610, heading: 40 }, // 1
  { latitude: 6.8950, longitude: 79.8625, heading: 50 }, // 2
  { latitude: 6.9050, longitude: 79.8610, heading: 90 }, // 3
  { latitude: 6.9152, longitude: 79.8577, heading: 90 }, // 4: Colombo City Center (Pickup)
  { latitude: 6.9200, longitude: 79.8510, heading: 110 }, // 5
  { latitude: 6.9230, longitude: 79.8460, heading: 110 }, // 6
  { latitude: 6.9250, longitude: 79.8420, heading: 60 }, // 7
  { latitude: 6.9271, longitude: 79.8402, heading: 30 }  // 8: Galle Face Green (Destination)
];

const PICKUP_INDEX = 4;
const DESTINATION_INDEX = 8;

const INITIAL_REGION = {
  latitude: 6.9026,
  longitude: 79.8502,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

export default function LiveTrackingScreen({ route, navigation }) {
  const destination = route.params?.destination || 'Galle Face Green';
  const pickup = route.params?.pickup || 'Current Location';
  const selectedVehicle = route.params?.selectedVehicle || {
    name: 'Car',
    price: 'Rs. 700',
    icon: 'car',
  };
  const totalFare = route.params?.totalFare || 700;
  const driver = route.params?.driver || DRIVER;
  const distanceParam = route.params?.distance || '8.4 km';

  const mapRef = useRef(null);
  const [currentPathIndex, setCurrentPathIndex] = useState(0);
  const [driverCoords, setDriverCoords] = useState(DRIVER_ROUTE[0]);
  const [rideStatus, setRideStatus] = useState('DRIVER_ARRIVING');
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  // Shared value for modal animation
  const modalScale = useSharedValue(0.5);
  const cancelModalScale = useSharedValue(0.5);

  // Main driving path indexing loop with LERP smooth animation
  useEffect(() => {
    let timer;
    let startTime = Date.now();
    const duration = 2000; // time to travel between waypoints

    if (rideStatus === 'DRIVER_ARRIVING' || rideStatus === 'IN_TRIP') {
      const startIndex = currentPathIndex;
      const targetIndex = rideStatus === 'DRIVER_ARRIVING' ? PICKUP_INDEX : DESTINATION_INDEX;

      if (startIndex < targetIndex) {
        timer = setInterval(() => {
          const elapsed = Date.now() - startTime;
          const t = Math.min(elapsed / duration, 1);

          const start = DRIVER_ROUTE[startIndex];
          const end = DRIVER_ROUTE[startIndex + 1];

          if (start && end) {
            const lat = start.latitude + (end.latitude - start.latitude) * t;
            const lng = start.longitude + (end.longitude - start.longitude) * t;
            const heading = start.heading + (end.heading - start.heading) * t;

            setDriverCoords({ latitude: lat, longitude: lng, heading });
          }

          if (t >= 1) {
            clearInterval(timer);
            setCurrentPathIndex(startIndex + 1);
            if (startIndex + 1 === PICKUP_INDEX && rideStatus === 'DRIVER_ARRIVING') {
              setRideStatus('ARRIVED');
            } else if (startIndex + 1 === DESTINATION_INDEX && rideStatus === 'IN_TRIP') {
              setRideStatus('COMPLETED');
            }
          }
        }, 50); // 50ms interval for smooth movement
      }
    }

    return () => clearInterval(timer);
  }, [currentPathIndex, rideStatus]);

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

  // Handle stage transition timers
  useEffect(() => {
    if (rideStatus === 'ARRIVED') {
      const delay = setTimeout(() => {
        setRideStatus('IN_TRIP');
        setCurrentPathIndex(PICKUP_INDEX);
      }, 3500); // Halt for 3.5s at pickup so rider can "board" the vehicle
      return () => clearTimeout(delay);
    } else if (rideStatus === 'COMPLETED') {
      const delay = setTimeout(() => {
        setShowCompletionModal(true);
        modalScale.value = withSpring(1, { damping: 15 });
      }, 1500);
      return () => clearTimeout(delay);
    }
  }, [rideStatus, modalScale]);

  // Compute live metrics dynamically during render
  let eta = '4 mins';
  let distance = distanceParam;

  if (rideStatus === 'DRIVER_ARRIVING') {
    const stepsLeft = PICKUP_INDEX - currentPathIndex;
    if (stepsLeft > 0) {
      eta = `${stepsLeft} mins`;
      distance = `${(stepsLeft * 0.4).toFixed(1)} km`;
    } else {
      eta = 'Arriving now';
      distance = '100 m';
    }
  } else if (rideStatus === 'IN_TRIP') {
    const stepsLeft = DESTINATION_INDEX - currentPathIndex;
    if (stepsLeft > 0) {
      eta = `${stepsLeft * 3} mins`;
      distance = `${(stepsLeft * 1.5).toFixed(1)} km`;
    } else {
      eta = 'Arrived';
      distance = '0 km';
    }
  } else if (rideStatus === 'COMPLETED') {
    eta = 'Arrived';
    distance = '0 km';
  }

  const handleCancelRide = () => {
    setShowCancelModal(true);
    cancelModalScale.value = withSpring(1, { damping: 15 });
  };

  const animatedModalStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: modalScale.value }],
    };
  });

  const animatedCancelModalStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: cancelModalScale.value }],
    };
  });

  return (
    <View style={styles.container}>
      {/* Map Layout */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          initialRegion={INITIAL_REGION}
        >
          {/* Route Polyline (Full path background) */}
          <Polyline
            coordinates={DRIVER_ROUTE}
            fillColor="none"
            strokeColor="rgba(71, 85, 105, 0.3)"
            strokeWidth={4}
          />

          {/* Remaining route Polyline (Neon Orange) */}
          <Polyline
            coordinates={DRIVER_ROUTE.slice(currentPathIndex)}
            fillColor="none"
            strokeColor={Colors.primary}
            strokeWidth={4}
            lineDashPattern={[6, 4]}
          />

          {/* 1. Pickup Marker (Green) */}
          <Marker coordinate={DRIVER_ROUTE[PICKUP_INDEX]} anchor={{ x: 0.5, y: 0.5 }}>
            <MapMarker type="pickup" />
          </Marker>

          {/* 2. Destination Marker (Red) */}
          <Marker coordinate={DRIVER_ROUTE[DESTINATION_INDEX]} anchor={{ x: 0.5, y: 0.5 }}>
            <MapMarker type="destination" />
          </Marker>

          {/* Animated Driver Marker (Pulsing Orange) */}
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

      {/* Floating Header Card */}
      <View style={styles.floatingHeader}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('CustomerHome')}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.black} />
        </TouchableOpacity>

        <View style={styles.headerInfoCard}>
          <View>
            <Text style={styles.headerInfoTitle}>Heading To</Text>
            <Text style={styles.headerInfoValue}>{destination}</Text>
          </View>
          <Ionicons name="shield-checkmark" size={22} color={Colors.success} />
        </View>
      </View>

      {/* Floating Action Controls */}
      <View style={styles.floatingActionContainer}>
        <TouchableOpacity style={styles.floatBtn} activeOpacity={0.8}>
          <Ionicons name="navigate" size={20} color={Colors.black} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.floatBtn} activeOpacity={0.8}>
          <Ionicons name="shield" size={20} color={Colors.danger} />
        </TouchableOpacity>
      </View>

      {/* Draggable Reanimated Bottom Sheet */}
      <DriverBottomSheet
        status={rideStatus}
        eta={eta}
        distance={distance}
        onCancel={handleCancelRide}
        driver={driver}
      />

      {/* Completion Modal */}
      <Modal
        visible={showCompletionModal}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <Animated.View style={[styles.modalCard, animatedModalStyle]}>
            <View style={styles.modalIconContainer}>
              <Ionicons name="checkmark" size={32} color={Colors.white} />
            </View>
            <Text style={styles.modalTitle}>Trip Completed</Text>
            <Text style={styles.modalMessage}>
              You have arrived safely at your destination.
              {'\n\n'}Thank you for choosing AutoSphere.
            </Text>
            <TouchableOpacity 
              style={styles.modalButton}
              activeOpacity={0.8}
              onPress={() => {
                setShowCompletionModal(false);
                navigation.navigate('TripSummary', {
                  destination: destination,
                  pickup: pickup,
                  selectedVehicle: selectedVehicle,
                  totalFare: totalFare,
                  driver: driver,
                  distance: distanceParam,
                });
              }}
            >
              <Text style={styles.modalButtonText}>View Summary</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>

      {/* Cancel Modal */}
      <Modal
        visible={showCancelModal}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <Animated.View style={[styles.modalCard, animatedCancelModalStyle]}>
            <View style={[styles.modalIconContainer, { backgroundColor: Colors.danger }]}>
              <Ionicons name="close" size={32} color={Colors.white} />
            </View>
            <Text style={styles.modalTitle}>Cancel Ride?</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to cancel this ride? A cancellation fee may apply.
            </Text>
            <View style={styles.cancelModalButtonsRow}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.keepRideButton]}
                activeOpacity={0.8}
                onPress={() => setShowCancelModal(false)}
              >
                <Text style={styles.modalButtonText}>Keep Ride</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelRideButton]}
                activeOpacity={0.8}
                onPress={() => {
                  setRideStatus('CANCELLED');
                  setCurrentPathIndex(0);
                  setShowCancelModal(false);
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'CustomerHome' }],
                  });
                }}
              >
                <Text style={[styles.modalButtonText, styles.cancelRideButtonText]}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>

    </View>
  );
}
