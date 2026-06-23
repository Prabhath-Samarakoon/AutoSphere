import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View, ImageBackground } from 'react-native';

import BrandLogo from '../../components/BrandLogo/BrandLogo';
import { Colors, Typography } from '../../theme';

const loginBackground = require('../../../assets/images/auth/login-background.jpg');

export default function SplashScreen({ navigation }) {
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation, opacity]);

  return (
    <View style={styles.root}>
      <ImageBackground
        source={loginBackground}
        style={styles.background}
        imageStyle={styles.backgroundImage}
      >
        <View style={styles.overlay} />
        <Animated.View style={[styles.container, { opacity }]}>
          <BrandLogo size={120} />
          <Text style={styles.title}>AutoSphere</Text>
          <Text style={styles.subtitle}>Ride & Fleet Management</Text>
        </Animated.View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: '100%',
  },
  backgroundImage: {
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
    marginTop: 32,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: Typography.fontWeight.medium,
    color: 'rgba(255, 255, 255, 0.7)',
  },
});
