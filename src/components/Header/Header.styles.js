import { StyleSheet } from 'react-native';

import { Colors, Spacing, Typography } from '../../theme';

export const styles = StyleSheet.create({
  header: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.grayLight,
  },
  title: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.secondary,
  },
});
