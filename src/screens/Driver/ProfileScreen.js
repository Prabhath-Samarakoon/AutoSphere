import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Screen from '../../components/Screen/Screen';
import Header from '../../components/Header/Header';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../theme';
import { driverProfile } from '../../data/driverData';

export default function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <Screen style={styles.container}>
      <Header title="My Profile" showBack />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        
        {/* Profile Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={48} color={Colors.white} />
          </View>
          <Text style={styles.driverName}>{driverProfile.name}</Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={16} color={Colors.warning} />
            <Text style={styles.ratingText}>{driverProfile.rating} Rating</Text>
          </View>
        </View>

        {/* Information Section */}
        <Text style={styles.sectionTitle}>Information</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="car" size={24} color={Colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Vehicle</Text>
              <Text style={styles.infoValue}>Toyota Prius (Auto)</Text>
              <Text style={styles.infoSubValue}>WP CAR-1234</Text>
            </View>
          </View>
          <View style={styles.divider} />
          
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="id-card" size={24} color={Colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>License Number</Text>
              <Text style={styles.infoValue}>B12345678</Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="call" size={24} color={Colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Phone Number</Text>
              <Text style={styles.infoValue}>+94 77 123 4567</Text>
            </View>
          </View>
        </View>

        {/* Actions Section */}
        <Text style={styles.sectionTitle}>Account</Text>
        <Pressable style={styles.actionCard}>
          <View style={[styles.actionIcon, { backgroundColor: Colors.info + '1A' }]}>
            <Ionicons name="create" size={24} color={Colors.info} />
          </View>
          <Text style={styles.actionText}>Edit Profile</Text>
          <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
        </Pressable>

        <Pressable style={styles.actionCard}>
          <View style={[styles.actionIcon, { backgroundColor: Colors.danger + '1A' }]}>
            <Ionicons name="log-out" size={24} color={Colors.danger} />
          </View>
          <Text style={[styles.actionText, { color: Colors.danger }]}>Log Out</Text>
          <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
        </Pressable>

      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl * 2,
  },
  headerCard: {
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: Spacing.xxl,
    borderRadius: Radius.lg,
    marginBottom: Spacing.xl,
    ...Shadows.md,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  driverName: {
    ...Typography.h1,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.sm,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning + '1A',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  ratingText: {
    ...Typography.bodyMedium,
    fontWeight: 'bold',
    color: Colors.warning,
    marginLeft: 4,
  },
  sectionTitle: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    ...Shadows.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginBottom: 2,
  },
  infoValue: {
    ...Typography.bodyLarge,
    fontWeight: 'bold',
    color: Colors.black,
  },
  infoSubValue: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.grayLight,
    marginVertical: Spacing.md,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  actionText: {
    ...Typography.bodyLarge,
    fontWeight: '600',
    color: Colors.black,
    flex: 1,
  }
});
