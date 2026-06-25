import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import BrandLogo from '../../components/BrandLogo/BrandLogo';
import { styles } from './RoleSelectionScreen.styles';

export default function RoleSelectionScreen({ navigation }) {
  const handleSelectCustomer = () => {
    navigation.replace('CustomerHome');
  };

  const handleSelectDriver = () => {
    navigation.replace('DriverDashboard');
  };

  const handleSelectFleet = () => {
    navigation.replace('FleetDashboard');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          contentContainerStyle={styles.scrollContainer} 
          showsVerticalScrollIndicator={false}
        >
          {/* Main content area */}
          <View style={styles.content}>
            {/* Branded Hero Section */}
            <View style={styles.heroSection}>
              <View style={styles.heroLogoContainer}>
                <BrandLogo size={60} />
              </View>
              <Text style={styles.heroTitle}>AutoSphere</Text>
              <Text style={styles.heroSubtitle}>Ride & Fleet Management Platform</Text>
            </View>

            {/* Choose a Module Title */}
            <View style={styles.titleSection}>
              <Text style={styles.sectionTitle}>Choose a Module</Text>
              <Text style={styles.sectionSubtitle}>
                Select a module to preview the AutoSphere platform.
              </Text>
            </View>

            {/* Premium Module Selection Cards */}
            <View style={styles.cardsContainer}>
              {/* 1. Customer Card */}
              <TouchableOpacity 
                style={styles.card} 
                activeOpacity={0.7} 
                onPress={handleSelectCustomer}
              >
                <View style={[styles.cardIconContainer, { backgroundColor: '#FFF3E0' }]}>
                  <Ionicons name="car-sport" size={24} color="#F97316" />
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.cardTitle}>Customer</Text>
                  <Text style={styles.cardDescription}>
                    Book rides, track drivers, manage trips.
                  </Text>
                </View>
                <Ionicons 
                  name="chevron-forward" 
                  size={20} 
                  color="#9CA3AF" 
                  style={styles.cardChevron} 
                />
              </TouchableOpacity>

              {/* 2. Driver Card */}
              <TouchableOpacity 
                style={styles.card} 
                activeOpacity={0.7} 
                onPress={handleSelectDriver}
              >
                <View style={[styles.cardIconContainer, { backgroundColor: '#E0F2FE' }]}>
                  <Ionicons name="navigate" size={24} color="#0284C7" />
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.cardTitle}>Driver</Text>
                  <Text style={styles.cardDescription}>
                    Accept rides, navigate, manage earnings.
                  </Text>
                </View>
                <Ionicons 
                  name="chevron-forward" 
                  size={20} 
                  color="#9CA3AF" 
                  style={styles.cardChevron} 
                />
              </TouchableOpacity>

              {/* 3. Fleet Card */}
              <TouchableOpacity 
                style={styles.card} 
                activeOpacity={0.7} 
                onPress={handleSelectFleet}
              >
                <View style={[styles.cardIconContainer, { backgroundColor: '#DCFCE7' }]}>
                  <Ionicons name="business" size={24} color="#16A34A" />
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.cardTitle}>Fleet</Text>
                  <Text style={styles.cardDescription}>
                    Manage vehicles, drivers, and analytics.
                  </Text>
                </View>
                <Ionicons 
                  name="chevron-forward" 
                  size={20} 
                  color="#9CA3AF" 
                  style={styles.cardChevron} 
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer Metadata */}
          <View style={styles.footerContainer}>
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>Development Mode</Text>
            </View>
            <Text style={styles.badgeSubText}>
              This launcher is provided for assignment evaluation.
            </Text>
            <Text style={styles.footerText}>Version 1.0 • AutoSphere Internship Assignment</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
