import { StyleSheet, Platform } from 'react-native';

import { Colors, Spacing, Typography, Radius, Shadows } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: Spacing.xl,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 120, // Space for the absolute button
  },
  
  // Header
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  closeButton: {
    padding: Spacing.xs,
  },
  
  // Hero Section
  heroSection: {
    alignItems: 'center',
    marginBottom: Spacing.xl + Spacing.md,
  },
  heroTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },
  heroSubtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.gray,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },

  // Driver Card
  driverCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl + Spacing.md,
    ...Shadows.medium,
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

  // Rating Stars
  ratingSection: {
    alignItems: 'center',
    marginBottom: Spacing.xl + Spacing.md,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  starButton: {
    marginHorizontal: Spacing.sm,
  },

  // Quick Tags
  tagsSection: {
    marginBottom: Spacing.xl,
  },
  tagsTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.black,
    marginBottom: Spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagChip: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.round,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Shadows.small,
  },
  tagChipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tagText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray,
    fontWeight: Typography.fontWeight.semiBold,
  },
  tagTextSelected: {
    color: Colors.white,
  },

  // Feedback Input
  commentSection: {
    marginBottom: Spacing.xl,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  commentLabel: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.black,
  },
  charCount: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
  },
  commentInput: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    height: 120,
    fontSize: Typography.fontSize.md,
    color: Colors.black,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Shadows.small,
  },

  // Sticky Submit Button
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
  submitButton: {
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: Radius.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.medium,
  },
  submitButtonDisabled: {
    backgroundColor: '#CBD5E1', // Gray-400
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    marginLeft: Spacing.sm,
  },

  // Success Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    ...Shadows.large,
  },
  modalIconContainer: {
    width: 88,
    height: 88,
    borderRadius: Radius.round,
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginBottom: Spacing.sm,
  },
  modalMessage: {
    fontSize: Typography.fontSize.md,
    color: Colors.gray,
    textAlign: 'center',
    lineHeight: 22,
  },
});
