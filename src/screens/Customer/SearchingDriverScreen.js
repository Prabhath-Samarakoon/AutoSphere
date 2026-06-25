import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, LayoutAnimation, UIManager, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

import Screen from '../../components/Screen/Screen';
import AnimatedSearchIndicator from '../../components/AnimatedSearchIndicator';
import AnimatedProgressBar from '../../components/AnimatedProgressBar';
import StatusTimeline from '../../components/StatusTimeline';
import { Colors } from '../../theme';
import { styles } from './SearchingDriverScreen.styles';

const DEFAULT_VEHICLE = {
  name: 'Car',
  price: 'Rs. 700',
  icon: 'car',
};

export default function SearchingDriverScreen({ route, navigation }) {
  const destination = route.params?.destination || 'Colombo 03';
  const pickup = route.params?.pickup || 'Current Location';
  const selectedVehicle = route.params?.selectedVehicle || DEFAULT_VEHICLE;
  const totalFare = route.params?.totalFare || 700;

  const [searchMessage, setSearchMessage] = useState('Searching nearby drivers...');
  const [subtitle, setSubtitle] = useState('Finding the best driver for your ride. This usually takes a few seconds.');

  // Enable LayoutAnimation for Android
  useEffect(() => {
    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setSearchMessage('Notifying nearby drivers...');
    }, 3000);

    const timer2 = setTimeout(() => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setSearchMessage('Driver Found!');
      setSubtitle('Connecting to your driver...');
    }, 6000);

    const timer3 = setTimeout(() => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setSearchMessage('Connecting...');
    }, 7000);

    const timer4 = setTimeout(() => {
      navigation.replace('DriverDetails', {
        destination: destination,
        pickup: pickup,
        selectedVehicle: selectedVehicle,
        totalFare: totalFare,
        distance: route.params?.distance || '8.4 km',
        pickupCoords: route.params?.pickupCoords,
        destinationCoords: route.params?.destinationCoords,
      });
    }, 7800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [navigation, destination, pickup, selectedVehicle, totalFare]);

  return (
    <Screen style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.black} />
        </Pressable>
        <Text style={styles.headerTitle}>Searching Driver</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeIn.duration(800)} style={styles.heroSection}>
          <AnimatedSearchIndicator />
          <Text style={styles.heroTitle}>{searchMessage}</Text>
          <Text style={styles.heroSubtitle}>{subtitle}</Text>
        </Animated.View>

        <Animated.View entering={FadeIn.duration(1000).delay(300)}>
          <View style={styles.timelineSection}>
            <StatusTimeline />
            <AnimatedProgressBar />
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.duration(1000).delay(600)}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <View style={styles.vehicleInfo}>
                <View style={styles.vehicleIconContainer}>
                  <Ionicons name={selectedVehicle.icon} size={20} color={Colors.primary} />
                </View>
                <Text style={styles.vehicleName}>{selectedVehicle.name}</Text>
              </View>
              <Text style={styles.fareText}>Rs.{totalFare}</Text>
            </View>

            <View style={styles.routeRow}>
              <Ionicons name="location" size={20} color={Colors.primary} />
              <View style={styles.routeTextContainer}>
                <Text style={styles.routeLabel}>Pickup</Text>
                <Text style={styles.routeValue}>{pickup}</Text>
              </View>
            </View>
            
            <View style={styles.routeLineContainer} />
            
            <View style={styles.routeRow}>
              <Ionicons name="flag" size={20} color={Colors.secondary} />
              <View style={styles.routeTextContainer}>
                <Text style={styles.routeLabel}>Destination</Text>
                <Text style={styles.routeValue}>{destination}</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.duration(1000).delay(900)} style={styles.bottomInfo}>
          <Ionicons name="information-circle-outline" size={20} color={Colors.gray} />
          <Text style={styles.bottomInfoText}>
            We&apos;re notifying nearby drivers. You&apos;ll automatically be connected once a driver accepts your ride.
          </Text>
        </Animated.View>
      </ScrollView>
    </Screen>
  );
}
