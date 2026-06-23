import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { styles } from './MapMarker.styles';

export default function MapMarker({ type, style, heading }) {
  let markerStyle;
  let iconName;
  let iconColor;

  switch (type) {
    case 'pickup':
      markerStyle = styles.pickupMarker;
      iconName = 'location';
      iconColor = styles.pickupIcon.color;
      break;
    case 'destination':
      markerStyle = styles.destinationMarker;
      iconName = 'flag';
      iconColor = styles.destinationIcon.color;
      break;
    case 'driver':
      markerStyle = styles.driverMarker;
      iconName = 'car';
      iconColor = styles.driverIcon.color;
      break;
    default:
      markerStyle = styles.pickupMarker;
      iconName = 'location';
      iconColor = styles.pickupIcon.color;
  }

  // Pulsing animation for the driver marker to show active tracking
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.4);

  useEffect(() => {
    if (type === 'driver') {
      pulseScale.value = withRepeat(
        withTiming(1.8, { duration: 1500 }),
        -1,
        false
      );
      pulseOpacity.value = withRepeat(
        withTiming(0, { duration: 1500 }),
        -1,
        false
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const animatedPulseStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseScale.value }],
      opacity: pulseOpacity.value,
    };
  });

  const animatedDriverStyle = useAnimatedStyle(() => {
    if (type === 'driver' && heading !== undefined) {
      const rotation = typeof heading === 'object' && heading !== null ? heading.value : heading;
      return {
        transform: [{ rotate: `${rotation}deg` }],
      };
    }
    return {};
  });

  return (
    <View style={[styles.outerContainer, style]}>
      {type === 'driver' && (
        <Animated.View style={[styles.pulseRing, animatedPulseStyle]} />
      )}
      <Animated.View style={[styles.markerContainer, markerStyle, animatedDriverStyle]}>
        <Ionicons name={iconName} size={18} color={iconColor} />
      </Animated.View>
    </View>
  );
}
