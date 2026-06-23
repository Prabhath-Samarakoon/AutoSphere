import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '../../theme';

export default function AnimatedProgressBar() {
  const progress = useSharedValue(-1);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(2, { duration: 1500, easing: Easing.linear }),
      -1,
      false
    );
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      left: `${(progress.value) * 100}%`,
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.bar, animatedStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 4,
    backgroundColor: Colors.grayLight,
    borderRadius: 2,
    overflow: 'hidden',
    width: '100%',
    marginVertical: 16,
  },
  bar: {
    height: '100%',
    width: '40%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
    position: 'absolute',
    left: '-40%',
  },
});
