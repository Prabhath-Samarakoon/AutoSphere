import { StyleSheet } from 'react-native';
import { Colors, Spacing, Typography, Radius, Shadows } from '../../theme';

export const styles = StyleSheet.create({
  screen: {
    padding: 0,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.huge,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    paddingTop: Spacing.xxl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.round,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.small,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.black,
    marginRight: 40, // offset for centering with back button
  },
  heroSection: {
    alignItems: 'center',
    marginVertical: Spacing.section,
  },
  heroTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginTop: Spacing.lg,
  },
  heroSubtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray,
    textAlign: 'center',
    marginTop: Spacing.xs,
    paddingHorizontal: Spacing.xl,
    lineHeight: 20,
  },
  timelineSection: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginVertical: Spacing.md,
    ...Shadows.small,
  },
  summaryCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginVertical: Spacing.md,
    ...Shadows.small,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.grayLight,
  },
  vehicleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleIconContainer: {
    width: 40,
    height: 40,
    borderRadius: Radius.round,
    backgroundColor: '#FFF7ED', // very light orange
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  vehicleName: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.black,
  },
  fareText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xs,
  },
  routeTextContainer: {
    marginLeft: Spacing.md,
  },
  routeLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
  },
  routeValue: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.black,
    marginTop: 2,
  },
  routeLineContainer: {
    marginLeft: 11,
    width: 2,
    height: 16,
    backgroundColor: Colors.grayLight,
    marginVertical: 4,
  },
  bottomInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.section,
    paddingHorizontal: Spacing.xl,
  },
  bottomInfoText: {
    marginLeft: Spacing.sm,
    fontSize: Typography.fontSize.sm,
    color: Colors.gray,
    textAlign: 'center',
  },
});
