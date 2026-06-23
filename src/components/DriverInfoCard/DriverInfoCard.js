import React from 'react';
import { View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../theme';
import { styles } from './DriverInfoCard.styles';

export default function DriverInfoCard({ driver }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: driver.photo }} style={styles.photo} />
      
      <View style={styles.infoContainer}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{driver.name}</Text>
          <View style={styles.badge}>
            <Ionicons name="checkmark-circle" size={14} color={Colors.success} />
            <Text style={styles.badgeText}>Verified Driver</Text>
          </View>
        </View>
        
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={16} color={Colors.warning} />
          <Ionicons name="star" size={16} color={Colors.warning} />
          <Ionicons name="star" size={16} color={Colors.warning} />
          <Ionicons name="star" size={16} color={Colors.warning} />
          <Ionicons name="star" size={16} color={Colors.warning} />
          <Text style={styles.ratingText}>{driver.rating}</Text>
        </View>
        
        <Text style={styles.vehicleText}>{driver.vehicle}</Text>
        <View style={styles.plateContainer}>
          <Text style={styles.plateText}>{driver.plate}</Text>
        </View>
      </View>
    </View>
  );
}
