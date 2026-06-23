import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, Text, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import Svg, { Polyline } from 'react-native-svg';

import { styles } from './LiveTrackingScreen.styles';
import { Colors } from '../../theme';
import MapMarker from '../../components/MapMarker';
import DriverBottomSheet from '../../components/DriverBottomSheet';
import { DRIVER } from '../../data/driver';

const mapBackground = require('../../../assets/images/map_background.png');

// Path simulation coordinates in percentages of the container size (Colombo simulation)
const DRIVER_ROUTE = [
  { x: 18, y: 72, heading: 40 },    // Start location (Wellawatte area)
  { x: 26, y: 66, heading: 40 },    
  { x: 34, y: 56, heading: 50 },    
  { x: 44, y: 48, heading: 90 },    
  { x: 54, y: 44, heading: 90 },    // Point 4: Pickup Location (Colombo City Center)
  { x: 62, y: 38, heading: 110 },   
  { x: 72, y: 30, heading: 110 },   
  { x: 80, y: 22, heading: 60 },    
  { x: 86, y: 15, heading: 30 }     // Point 8: Destination (Galle Face Green)
];

const PICKUP_INDEX = 4;
const DESTINATION_INDEX = 8;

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

  const [mapSize, setMapSize] = useState({ width: 0, height: 0 });
  const [currentPathIndex, setCurrentPathIndex] = useState(0);
  const [rideStatus, setRideStatus] = useState('DRIVER_ARRIVING');
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  // Shared values for smooth driver position and heading animations
  const driverX = useSharedValue(DRIVER_ROUTE[0].x);
  const driverY = useSharedValue(DRIVER_ROUTE[0].y);
  const driverHeading = useSharedValue(DRIVER_ROUTE[0].heading);
  
  // Shared value for modal animation
  const modalScale = useSharedValue(0.5);
  const cancelModalScale = useSharedValue(0.5);

  const handleMapLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    setMapSize({ width, height });
  };

  // Synchronize driver positions using shared values
  useEffect(() => {
    driverX.value = withTiming(DRIVER_ROUTE[currentPathIndex].x, { duration: 1500 });
    driverY.value = withTiming(DRIVER_ROUTE[currentPathIndex].y, { duration: 1500 });
    driverHeading.value = withTiming(DRIVER_ROUTE[currentPathIndex].heading, { duration: 1500 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPathIndex]);

  // Main driving path indexing loop
  useEffect(() => {
    let timer;

    if (rideStatus === 'DRIVER_ARRIVING') {
      timer = setInterval(() => {
        setCurrentPathIndex((prev) => {
          const next = prev + 1;
          if (next >= PICKUP_INDEX) {
            setRideStatus('ARRIVED');
            clearInterval(timer);
            return PICKUP_INDEX;
          }
          return next;
        });
      }, 2000);
    } else if (rideStatus === 'IN_TRIP') {
      timer = setInterval(() => {
        setCurrentPathIndex((prev) => {
          const next = prev + 1;
          if (next >= DESTINATION_INDEX) {
            setRideStatus('COMPLETED');
            clearInterval(timer);
            return DESTINATION_INDEX;
          }
          return next;
        });
      }, 2000);
    }

    return () => clearInterval(timer);
  }, [rideStatus]);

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

  // Compute live metrics dynamically during render (removes setState in effect warnings)
  let eta = '4 mins';
  let distance = '1.6 km';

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

  // Reanimated style to absolute-position the driver marker wrapper
  const animatedDriverStyle = useAnimatedStyle(() => {
    if (!mapSize.width || !mapSize.height) return { opacity: 0 };
    return {
      left: (driverX.value * mapSize.width) / 100 - 22,
      top: (driverY.value * mapSize.height) / 100 - 22,
      opacity: 1,
    };
  });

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

  const getStaticMarkerStyle = (index) => {
    if (!mapSize.width || !mapSize.height) return { opacity: 0 };
    return {
      left: (DRIVER_ROUTE[index].x * mapSize.width) / 100 - 22,
      top: (DRIVER_ROUTE[index].y * mapSize.height) / 100 - 22,
      opacity: 1,
    };
  };

  // SVG coordinate route string generators
  const getSvgPoints = () => {
    if (!mapSize.width || !mapSize.height) return '';
    return DRIVER_ROUTE.map(p => `${(p.x * mapSize.width) / 100},${(p.y * mapSize.height) / 100}`).join(' ');
  };

  const getSvgRemainingPoints = () => {
    if (!mapSize.width || !mapSize.height) return '';
    const remaining = DRIVER_ROUTE.slice(currentPathIndex);
    return remaining.map(p => `${(p.x * mapSize.width) / 100},${(p.y * mapSize.height) / 100}`).join(' ');
  };

  return (
    <View style={styles.container}>
      {/* Map Layout */}
      <View style={styles.mapContainer} onLayout={handleMapLayout}>
        <Image source={mapBackground} style={styles.mapImage} resizeMode="cover" />

        {mapSize.width > 0 && mapSize.height > 0 && (
          <>
            {/* SVG Path Route Lines */}
            <Svg style={styles.svgOverlay}>
              {/* Full Route Glow Shadow */}
              <Polyline
                points={getSvgPoints()}
                fill="none"
                stroke="rgba(249, 115, 22, 0.15)"
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Complete Base Route Line */}
              <Polyline
                points={getSvgPoints()}
                fill="none"
                stroke="rgba(71, 85, 105, 0.3)"
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Remaining Active Path Line (Glowing Neon Orange) */}
              <Polyline
                points={getSvgRemainingPoints()}
                fill="none"
                stroke={Colors.primary}
                strokeWidth={4}
                strokeDasharray="6, 4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>

            {/* Static Markers */}
            {/* 1. Pickup Marker (Green) */}
            <MapMarker
              type="pickup"
              style={getStaticMarkerStyle(PICKUP_INDEX)}
            />

            {/* 2. Destination Marker (Red) */}
            <MapMarker
              type="destination"
              style={getStaticMarkerStyle(DESTINATION_INDEX)}
            />

            {/* Animated Driver Marker (Pulsing Orange) */}
            <Animated.View style={[styles.markerOverlay, animatedDriverStyle]}>
              <MapMarker
                type="driver"
                heading={driverHeading}
              />
            </Animated.View>
          </>
        )}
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
