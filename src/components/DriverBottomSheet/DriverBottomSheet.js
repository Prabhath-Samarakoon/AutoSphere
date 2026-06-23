/* eslint-disable */
import React, { useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { PanGestureHandler, State } from 'react-native-gesture-handler';

import { styles } from './DriverBottomSheet.styles';
import { Colors } from '../../theme';
import RideStatusBadge from '../RideStatusBadge';
import { DRIVER } from '../../data/driver';

const SNAP_EXPANDED = 0;
const SNAP_COLLAPSED = 160;

export default function DriverBottomSheet({ 
  status, 
  eta, 
  distance, 
  onCancel,
  driver = DRIVER 
}) {
  const translateY = useSharedValue(SNAP_EXPANDED);

  // Animate slide up on mount
  useEffect(() => {
    translateY.value = withSpring(SNAP_EXPANDED, { damping: 15 });
  }, []);

  const onGestureEvent = (event) => {
    const { translationY } = event.nativeEvent;
    // Restrict upward drag past expanded point
    if (translationY < 0) {
      translateY.value = SNAP_EXPANDED + translationY * 0.2;
    } else {
      translateY.value = SNAP_EXPANDED + translationY;
    }
  };

  const onHandlerStateChange = (event) => {
    if (event.nativeEvent.state === State.END) {
      const { translationY, velocityY } = event.nativeEvent;
      
      // Determine snap point based on swipe velocity and distance
      if (translationY > 80 || velocityY > 500) {
        translateY.value = withSpring(SNAP_COLLAPSED, { damping: 15 });
      } else {
        translateY.value = withSpring(SNAP_EXPANDED, { damping: 15 });
      }
    }
  };

  const toggleExpand = () => {
    if (translateY.value > SNAP_EXPANDED + 40) {
      translateY.value = withSpring(SNAP_EXPANDED, { damping: 15 });
    } else {
      translateY.value = withSpring(SNAP_COLLAPSED, { damping: 15 });
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const handleCall = () => {
    if (driver.phone) {
      Linking.openURL(`tel:${driver.phone}`);
    }
  };

  const handleMessage = () => {
    if (driver.phone) {
      Linking.openURL(`sms:${driver.phone}`);
    }
  };

  return (
    <PanGestureHandler
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={onHandlerStateChange}
    >
      <Animated.View style={[styles.container, animatedStyle]}>
        {/* Drag Handle Container (tappable for easy expand/collapse) */}
        <TouchableOpacity 
          style={styles.dragHandleContainer} 
          onPress={toggleExpand}
          activeOpacity={0.8}
        >
          <View style={styles.dragHandle} />
        </TouchableOpacity>

        {/* Top Summary Row (always visible even when collapsed) */}
        <View style={styles.topSummaryRow}>
          <RideStatusBadge status={status} />
          <View style={styles.etaBadge}>
            <Ionicons name="time" size={14} color={Colors.primary} style={styles.etaBadgeIcon} />
            <Text style={styles.etaText}>{eta} ({distance})</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Driver Details Row */}
        <View style={styles.driverRow}>
          <Image 
            source={{ uri: driver.photo || 'https://via.placeholder.com/150' }} 
            style={styles.avatar} 
          />
          <View style={styles.driverDetails}>
            <View style={styles.nameRatingRow}>
              <Text style={styles.driverName}>{driver.name}</Text>
              <View style={styles.ratingBadge}>
                <Ionicons name="star" size={14} color={Colors.warning} />
                <Text style={styles.ratingText}>{driver.rating}</Text>
              </View>
            </View>
            <Text style={styles.vehicleText}>{driver.vehicleColor} • {driver.vehicle}</Text>
            <View style={styles.plateContainer}>
              <Text style={styles.plateText}>{driver.plate}</Text>
            </View>
          </View>
        </View>

        {/* Quick Contact & Action Buttons */}
        <View style={styles.actionsRow}>
          <TouchableOpacity 
            style={[styles.actionBtn, styles.callBtn]} 
            onPress={handleCall}
          >
            <Ionicons name="call" size={20} color={Colors.white} />
            <Text style={styles.actionBtnText}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionBtn, styles.messageBtn]} 
            onPress={handleMessage}
          >
            <Ionicons name="chatbubble" size={20} color={Colors.white} />
            <Text style={styles.actionBtnText}>Message</Text>
          </TouchableOpacity>
        </View>

        {/* Cancel Ride Button */}
        {status !== 'IN_TRIP' && status !== 'COMPLETED' && (
          <TouchableOpacity 
            style={styles.cancelBtn} 
            onPress={onCancel}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelBtnText}>Cancel Ride</Text>
          </TouchableOpacity>
        )}
      </Animated.View>
    </PanGestureHandler>
  );
}
