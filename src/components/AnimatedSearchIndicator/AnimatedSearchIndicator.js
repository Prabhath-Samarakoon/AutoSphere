import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../theme';

export default function AnimatedSearchIndicator() {
  const pulseValue = useSharedValue(0);
  const scaleValue = useSharedValue(1);
  const rotationValue = useSharedValue(0);

  useEffect(() => {
    // Outer ring pulse
    pulseValue.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );

    // Middle ring soft scale
    scaleValue.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    // Inner circle rotation
    rotationValue.value = withRepeat(
      withTiming(360, { duration: 12000, easing: Easing.linear }),
      -1,
      false
    );
  }, [pulseValue, rotationValue, scaleValue]);

  const outerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pulseValue.value, [0, 1], [1, 1.8]) }],
    opacity: interpolate(pulseValue.value, [0, 0.8, 1], [0.4, 0.1, 0]),
  }));

  const middleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleValue.value }],
    opacity: 0.15,
  }));

  const innerStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotationValue.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.outerRing, outerStyle]} />
      <Animated.View style={[styles.middleRing, middleStyle]} />
      <View style={styles.innerCircle}>
        <Animated.View style={innerStyle}>
          <Ionicons name="car" size={32} color={Colors.white} />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
    marginVertical: 20,
  },
  outerRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary,
  },
  middleRing: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
  },
  innerCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
