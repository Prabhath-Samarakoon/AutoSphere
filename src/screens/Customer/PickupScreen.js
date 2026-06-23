import React, { useState, useCallback, useEffect } from 'react';
import { View, FlatList, Text, LayoutAnimation, Platform, UIManager, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Screen from '../../components/Screen/Screen';

import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import LocationCard from '../../components/LocationCard';
import { LOCATIONS } from '../../data/locations';
import { Colors } from '../../theme';
import { styles } from './PickupScreen.styles';

// Enable LayoutAnimation for Android devices
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Extracted Header component to prevent remounting and keyboard dismissal on keystrokes
const PickupHeader = React.memo(({ destination, handleDestinationChange, navigation }) => {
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
  const isButtonDisabled = !destination.trim();
  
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

  // Hook to handle autoProceed triggers (e.g. from Quick Go)
  useEffect(() => {
    if (route.params?.prefilledDestination && route.params?.autoProceed) {
      // Reset the autoProceed parameter so it doesn't trigger again on back navigation
      navigation.setParams({ autoProceed: false });

      navigation.navigate('VehicleSelection', {
        destination: route.params.prefilledDestination,
        pickup: 'Current Location',
      });
    }
  }, [route.params?.prefilledDestination, route.params?.autoProceed, navigation]);

  const handleSelectLocation = useCallback((location) => {
    // Smooth layout transitions for highlights and button state
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelectedLocation(location);
    setDestination(location.address);
  }, []);

  const handleDestinationChange = useCallback((text) => {
    // Smooth transition when switching button from disabled to enabled
    const wasEmpty = !destination.trim();
    const isEmpty = !text.trim();
    if (wasEmpty !== isEmpty) {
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
    if (destination.trim()) {
      if (route.params?.selectedVehicle) {
        // If vehicle is already chosen, proceed directly to Fare Preview
        navigation.navigate('Fare', {
          destination: destination,
          pickup: 'Current Location',
          selectedVehicle: route.params.selectedVehicle,
        });
      } else {
        // Otherwise, navigate to Vehicle Selection
        navigation.navigate('VehicleSelection', {
          destination: destination,
          pickup: 'Current Location',
        });
      }
    }
  }, [destination, navigation, route.params]);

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
