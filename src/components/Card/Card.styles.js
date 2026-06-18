import { StyleSheet } from 'react-native';

import { Colors, Radius, Shadows, Spacing } from '../../theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    ...Shadows.small,
  },
});
