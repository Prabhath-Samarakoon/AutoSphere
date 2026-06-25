import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/Screen/Screen';
import Header from '../../components/Header/Header';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import { Colors, Spacing, Radius, Typography } from '../../theme';
import { driverProfile } from '../../data/driverData';

export default function DriverProfileScreen({ navigation }) {
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out of AutoSphere?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => navigation.replace('RoleSelection'),
        },
      ]
    );
  };

  return (
    <Screen style={styles.container}>
      <Header
        title="Driver Profile"
        showBack={true}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Card Header */}
        <Card style={styles.avatarCard}>
          <View style={styles.avatarRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>
                {driverProfile.name ? driverProfile.name.charAt(0) : 'D'}
              </Text>
            </View>
            <View style={styles.profileMeta}>
              <Text style={styles.profileName}>{driverProfile.name}</Text>
              <Text style={styles.profileRole}>Driver Partner</Text>
              <Text style={styles.memberSince}>ID: DRV-2026-9984</Text>
            </View>
          </View>
        </Card>

        {/* Stats Grid */}
        <View style={styles.statsRow}>
          <Card style={styles.statBox}>
            <Text style={styles.statValue}>1,240</Text>
            <Text style={styles.statLabel}>Total Trips</Text>
          </Card>
          <Card style={styles.statBox}>
            <Text style={styles.statValue}>Rs. {driverProfile.stats.todayEarnings.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Today</Text>
          </Card>
        </View>

        <View style={styles.statsRow}>
          <Card style={styles.statBox}>
            <Text style={styles.statValue}>Rs. 32,400</Text>
            <Text style={styles.statLabel}>Weekly</Text>
          </Card>
          <Card style={styles.statBox}>
            <Text style={styles.statValue}>6.5 hrs</Text>
            <Text style={styles.statLabel}>Online Hours</Text>
          </Card>
        </View>

        {/* Profile Details section */}
        <Card style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Information</Text>
          
          <View style={styles.detailRow}>
            <Ionicons name="car-outline" size={20} color={Colors.gray} style={styles.rowIcon} />
            <View>
              <Text style={styles.detailLabel}>Vehicle Assigned</Text>
              <Text style={styles.detailValue}>Toyota Prius • WP CAR-1234</Text>
            </View>
          </View>

          <View style={styles.detailDivider} />

          <View style={styles.detailRow}>
            <Ionicons name="star-outline" size={20} color={Colors.gray} style={styles.rowIcon} />
            <View>
              <Text style={styles.detailLabel}>Rating</Text>
              <Text style={styles.detailValue}>{driverProfile.rating} / 5.0</Text>
            </View>
          </View>

          <View style={styles.detailDivider} />

          <View style={styles.detailRow}>
            <Ionicons name="call-outline" size={20} color={Colors.gray} style={styles.rowIcon} />
            <View>
              <Text style={styles.detailLabel}>Phone Number</Text>
              <Text style={styles.detailValue}>+94 77 123 4567</Text>
            </View>
          </View>

          <View style={styles.detailDivider} />

          <View style={styles.detailRow}>
            <Ionicons name="mail-outline" size={20} color={Colors.gray} style={styles.rowIcon} />
            <View>
              <Text style={styles.detailLabel}>Email</Text>
              <Text style={styles.detailValue}>amara@autosphere.com</Text>
            </View>
          </View>
        </Card>

        {/* Quick Actions */}
        <Card style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <Pressable style={styles.actionRow} onPress={() => {}}>
            <View style={styles.actionLeft}>
              <Ionicons name="create-outline" size={20} color={Colors.primary} style={styles.rowIcon} />
              <Text style={styles.actionLabel}>Edit Profile</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={Colors.gray} />
          </Pressable>

          <View style={styles.detailDivider} />

          <Pressable style={styles.actionRow} onPress={() => {}}>
            <View style={styles.actionLeft}>
              <Ionicons name="information-circle-outline" size={20} color={Colors.primary} style={styles.rowIcon} />
              <Text style={styles.actionLabel}>Vehicle Information</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={Colors.gray} />
          </Pressable>

          <View style={styles.detailDivider} />

          <Pressable style={styles.actionRow} onPress={() => {}}>
            <View style={styles.actionLeft}>
              <Ionicons name="document-text-outline" size={20} color={Colors.primary} style={styles.rowIcon} />
              <Text style={styles.actionLabel}>Documents</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={Colors.gray} />
          </Pressable>

          <View style={styles.detailDivider} />

          <Pressable style={styles.actionRow} onPress={() => {}}>
            <View style={styles.actionLeft}>
              <Ionicons name="help-circle-outline" size={20} color={Colors.primary} style={styles.rowIcon} />
              <Text style={styles.actionLabel}>Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={Colors.gray} />
          </Pressable>
        </Card>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <Button
            title="Log Out"
            variant="danger"
            onPress={handleLogout}
            style={styles.logoutButton}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 0,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl * 2,
  },
  avatarCard: {
    marginBottom: Spacing.md,
    padding: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.white,
  },
  profileMeta: {
    flex: 1,
  },
  profileName: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '700',
    color: Colors.black,
    marginBottom: 2,
  },
  profileRole: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '700',
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  memberSince: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  statBox: {
    flex: 1,
    padding: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
  },
  statValue: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: '700',
    color: Colors.black,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '600',
    color: Colors.gray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  detailsCard: {
    marginBottom: Spacing.md,
    padding: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.gray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionLabel: {
    fontSize: Typography.fontSize.md,
    color: Colors.black,
    fontWeight: '600',
  },
  rowIcon: {
    marginRight: Spacing.md,
  },
  detailLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    fontWeight: '600',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: Typography.fontSize.md,
    color: Colors.black,
    fontWeight: '600',
  },
  detailDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: Spacing.md,
  },
  logoutContainer: {
    marginTop: Spacing.lg,
  },
  logoutButton: {
    borderRadius: Radius.lg,
    height: 56,
  },
});
