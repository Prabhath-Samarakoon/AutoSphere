import { useEffect, useMemo } from 'react';
import { Animated, Image, StyleSheet } from 'react-native';

const DEFAULT_SIZE = 76;
const logoImage = require('../../../assets/images/branding/logo-icon.png');

export default function BrandLogo({ size = DEFAULT_SIZE, ...rest }) {
  const opacity = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  return (
    <Animated.View style={[styles.container, { width: size, height: size, opacity }]} {...rest}>
      <Image source={logoImage} style={styles.logoImage} resizeMode="contain" />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
});
