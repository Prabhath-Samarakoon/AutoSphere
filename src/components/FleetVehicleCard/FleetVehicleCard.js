import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './FleetVehicleCard.styles';
import { Colors } from '../../theme';

export default function FleetVehicleCard({ vehicle }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return Colors.success;
      case 'On Trip': return Colors.warning;
      case 'Offline': return Colors.gray;
      case 'Maintenance': return Colors.danger;
      default: return Colors.gray;
    }
  };

  const statusColor = getStatusColor(vehicle.status);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.vehicleInfo}>
          <Ionicons name="car" size={24} color={Colors.primary} style={styles.carIcon} />
          <View>
            <Text style={styles.vehicleNumber}>{vehicle.vehicleNumber}</Text>
            <Text style={styles.model}>{vehicle.model}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '1A' }]}>
          <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
          <Text style={[styles.statusText, { color: statusColor }]}>{vehicle.status}</Text>
        </View>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.detailsRow}>
        <View style={styles.detailColumn}>
          <Text style={styles.detailLabel}>Assigned Driver</Text>
          <View style={styles.driverRow}>
            <Ionicons name="person-circle-outline" size={16} color={Colors.gray} />
            <Text style={styles.detailValue} numberOfLines={1}>{vehicle.driver}</Text>
          </View>
        </View>
        <View style={[styles.detailColumn, { alignItems: 'center' }]}>
          <Text style={styles.detailLabel}>Rating</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color={Colors.warning} />
            <Text style={styles.detailValue}>{vehicle.rating}</Text>
          </View>
        </View>
        <View style={[styles.detailColumn, { alignItems: 'flex-end' }]}>
          <Text style={styles.detailLabel}>Last Trip</Text>
          <Text style={styles.detailValue}>{vehicle.lastTrip}</Text>
        </View>
      </View>
    </View>
  );
}
