import { StyleSheet } from 'react-native';

import { Radius, Spacing, Typography } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.20)',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.regular,
    color: '#111827',
    height: Spacing.hero,
    paddingVertical: 0,
    textAlignVertical: 'center',
  },
});
