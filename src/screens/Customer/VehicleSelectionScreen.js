import { useState } from 'react';
import { View, FlatList, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Screen from '../../components/Screen/Screen';
import Button from '../../components/Button/Button';
import VehicleCard from '../../components/VehicleCard/VehicleCard';
import { VEHICLES } from '../../data/vehicles';
import { Colors } from '../../theme';
import { styles } from './VehicleSelectionScreen.styles';

export default function VehicleSelectionScreen({ route, navigation }) {
  const [selectedVehicle, setSelectedVehicle] = useState(() => {
    if (route.params?.selectedVehicleId) {
      return VEHICLES.find((v) => v.id === route.params.selectedVehicleId) || null;
    }
    return null;
  });

  const handleContinue = () => {
    if (selectedVehicle) {
      if (route.params?.destination) {
        // Destination exists, proceed to Fare Preview
        navigation.navigate('Fare', {
          destination: route.params.destination,
          pickup: route.params.pickup || 'Current Location',
          pickupCoords: route.params.pickupCoords,
          destinationCoords: route.params.destinationCoords,
          distance: route.params.distance,
          selectedVehicle: selectedVehicle,
        });
      } else {
        // Destination is not set yet, go to Set Your Journey (Pickup) first
        navigation.navigate('Pickup', {
          selectedVehicle: selectedVehicle,
        });
      }
    }
  };

  const renderItem = ({ item }) => (
    <VehicleCard
      name={item.name}
      price={item.price}
      eta={item.eta}
      rating={item.rating}
      capacity={item.capacity}
      icon={item.icon}
      selected={selectedVehicle?.id === item.id}
      onPress={() => setSelectedVehicle(item)}
    />
  );

  return (
    <Screen style={styles.screen}>
      <View style={styles.customHeader}>
        <View style={styles.headerTopRow}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#0D1117" />
          </Pressable>
        </View>
        <View style={styles.headerContentRow}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Choose Your Ride</Text>
            <Text style={styles.headerSubtitle}>Select the perfect option for your journey</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={VEHICLES}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <View style={styles.infoBar}>
          <View style={styles.infoItem}>
            <Ionicons name="shield-checkmark-outline" size={14} color={Colors.gray} />
            <Text style={styles.infoText}>Verified Drivers</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="location-outline" size={14} color={Colors.gray} />
            <Text style={styles.infoText}>Live Tracking</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="headset-outline" size={14} color={Colors.gray} />
            <Text style={styles.infoText}>24/7 Support</Text>
          </View>
        </View>

        <Button
          title="Continue"
          disabled={!selectedVehicle}
          onPress={handleContinue}
          style={styles.continueButton}
          rightIcon={<Ionicons name="arrow-forward" size={20} color={selectedVehicle ? Colors.white : '#374151'} />}
        />
      </View>
    </Screen>
  );
}
