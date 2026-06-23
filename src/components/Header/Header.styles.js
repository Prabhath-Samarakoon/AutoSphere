import { StyleSheet } from 'react-native';

import { Colors, Spacing, Typography } from '../../theme';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.grayLight,
  },
  backButton: {
    position: 'absolute',
    left: Spacing.lg,
    zIndex: 1,
    padding: Spacing.xs,
  },
  titleContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.huge,
  },
  title: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.secondary,
  },
  subtitle: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    marginTop: 2,
    fontWeight: Typography.fontWeight.regular,
  },
});
