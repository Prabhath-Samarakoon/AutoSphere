import { StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../../theme';

export const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.round,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semiBold,
  },
  successBadge: {
    backgroundColor: Colors.success + '20',
  },
  successText: {
    color: Colors.success,
  },
  warningBadge: {
    backgroundColor: Colors.warning + '20',
  },
  warningText: {
    color: Colors.warning,
  },
  dangerBadge: {
    backgroundColor: Colors.danger + '20',
  },
  dangerText: {
    color: Colors.danger,
  },
  defaultBadge: {
    backgroundColor: Colors.grayLight,
  },
  defaultText: {
    color: Colors.gray,
  },
});
