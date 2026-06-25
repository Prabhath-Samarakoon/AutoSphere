import React, { useState, useCallback, useEffect } from 'react';
import { View, FlatList, Text, LayoutAnimation, Platform, UIManager, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';

import Screen from '../../components/Screen/Screen';

import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import LocationCard from '../../components/LocationCard';
import { LOCATIONS } from '../../data/locations';
import { Colors } from '../../theme';
import { styles } from './PickupScreen.styles';
import { calculateDistance, getCoordsForLocation } from '../../utils/calculateDistance';

// Enable LayoutAnimation for Android devices
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Extracted Header component to prevent remounting and keyboard dismissal on keystrokes
const PickupHeader = React.memo(({ destination, handleDestinationChange, navigation, deviceLocation, locationError }) => {
  return (
    <>
      <View style={styles.customHeader}>
        <View style={styles.headerTopRow}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#0D1117" />
          </Pressable>
        </View>
        <View style={styles.heroContainer}>
          <Text style={styles.headerTitle}>Set Your Journey</Text>
          <Text style={styles.headerSubtitle}>
            Choose your pickup and destination
          </Text>
        </View>
      </View>

      <View style={styles.routeContainer}>
        {/* Visual Route Connector Line */}
        <View style={styles.routeConnector} />

        {/* Pickup Field */}
        <View style={styles.locationField}>
          <View style={[styles.circleIconContainer, { backgroundColor: '#F1F5F9' }]}>
            <View style={styles.pickupDot} />
          </View>
          <View style={styles.fieldDetails}>
            <Text style={styles.fieldLabel}>Current Location</Text>
            {deviceLocation ? (
              <Text style={styles.fieldSubLabel} numberOfLines={1}>
                {deviceLocation.coords.latitude.toFixed(5)}, {deviceLocation.coords.longitude.toFixed(5)}
              </Text>
            ) : locationError ? (
              <Text style={[styles.fieldSubLabel, { color: Colors.danger }]} numberOfLines={1}>
                {locationError} (Using default)
              </Text>
            ) : (
              <Text style={styles.fieldSubLabel} numberOfLines={1}>
                Fetching GPS location...
              </Text>
            )}
          </View>
        </View>

        <View style={styles.fieldDivider} />

        {/* Destination Field */}
        <View style={styles.locationField}>
          <View style={[styles.circleIconContainer, { backgroundColor: '#FFF7ED' }]}>
            <View style={styles.destinationSquare} />
          </View>
          <View style={styles.searchBar}>
            <Input
              placeholder="Where to?"
              value={destination}
              onChangeText={handleDestinationChange}
              containerStyle={styles.searchInputContainer}
              style={styles.searchTextInput}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Locations</Text>
      </View>
    </>
  );
});

PickupHeader.displayName = 'PickupHeader';

// Extracted Footer component to prevent button jitter and keyboard collapse
const PickupFooter = React.memo(({ destination, handleContinue }) => {
  const isButtonDisabled = destination.trim().length < 3;
  
  return (
    <View style={styles.footer}>
      <Button
        title="Continue"
        disabled={isButtonDisabled}
        onPress={handleContinue}
        style={styles.continueButton}
        rightIcon={
          <Ionicons 
            name="arrow-forward" 
            size={20} 
            color={isButtonDisabled ? '#374151' : Colors.white} 
          />
        }
      />
    </View>
  );
});

PickupFooter.displayName = 'PickupFooter';

export default function PickupScreen({ route, navigation }) {
  const [destination, setDestination] = useState(() => {
    return route.params?.prefilledDestination || '';
  });
  const [selectedLocation, setSelectedLocation] = useState(() => {
    if (route.params?.prefilledDestination) {
      return LOCATIONS.find(
        (loc) => loc.address.toLowerCase() === route.params.prefilledDestination.toLowerCase()
      ) || null;
    }
    return null;
  });

  const [deviceLocation, setDeviceLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);

  // Request foreground location permissions and fetch current position
  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          if (isMounted) setLocationError('Permission denied');
          return;
        }

        const currentLoc = await Location.getCurrentPositionAsync({});
        if (isMounted) setDeviceLocation(currentLoc);
      } catch (error) {
        if (isMounted) setLocationError('Error fetching location');
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  // Hook to handle autoProceed triggers (e.g. from Quick Go)
  useEffect(() => {
    if (route.params?.prefilledDestination && route.params?.autoProceed) {
      // Reset the autoProceed parameter so it doesn't trigger again on back navigation
      navigation.setParams({ autoProceed: false });

      const pickupCoords = deviceLocation?.coords || { latitude: 6.9152, longitude: 79.8577 };
      const destinationCoords = getCoordsForLocation(route.params.prefilledDestination);
      const calculatedDist = calculateDistance(
        pickupCoords.latitude,
        pickupCoords.longitude,
        destinationCoords.latitude,
        destinationCoords.longitude
      );

      navigation.navigate('VehicleSelection', {
        destination: route.params.prefilledDestination,
        pickup: 'Current Location',
        pickupCoords,
        destinationCoords,
        distance: calculatedDist.toFixed(1) + ' km',
      });
    }
  }, [route.params?.prefilledDestination, route.params?.autoProceed, navigation, deviceLocation]);

  const handleSelectLocation = useCallback((location) => {
    // Smooth layout transitions for highlights and button state
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelectedLocation(location);
    setDestination(location.address);
  }, []);

  const handleDestinationChange = useCallback((text) => {
    // Smooth transition when switching button from disabled to enabled
    const wasValid = destination.trim().length >= 3;
    const isValid = text.trim().length >= 3;
    if (wasValid !== isValid) {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    
    setDestination(text);
    
    // Auto-update selection badge if typed address matches any in the list
    const matched = LOCATIONS.find(
      (loc) => loc.address.toLowerCase() === text.trim().toLowerCase()
    );
    setSelectedLocation(matched || null);
  }, [destination]);

  const handleContinue = useCallback(() => {
    if (destination.trim().length >= 3) {
      const pickupCoords = deviceLocation?.coords || { latitude: 6.9152, longitude: 79.8577 };
      const destinationCoords = getCoordsForLocation(destination);
      const calculatedDist = calculateDistance(
        pickupCoords.latitude,
        pickupCoords.longitude,
        destinationCoords.latitude,
        destinationCoords.longitude
      );

      const navParams = {
        destination: destination,
        pickup: 'Current Location',
        pickupCoords,
        destinationCoords,
        distance: calculatedDist.toFixed(1) + ' km',
      };

      if (route.params?.selectedVehicle) {
        // If vehicle is already chosen, proceed directly to Fare Preview
        navigation.navigate('Fare', {
          ...navParams,
          selectedVehicle: route.params.selectedVehicle,
        });
      } else {
        // Otherwise, navigate to Vehicle Selection
        navigation.navigate('VehicleSelection', navParams);
      }
    }
  }, [destination, navigation, route.params, deviceLocation]);

  const renderItem = useCallback(({ item }) => {
    const isSelected = selectedLocation?.id === item.id;
    return (
      <LocationCard
        title={item.title}
        address={item.address}
        icon={item.icon}
        selected={isSelected}
        onPress={() => handleSelectLocation(item)}
      />
    );
  }, [selectedLocation, handleSelectLocation]);

  return (
    <Screen style={styles.screen}>
      <FlatList
        data={LOCATIONS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        extraData={selectedLocation}
        ListHeaderComponent={
          <PickupHeader
            destination={destination}
            handleDestinationChange={handleDestinationChange}
            navigation={navigation}
            deviceLocation={deviceLocation}
            locationError={locationError}
          />
        }
        ListFooterComponent={
          <PickupFooter
            destination={destination}
            handleContinue={handleContinue}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </Screen>
  );
}
