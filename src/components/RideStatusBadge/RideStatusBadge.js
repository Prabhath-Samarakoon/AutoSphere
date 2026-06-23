import React, { useEffect } from 'react';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { styles } from './RideStatusBadge.styles';
import { Colors } from '../../theme';

const STATUS_CONFIGS = {
  DRIVER_ARRIVING: {
    text: 'Driver Arriving',
    color: Colors.primary,
    bgColor: 'rgba(249, 115, 22, 0.1)',
  },
  ARRIVED: {
    text: 'Driver Arrived',
    color: Colors.success,
    bgColor: 'rgba(34, 197, 94, 0.1)',
  },
  IN_TRIP: {
    text: 'In Trip',
    color: Colors.info,
    bgColor: 'rgba(59, 130, 246, 0.1)',
  },
  COMPLETED: {
    text: 'Trip Completed',
    color: Colors.success,
    bgColor: 'rgba(34, 197, 94, 0.1)',
  },
};

export default function RideStatusBadge({ status }) {
  const config = STATUS_CONFIGS[status] || {
    text: status,
    color: Colors.black,
    bgColor: Colors.grayLight,
  };

  const dotOpacity = useSharedValue(1);

  useEffect(() => {
    dotOpacity.value = withRepeat(
      withTiming(0.3, { duration: 800 }),
      -1,
      true
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animatedDotStyle = useAnimatedStyle(() => {
    return {
      opacity: dotOpacity.value,
    };
  });

  const animatedBadgeStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: withTiming(config.bgColor, { duration: 300 }),
      borderColor: withTiming(config.color, { duration: 300 }),
    };
  }, [config]);

  const animatedTextStyle = useAnimatedStyle(() => {
    return {
      color: withTiming(config.color, { duration: 300 }),
    };
  }, [config]);

  return (
    <Animated.View style={[styles.container, animatedBadgeStyle]}>
      <Animated.View 
        style={[
          styles.dot, 
          { backgroundColor: config.color }, 
          animatedDotStyle
        ]} 
      />
      <Animated.Text style={[styles.text, animatedTextStyle]}>{config.text}</Animated.Text>
    </Animated.View>
  );
}
