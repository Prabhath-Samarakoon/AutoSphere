import { StyleSheet } from 'react-native';

import { Colors, Spacing, Typography, Radius } from '../../theme';

export const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.round,
    paddingHorizontal: Spacing.lg,
    height: 56,
  },
  pressed: {
    opacity: 0.85,
  },
  primary: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  secondary: {
    backgroundColor: Colors.secondary,
  },
  outline: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  danger: {
    backgroundColor: Colors.danger,
  },
  disabled: {
    backgroundColor: Colors.grayLight,
  },
  text: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semiBold,
  },
  primaryText: {
    color: Colors.white,
  },
  secondaryText: {
    color: Colors.white,
  },
  outlineText: {
    color: Colors.primary,
  },
  dangerText: {
    color: Colors.white,
  },
  disabledText: {
    color: '#374151',
    fontWeight: '700',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginLeft: Spacing.sm,
  },
});

export const variantStyles = {
  primary: {
    button: styles.primary,
    text: styles.primaryText,
  },
  secondary: {
    button: styles.secondary,
    text: styles.secondaryText,
  },
  outline: {
    button: styles.outline,
    text: styles.outlineText,
  },
  danger: {
    button: styles.danger,
    text: styles.dangerText,
  },
  disabled: {
    button: styles.disabled,
    text: styles.disabledText,
  },
};
