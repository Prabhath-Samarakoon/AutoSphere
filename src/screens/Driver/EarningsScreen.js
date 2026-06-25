import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/Screen/Screen';
import Header from '../../components/Header/Header';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../theme';
import { driverProfile } from '../../data/driverData';

export default function EarningsScreen() {
  
  const recentEarnings = [
    { id: 1, date: 'Today, 2:30 PM', trips: 4, amount: 2400 },
    { id: 2, date: 'Yesterday', trips: 12, amount: 6500 },
    { id: 3, date: 'Mon, 21 Jun', trips: 10, amount: 5200 },
    { id: 4, date: 'Sun, 20 Jun', trips: 15, amount: 8100 },
  ];

  return (
    <Screen style={styles.container}>
      <Header title="My Earnings" showBack />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        
        {/* Main Earnings Card */}
        <View style={styles.mainCard}>
          <Text style={styles.mainLabel}>Today&apos;s Earnings</Text>
          <Text style={styles.mainValue}>Rs. {driverProfile.stats.todayEarnings.toLocaleString()}</Text>
          
          <View style={styles.mainFooter}>
            <View style={styles.footerItem}>
              <Ionicons name="car-outline" size={16} color={Colors.white} />
              <Text style={styles.footerText}>12 Trips</Text>
            </View>
            <View style={styles.footerItem}>
              <Ionicons name="time-outline" size={16} color={Colors.white} />
              <Text style={styles.footerText}>4h 30m</Text>
            </View>
          </View>
        </View>

        {/* Secondary Earnings */}
        <View style={styles.secondaryGrid}>
          <View style={styles.secondaryBox}>
            <Text style={styles.secondaryLabel}>This Week</Text>
            <Text style={styles.secondaryValue}>Rs. 24,500</Text>
          </View>
          <View style={styles.secondaryBox}>
            <Text style={styles.secondaryLabel}>This Month</Text>
            <Text style={styles.secondaryValue}>Rs. 98,000</Text>
          </View>
        </View>

        {/* Stats Grid */}
        <Text style={styles.sectionTitle}>Performance</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Ionicons name="analytics" size={24} color={Colors.info} />
            <Text style={styles.statValue}>142</Text>
            <Text style={styles.statLabel}>Total Trips</Text>
          </View>
          <View style={styles.statBox}>
            <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
            <Text style={styles.statValue}>98%</Text>
            <Text style={styles.statLabel}>Acceptance</Text>
          </View>
          <View style={styles.statBox}>
            <Ionicons name="star" size={24} color={Colors.warning} />
            <Text style={styles.statValue}>{driverProfile.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        {/* Recent Earnings List */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {recentEarnings.map((item) => (
          <View key={item.id} style={styles.historyCard}>
            <View style={styles.historyIcon}>
              <Ionicons name="wallet" size={24} color={Colors.primary} />
            </View>
            <View style={styles.historyInfo}>
              <Text style={styles.historyDate}>{item.date}</Text>
              <Text style={styles.historyTrips}>{item.trips} Trips completed</Text>
            </View>
            <Text style={styles.historyAmount}>Rs. {item.amount.toLocaleString()}</Text>
          </View>
        ))}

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
  mainCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    marginBottom: Spacing.md,
    ...Shadows.md,
  },
  mainLabel: {
    ...Typography.bodyLarge,
    color: Colors.white,
    opacity: 0.9,
    marginBottom: Spacing.xs,
  },
  mainValue: {
    ...Typography.h1,
    fontSize: 40,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.md,
  },
  mainFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingTop: Spacing.md,
    gap: Spacing.lg,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  footerText: {
    ...Typography.bodyMedium,
    color: Colors.white,
    fontWeight: '500',
  },
  secondaryGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  secondaryBox: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    ...Shadows.sm,
  },
  secondaryLabel: {
    ...Typography.bodyMedium,
    color: Colors.gray,
    marginBottom: Spacing.xs,
  },
  secondaryValue: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
  },
  sectionTitle: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  statValue: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
    marginTop: Spacing.sm,
    marginBottom: 4,
  },
  statLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  historyIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '1A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  historyInfo: {
    flex: 1,
  },
  historyDate: {
    ...Typography.bodyLarge,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 2,
  },
  historyTrips: {
    ...Typography.bodySmall,
    color: Colors.gray,
  },
  historyAmount: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.primary,
  }
});
