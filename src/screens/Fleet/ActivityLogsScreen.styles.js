import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
    ...Shadows.sm,
  },
  backButton: {
    padding: Spacing.xs,
    marginRight: Spacing.md,
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
  },
  headerSubtitle: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginTop: 2,
  },
  listContent: {
    padding: Spacing.lg,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  activityIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  activityInfo: {
    flex: 1,
    paddingRight: Spacing.sm,
  },
  activityTitle: {
    ...Typography.bodyMedium,
    fontWeight: '700',
    color: Colors.secondary,
  },
  activitySubtitle: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginTop: 2,
  },
  activityTime: {
    fontSize: 10,
    color: Colors.gray,
    fontWeight: '500',
  },
});
