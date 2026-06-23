import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../../theme';

const GlowDot = () => {
  const glowOpacity = useSharedValue(0.4);

  useEffect(() => {
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 800 }),
        withTiming(0.4, { duration: 800 })
      ),
      -1,
      true
    );
  }, [glowOpacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <View style={styles.dotContainer}>
      <Animated.View style={[styles.glowRing, animatedStyle]} />
      <View style={styles.activeDot} />
    </View>
  );
};

export default function StatusTimeline() {
  return (
    <View style={styles.timeline}>
      {/* Completed Step */}
      <View style={styles.step}>
        <View style={styles.iconContainer}>
          <View style={styles.completedDot}>
            <Ionicons name="checkmark" size={12} color={Colors.white} />
          </View>
          <View style={styles.lineCompleted} />
        </View>
        <Text style={styles.completedText}>Ride request created</Text>
      </View>

      {/* Searching Step */}
      <View style={styles.step}>
        <View style={styles.iconContainer}>
          <GlowDot />
          <View style={styles.linePending} />
        </View>
        <Text style={styles.activeText}>Searching nearby drivers</Text>
      </View>

      {/* Pending Step */}
      <View style={styles.step}>
        <View style={styles.iconContainer}>
          <View style={styles.pendingDot} />
        </View>
        <Text style={styles.pendingText}>Waiting for driver acceptance</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  timeline: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  step: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  iconContainer: {
    alignItems: 'center',
    width: 32,
    marginRight: Spacing.md,
  },
  completedDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  lineCompleted: {
    width: 2,
    height: 30,
    backgroundColor: Colors.success,
    marginTop: -2,
    marginBottom: -2,
    zIndex: 1,
  },
  dotContainer: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  activeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  glowRing: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    opacity: 0.3,
  },
  linePending: {
    width: 2,
    height: 30,
    backgroundColor: Colors.grayLight,
    marginTop: -2,
    marginBottom: -2,
    zIndex: 1,
  },
  pendingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.grayLight,
    zIndex: 2,
  },
  completedText: {
    fontSize: Typography.fontSize.md,
    color: Colors.black,
    fontWeight: Typography.fontWeight.medium,
    marginTop: -2,
  },
  activeText: {
    fontSize: Typography.fontSize.md,
    color: Colors.primary,
    fontWeight: Typography.fontWeight.semiBold,
    marginTop: -2,
  },
  pendingText: {
    fontSize: Typography.fontSize.md,
    color: Colors.gray,
    marginTop: -2,
  },
});
