import { StyleSheet } from 'react-native';
import { Colors, Spacing, Radius, Shadows, Typography } from '../../theme';

const baseCard = {
  borderRadius: Radius.xl,
  padding: Spacing.xl,
  marginBottom: Spacing.xl,
  backgroundColor: Colors.white,
  ...Shadows.medium,
};

export const styles = StyleSheet.create({
  screen: {
    padding: 0,
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
  },
  // Hero Summary Card
  summaryCard: {
    ...baseCard,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  routeTextContainer: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  routeLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    fontWeight: Typography.fontWeight.medium,
    marginBottom: 4,
  },
  routeValue: {
    fontSize: Typography.fontSize.lg,
    color: Colors.black,
    fontWeight: Typography.fontWeight.bold,
  },
  routeDividerContainer: {
    width: 24,
    alignItems: 'center',
    marginVertical: Spacing.xs,
  },
  routeLine: {
    width: 2,
    height: 32,
    backgroundColor: Colors.grayLight,
  },
  // Vehicle Card
  vehicleCard: {
    ...baseCard,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  vehicleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleIconContainer: {
    width: 48,
    height: 48,
    borderRadius: Radius.round,
    backgroundColor: 'rgba(249, 115, 22, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  vehicleDetails: {
    justifyContent: 'center',
  },
  vehicleName: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: 4,
  },
  vehicleMeta: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray,
  },
  etaBadge: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.round,
    ...Shadows.small,
  },
  etaBadgeLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 10,
    fontWeight: Typography.fontWeight.medium,
    textAlign: 'center',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  etaBadgeText: {
    color: Colors.white,
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    textAlign: 'center',
  },
  // Stats Card
  statsCard: {
    ...baseCard,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statBlock: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    marginBottom: 8,
    fontWeight: Typography.fontWeight.medium,
  },
  statValue: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  statDivider: {
    width: 1,
    height: 48,
    backgroundColor: Colors.grayLight,
    opacity: 0.6,
  },
  // Fare Breakdown
  breakdownCard: {
    ...baseCard,
    paddingVertical: Spacing.lg,
  },
  breakdownTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.grayLight,
    marginVertical: Spacing.sm,
    opacity: 0.6,
  },
  // Payment Card
  paymentCard: {
    ...baseCard,
    marginBottom: Spacing.xxl,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginLeft: Spacing.md,
  },
  defaultBadge: {
    backgroundColor: 'rgba(249, 115, 22, 0.1)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Radius.round,
  },
  defaultBadgeText: {
    color: Colors.primary,
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.bold,
    textTransform: 'uppercase',
  },
  // Footer / Button
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  confirmButton: {
    width: '100%',
    borderRadius: Radius.xl,
    ...Shadows.medium,
  },
});
