import { StyleSheet, Platform } from 'react-native';

import { Colors, Radius, Spacing, Shadows, Typography } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Slate 900 (Dark background matching dark map)
  },
  mapContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  mapImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  svgOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  
  // Floating Header Controls
  floatingHeader: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    left: Spacing.xl,
    right: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: Radius.round,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.medium,
  },
  headerInfoCard: {
    flex: 1,
    marginLeft: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Shadows.medium,
  },
  headerInfoTitle: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.gray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  headerInfoValue: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    marginTop: 2,
  },
  
  // Floating Actions
  floatingActionContainer: {
    position: 'absolute',
    right: Spacing.xl,
    bottom: '39%', // Positions right above the expanded bottom sheet
    zIndex: 10,
    alignItems: 'center',
  },
  floatBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.round,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    ...Shadows.medium,
  },

  // Map elements absolute positioning container
  markerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  // Completion Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
    width: 64,
    height: 64,
    borderRadius: Radius.round,
    backgroundColor: Colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    ...Shadows.medium,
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
    marginBottom: Spacing.xl,
    lineHeight: 22,
  },
  modalButton: {
    width: '100%',
    height: 56,
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.medium,
  },
  modalButtonText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
  },
  cancelModalButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  keepRideButton: {
    flex: 1,
    marginRight: Spacing.sm,
    backgroundColor: Colors.primary,
  },
  cancelRideButton: {
    flex: 1,
    marginLeft: Spacing.sm,
    backgroundColor: 'rgba(239, 68, 68, 0.1)', // Light danger red
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    elevation: 0,
    shadowOpacity: 0,
  },
  cancelRideButtonText: {
    color: Colors.danger,
  },
});
