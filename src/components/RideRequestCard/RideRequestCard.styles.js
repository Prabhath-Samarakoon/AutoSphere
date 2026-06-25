import { StyleSheet, Dimensions } from 'react-native';
import { Colors, Spacing, Typography, Radius, Shadows } from '../../theme';

export const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  fullScreenModalOverlay: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.xxl,
    width: '85%',
    alignItems: 'center',
    ...Shadows.lg,
  },
  modalIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    ...Shadows.md,
  },
  modalTitle: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.sm,
  },
  modalMessage: {
    ...Typography.bodyLarge,
    color: Colors.gray,
    textAlign: 'center',
    lineHeight: 24,
  },
  
  /* --- Premium Decline Screen Styles --- */
  premiumRejectOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.dark + 'E6', // Very dark translucent overlay
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowBackground: {
    position: 'absolute',
    width: Dimensions.get('window').width * 1.5,
    height: Dimensions.get('window').height * 1.5,
    backgroundColor: Colors.danger + '10', // subtle red/orange glow
    borderRadius: 1000,
  },
  premiumRejectContent: {
    width: '85%',
    alignItems: 'center',
    zIndex: 2,
  },
  declineIconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
    marginBottom: Spacing.xl,
  },
  declineGlow1: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.danger + '20',
  },
  declineGlow2: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.danger + '30',
  },
  declineIconInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
    ...Shadows.md,
  },
  declineTitle: {
    ...Typography.h1,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  declineSubtitle: {
    ...Typography.bodyLarge,
    color: Colors.grayLight,
    textAlign: 'center',
    marginBottom: Spacing.xxl,
  },
  declineStatusCard: {
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xxl,
    ...Shadows.lg,
  },
  declineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  declineRowLabel: {
    ...Typography.bodyMedium,
    color: Colors.gray,
    fontWeight: '500',
  },
  declineRowValue: {
    ...Typography.bodyLarge,
    color: Colors.black,
    fontWeight: 'bold',
  },
  declineDivider: {
    height: 1,
    backgroundColor: Colors.grayLight,
    marginVertical: Spacing.xs,
  },
  declineBadge: {
    backgroundColor: Colors.danger + '1A',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  declineBadgeText: {
    ...Typography.bodySmall,
    color: Colors.danger,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  returnIndicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  returnSvgWrapper: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  returnText: {
    ...Typography.bodyMedium,
    color: Colors.white,
    fontWeight: '600',
  },

  /* --- Normal Pending Card Styles --- */
  cardContainer: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl * 2, // Account for safe area
    ...Shadows.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  headerTitle: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
  },
  timerBadgeContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    position: 'absolute',
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
  },
  timerWarning: {
    color: Colors.danger,
  },
  passengerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: Radius.lg,
  },
  passengerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  passengerInfo: {
    flex: 1,
  },
  passengerLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
  },
  passengerName: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning + '1A',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  ratingValue: {
    ...Typography.bodySmall,
    fontWeight: 'bold',
    color: Colors.warning,
    marginLeft: 4,
  },
  detailsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  detailBox: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'flex-start',
  },
  fareHighlightBox: {
    backgroundColor: Colors.success + '1A',
    borderWidth: 1,
    borderColor: Colors.success + '40',
  },
  detailLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginTop: Spacing.sm,
    marginBottom: 2,
  },
  detailValue: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
  },
  locationContainer: {
    marginBottom: Spacing.xxl,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  locationIconContainer: {
    alignItems: 'center',
    width: 24,
    marginRight: Spacing.md,
  },
  locationDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.info,
    marginTop: 4,
  },
  locationSquare: {
    width: 12,
    height: 12,
    backgroundColor: Colors.success,
    marginTop: 4,
  },
  locationLine: {
    width: 2,
    height: 30,
    backgroundColor: Colors.grayLight,
    marginVertical: 4,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
  },
  locationValue: {
    ...Typography.bodyLarge,
    fontWeight: '600',
    color: Colors.black,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  rejectButton: {
    flex: 1,
    borderColor: Colors.grayLight,
  },
  rejectText: {
    color: Colors.gray,
  },
  acceptButtonWrapper: {
    flex: 2,
  },
  acceptButton: {
    width: '100%',
  }
});
