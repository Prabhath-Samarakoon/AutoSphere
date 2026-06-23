import { StyleSheet, Platform } from 'react-native';

import { Colors, Spacing, Typography, Radius, Shadows } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: 120, // Space for the absolute button
  },
  
  // Hero Section
  heroSection: {
    alignItems: 'center',
    marginBottom: Spacing.xl + Spacing.md,
  },
  heroIconContainer: {
    width: 96,
    height: 96,
    borderRadius: Radius.round,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  heroTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.xs,
  },
  heroSubtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.gray,
  },

  // Driver Card
  driverCard: {
    marginBottom: Spacing.xl,
    position: 'relative',
    ...Shadows.medium,
  },
  driverContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatar: {
    width: 72,
    height: 72,
    borderRadius: Radius.round,
    backgroundColor: Colors.grayLight,
    marginRight: Spacing.md,
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  driverInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  driverNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  driverName: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  ratingBadge: {
    position: 'absolute',
    top: -Spacing.sm,
    right: -Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.round,
    ...Shadows.small,
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  ratingText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: '#D97706',
    marginLeft: 4,
  },
  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  vehicleText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray,
    marginLeft: 4,
  },
  plateContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  plateText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    letterSpacing: 0.5,
  },

  // Trip Details Card
  tripCard: {
    marginBottom: Spacing.xl,
    ...Shadows.medium,
  },
  cardTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#F1F5F9', // Slightly darker than background for contrast
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginHorizontal: Spacing.xs,
    alignItems: 'center',
    ...Shadows.small,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statIconContainer: {
    width: 32,
    height: 32,
    borderRadius: Radius.round,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.xxs,
  },
  statLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  locationContainer: {
    paddingTop: Spacing.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  locationIconContainer: {
    width: 24,
    alignItems: 'center',
    marginRight: Spacing.md,
    marginTop: 4,
  },
  locationDot: {
    width: 14,
    height: 14,
    borderRadius: Radius.round,
    borderWidth: 4,
    backgroundColor: Colors.white,
  },
  pickupDot: {
    borderColor: Colors.success,
  },
  destinationDot: {
    borderColor: Colors.danger,
  },
  locationLine: {
    width: 2,
    height: 38,
    backgroundColor: '#CBD5E1',
    position: 'absolute',
    top: 18,
    left: 11,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  locationValue: {
    fontSize: Typography.fontSize.md,
    color: Colors.black,
    fontWeight: Typography.fontWeight.semiBold,
  },

  // Payment Card
  paymentCard: {
    marginBottom: Spacing.xl,
    ...Shadows.medium,
  },
  paymentBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.sm,
    marginBottom: Spacing.sm,
    alignSelf: 'flex-start',
  },
  paymentBadgeText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.success,
    marginLeft: Spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: Spacing.sm,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  totalValue: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },

  // Fixed Bottom Button
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.xl,
    paddingBottom: Platform.OS === 'ios' ? 40 : Spacing.xl,
    backgroundColor: 'rgba(248, 250, 252, 0.95)',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    ...Shadows.large,
  },
  rateButton: {
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: Radius.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.medium,
  },
  rateButtonText: {
    color: Colors.white,
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    marginLeft: Spacing.sm,
  },
});
