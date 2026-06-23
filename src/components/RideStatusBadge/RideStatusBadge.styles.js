import { StyleSheet } from 'react-native';

import { Colors, Radius, Spacing, Shadows, Typography } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderRadius: Radius.round,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    ...Shadows.small,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: Radius.round,
    backgroundColor: Colors.primary,
    marginRight: Spacing.sm,
  },
  text: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.black,
    textTransform: 'uppercase',
  },
});
