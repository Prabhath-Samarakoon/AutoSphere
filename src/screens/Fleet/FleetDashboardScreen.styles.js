import { StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../../theme';

// Premium, soft enterprise shadow system
const cardShadow = {
  shadowColor: '#0D1117',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.05,
  shadowRadius: 12,
  elevation: 3,
};

const buttonShadow = {
  shadowColor: '#0D1117',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.04,
  shadowRadius: 4,
  elevation: 1,
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 0,
  },
  scrollView: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 680,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl, // Consistent horizontal padding (20px)
    paddingBottom: Spacing.xxl * 2,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.lg, // Increased top spacing
    marginBottom: Spacing.xxl, // Increased space below the header
    paddingHorizontal: Spacing.xl, // Align header perfectly with screen content
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.grayLight,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 680,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: Typography.fontSize.xxl, // 24px
    fontWeight: '700', // Bold 700
    color: Colors.black,
  },
  headerSubtitle: {
    fontSize: Typography.fontSize.xs, // 12px
    color: Colors.gray,
    fontWeight: '600',
    marginTop: 4, // Spacing below title
    letterSpacing: 1.0, // Sleeker letter spacing
    textTransform: 'uppercase',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm - 2, // Perfectly aligned height
    borderRadius: Radius.md,
    ...buttonShadow,
  },
  logoutText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.primary,
    fontWeight: '700',
    marginLeft: 4,
  },

  /* Welcome Hero Card */
  welcomeCard: {
    backgroundColor: Colors.secondary,
    borderRadius: Radius.xl, // radius system consistency
    padding: Spacing.xxl, // Increased internal padding (24px)
    marginBottom: Spacing.xxl, // Breathing room below welcome card
    ...cardShadow,
  },
  welcomeContent: {
    flexDirection: 'column',
  },
  welcomeTitle: {
    fontSize: Typography.fontSize.xxl,
    color: Colors.white,
    fontWeight: '600', // Card title weight 600
    marginBottom: Spacing.sm, // Space between title & description
  },
  welcomeDescription: {
    fontSize: Typography.fontSize.sm,
    color: Colors.grayLight,
    lineHeight: 22,
    opacity: 0.85,
    marginBottom: Spacing.lg, // Space between description & footer
  },
  welcomeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  activeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.sm,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
    marginRight: 6,
  },
  activeTagText: {
    fontSize: Typography.fontSize.xs - 2, // 10px
    fontWeight: '700',
    color: Colors.success,
    letterSpacing: 0.5,
  },
  settingsButton: {
    width: 38,
    height: 38,
    borderRadius: Radius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* Sections */
  sectionTitle: {
    fontSize: Typography.fontSize.lg, // 18px
    fontWeight: '700', // Dashboard titles weight 700
    color: Colors.secondary,
    marginTop: Spacing.xxl, // Space before sections
    marginBottom: Spacing.md, // Bottom margin below title
  },

  /* Stats Grid */
  statsGrid: {
    marginBottom: Spacing.md,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
  },

  /* Quick Actions (3 Column Grid) */
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: Radius.xl, // 20px radius consistency
    padding: Spacing.xl, // Increased internal padding (20px)
    alignItems: 'flex-start',
    ...cardShadow,
  },
  actionIconCircle: {
    width: 48, // Increased icon container size
    height: 48,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg, // Icon spacing
  },
  actionCardTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '600', // Card titles weight 600
    color: Colors.secondary,
    marginBottom: Spacing.xs, // Title spacing
  },
  actionCardDesc: {
    fontSize: Typography.fontSize.xs, // 12px instead of 10px
    color: Colors.gray,
    lineHeight: 18, // Improved line spacing
    marginBottom: Spacing.lg, // Description spacing
    flex: 1,
  },
  actionCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 'auto', // Push to bottom
    paddingTop: Spacing.xs, // CTA spacing
  },
  actionLinkText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '700',
    color: Colors.primary,
    marginRight: 4,
  },

  /* Recent Activity */
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xxl, // Space before recent activity
    marginBottom: Spacing.md,
  },
  viewAllText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.primary,
    fontWeight: '700',
  },
  activityContainer: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl, // 20px radius consistency
    overflow: 'hidden', // Clip items inside rounded corners
    ...cardShadow,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl, // Matches horizontal padding of screen/cards
    paddingVertical: Spacing.lg, // Increased vertical padding for target area
    borderBottomWidth: 1,
    borderBottomColor: Colors.grayLight,
  },
  activityIconWrapper: {
    width: 44, // Increased icon wrapper size
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.lg, // Spacing between icon and text
  },
  activityInfo: {
    flex: 1,
    paddingRight: Spacing.sm,
  },
  activityTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.secondary,
  },
  activitySubtitle: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    marginTop: 4, // Spacing below title
  },
  activityTime: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    fontWeight: '500',
    alignSelf: 'flex-start', // Top aligned vertically for better visual balance
    marginTop: 4,
  },
});
