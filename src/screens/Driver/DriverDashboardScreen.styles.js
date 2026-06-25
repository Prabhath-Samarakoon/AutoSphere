import { StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, Typography, Shadows } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xxl * 3,
  },
  
  /* Hero Card */
  heroCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    marginBottom: Spacing.xl,
    padding: Spacing.xl,
    ...Shadows.md,
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: Spacing.lg,
  },
  avatarOuter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  badgeOnline: { backgroundColor: Colors.success },
  badgeOffline: { backgroundColor: Colors.gray },
  heroInfo: {
    flex: 1,
  },
  driverName: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    ...Typography.bodyMedium,
    color: Colors.gray,
    marginLeft: 4,
    fontWeight: '500',
  },
  statusToggleContainer: {
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.md,
  },
  statusText: {
    ...Typography.bodySmall,
    fontWeight: 'bold',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  onlineText: { color: Colors.success },
  offlineText: { color: Colors.gray },

  /* Earnings Card */
  earningsCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
    ...Shadows.lg,
  },
  earningsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  earningsLabel: {
    ...Typography.bodyLarge,
    color: Colors.white,
    opacity: 0.9,
    fontWeight: '500',
  },
  earningsValue: {
    ...Typography.h1,
    fontSize: 40,
    fontWeight: 'bold',
    color: Colors.white,
  },

  /* Stats Grid */
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xxl,
    gap: Spacing.md,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  statBoxValue: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 4,
  },
  statBoxLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
    fontWeight: '500',
  },

  /* Recent Trips */
  sectionTitle: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.lg,
    marginLeft: Spacing.xs,
  },
  tripCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    marginBottom: Spacing.lg,
    padding: Spacing.xl,
    ...Shadows.sm,
  },
  tripHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  tripDate: {
    ...Typography.bodyMedium,
    color: Colors.gray,
    fontWeight: '500',
  },
  tripLocations: {
    marginLeft: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  locationNode: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationDivider: {
    width: 2,
    height: 20,
    backgroundColor: Colors.grayLight,
    marginLeft: 7,
    marginVertical: 4,
  },
  locationText: {
    ...Typography.bodyLarge,
    color: Colors.black,
    marginLeft: Spacing.lg,
    fontWeight: '500',
  },
  tripFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.grayLight,
    paddingTop: Spacing.lg,
  },
  tripFooterLabel: {
    ...Typography.bodyMedium,
    color: Colors.gray,
    fontWeight: '500',
  },
  tripFare: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  /* Empty State */
  emptyState: {
    padding: Spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    marginTop: Spacing.xl,
    ...Shadows.md,
  },
  emptyIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.grayLight + '50',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    ...Typography.bodyLarge,
    color: Colors.gray,
    textAlign: 'center',
    lineHeight: 24,
  },

  devButtonContainer: {
    marginBottom: Spacing.xxl,
  },
});
