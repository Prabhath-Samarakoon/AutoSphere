import { StyleSheet } from 'react-native';

import { Colors, Radius, Spacing, Typography } from '../../theme';

export const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    minHeight: Spacing.hero,
  },
  primary: {
    backgroundColor: Colors.primary,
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
    color: Colors.gray,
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
