import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, Image, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { styles } from './DriverListScreen.styles';
import { Colors } from '../../theme';
import { DRIVERS_FLEET } from '../../data/driversFleet';

const FILTERS = ['All', 'Online', 'Offline', 'On Trip'];

export default function DriverListScreen() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredDrivers = DRIVERS_FLEET.filter((d) => {
    const matchesFilter = activeFilter === 'All' || d.status === activeFilter;
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          d.assignedVehicle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Online': return Colors.success;
      case 'On Trip': return Colors.warning;
      case 'Offline': return Colors.gray;
      default: return Colors.gray;
    }
  };

  const handleCallDriver = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color={Colors.black} />
      </TouchableOpacity>
      <View style={styles.headerTitleContainer}>
        <Text style={styles.headerTitle}>Fleet Drivers</Text>
        <Text style={styles.headerSubtitle}>{filteredDrivers.length} Drivers Partnered</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        {renderHeader()}

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={Colors.gray} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by driver name or vehicle..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={Colors.gray}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={Colors.gray} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filtersContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={FILTERS}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.filtersList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.filterChip, activeFilter === item && styles.filterChipActive]}
                onPress={() => setActiveFilter(item)}
              >
                <Text style={[styles.filterText, activeFilter === item && styles.filterTextActive]}>
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>

        <FlatList
          data={filteredDrivers}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const statusColor = getStatusColor(item.status);
            return (
              <View style={styles.card}>
                <View style={styles.headerRow}>
                  <View style={styles.driverInfo}>
                    <Image source={{ uri: item.avatar }} style={styles.avatar} />
                    <View>
                      <Text style={styles.driverName}>{item.name}</Text>
                      <View style={styles.ratingRow}>
                        <Ionicons name="star" size={14} color={Colors.warning} />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                        <Text style={styles.tripsText}>• {item.tripsCompleted} trips</Text>
                      </View>
                    </View>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: statusColor + '1A' }]}>
                    <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                    <Text style={[styles.statusText, { color: statusColor }]}>{item.status}</Text>
                  </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.detailsRow}>
                  <View style={styles.detailColumn}>
                    <Text style={styles.detailLabel}>Assigned Asset</Text>
                    <Text style={styles.detailValue} numberOfLines={1}>{item.assignedVehicle}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.callButton}
                    onPress={() => handleCallDriver(item.phone)}
                  >
                    <Ionicons name="call" size={16} color={Colors.primary} />
                    <Text style={styles.callButtonText}>Call</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="people-outline" size={64} color={Colors.grayLight} />
              <Text style={styles.emptyStateTitle}>No Drivers Found</Text>
              <Text style={styles.emptyStateDesc}>Try adjusting your search query or filter status.</Text>
            </View>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
