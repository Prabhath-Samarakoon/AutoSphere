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
    paddingBottom: Spacing.huge + Spacing.xl, // extra padding for bottom button
  },
  successBanner: {
    backgroundColor: '#DCFCE7',
    borderRadius: Radius.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  successTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  successTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.success,
    marginLeft: Spacing.xs,
    marginRight: Spacing.xs,
  },
  successSubtitle: {
    fontSize: Typography.fontSize.xs,
    color: '#166534',
    textAlign: 'center',
  },
  etaSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  etaCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    alignItems: 'center',
    ...Shadows.small,
  },
  etaCardLeft: {
    marginRight: Spacing.sm,
  },
  etaCardRight: {
    marginLeft: Spacing.sm,
  },
  etaValue: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
    marginTop: Spacing.xs,
  },
  etaLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    marginTop: 2,
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.small,
  },
  statBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: Colors.grayLight,
    height: 40,
    alignSelf: 'center',
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  statValueText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginLeft: 4,
  },
  statLabelText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.lg,
  },
  vehicleInfoCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.small,
  },
  vehicleInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.grayLight,
  },
  vehicleInfoRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  vehicleInfoLabel: {
    fontSize: Typography.fontSize.md,
    color: '#9CA3AF', // Lighter grey
  },
  vehicleInfoValue: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg + 16, // Extra safe area padding
    backgroundColor: Colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.grayLight,
    ...Shadows.medium, // Soft shadow for bottom CTA
  },
  trackButton: {
    width: '100%',
    ...Shadows.small,
  },
});
