import { StyleSheet } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 70,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: Radius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
    backgroundColor: '#F3F4F6',
  },
  label: {
    fontSize: Typography.fontSize.sm,
    color: Colors.black,
    fontWeight: Typography.fontWeight.medium,
    textAlign: 'center',
  },
});
