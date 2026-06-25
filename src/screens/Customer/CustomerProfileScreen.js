import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/Screen/Screen';
import Header from '../../components/Header/Header';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import { Colors, Spacing, Radius, Typography } from '../../theme';

export default function CustomerProfileScreen({ navigation }) {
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
        title="Profile"
        showBack={true}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Card Header */}
        <Card style={styles.avatarCard}>
          <View style={styles.avatarRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>P</Text>
            </View>
            <View style={styles.profileMeta}>
              <Text style={styles.profileName}>Prabhath Samarakoon</Text>
              <Text style={styles.profileRole}>Premium Rider</Text>
              <Text style={styles.memberSince}>Member since January 2026</Text>
            </View>
          </View>
        </Card>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <Card style={styles.statBox}>
            <Text style={styles.statValue}>48</Text>
            <Text style={styles.statLabel}>Trips</Text>
          </Card>
          <Card style={styles.statBox}>
            <View style={styles.ratingRow}>
              <Text style={styles.statValue}>4.9</Text>
              <Ionicons name="star" size={16} color="#FACC15" style={styles.starIcon} />
            </View>
            <Text style={styles.statLabel}>Rating</Text>
          </Card>
        </View>

        {/* Profile Details section */}
        <Card style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <View style={styles.detailRow}>
            <Ionicons name="mail-outline" size={20} color={Colors.gray} style={styles.rowIcon} />
            <View>
              <Text style={styles.detailLabel}>Email</Text>
              <Text style={styles.detailValue}>prabhath@example.com</Text>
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
        </Card>

        {/* Payment Methods */}
        <Card style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Payment Settings</Text>
          <View style={styles.detailRow}>
            <Ionicons name="card-outline" size={20} color={Colors.success} style={styles.rowIcon} />
            <View style={styles.paymentContainer}>
              <View>
                <Text style={styles.detailLabel}>Default Payment</Text>
                <Text style={styles.detailValue}>Visa •••• 1234</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>DEFAULT</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Saved Places */}
        <Card style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Saved Locations</Text>
          
          <View style={styles.detailRow}>
            <Ionicons name="home-outline" size={20} color={Colors.primary} style={styles.rowIcon} />
            <View>
              <Text style={styles.detailLabel}>Home</Text>
              <Text style={styles.detailValue}>Nugegoda, Colombo</Text>
            </View>
          </View>

          <View style={styles.detailDivider} />

          <View style={styles.detailRow}>
            <Ionicons name="briefcase-outline" size={20} color={Colors.info} style={styles.rowIcon} />
            <View>
              <Text style={styles.detailLabel}>Work</Text>
              <Text style={styles.detailValue}>Fort, Colombo 01</Text>
            </View>
          </View>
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
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    marginLeft: 4,
    marginBottom: 2,
  },
  detailsCard: {
    marginBottom: Spacing.md,
    padding: Spacing.lg,
    backgroundColor: Colors.white,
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
  paymentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  badge: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  badgeText: {
    fontSize: Typography.fontSize.xs - 2,
    fontWeight: '700',
    color: Colors.success,
  },
  logoutContainer: {
    marginTop: Spacing.lg,
  },
  logoutButton: {
    borderRadius: Radius.lg,
    height: 56,
  },
});
