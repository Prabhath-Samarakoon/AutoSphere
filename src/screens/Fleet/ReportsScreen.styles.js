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
  scrollContent: {
    padding: Spacing.lg,
    gap: Spacing.xl,
    paddingBottom: Spacing.xxl,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  metricCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    width: '47%',
    flexGrow: 1,
    ...Shadows.sm,
  },
  metricCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendText: {
    ...Typography.bodySmall,
    fontWeight: 'bold',
  },
  metricLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginBottom: 4,
  },
  metricValue: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
  },
  chartContainer: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    ...Shadows.sm,
  },
  chartTitle: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
  },
  chartSubtitle: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginTop: 2,
    marginBottom: Spacing.lg,
  },
  chartPlaceholder: {
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  chartLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
    paddingHorizontal: 10,
  },
  chartLabel: {
    fontSize: 10,
    color: Colors.gray,
    fontWeight: '500',
  },
  downloadsContainer: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    ...Shadows.sm,
    gap: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.xs,
  },
  downloadItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.background,
  },
  downloadLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Spacing.md,
  },
  downloadTexts: {
    flex: 1,
  },
  downloadName: {
    ...Typography.bodyMedium,
    fontWeight: '700',
    color: Colors.black,
  },
  downloadDesc: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginTop: 2,
  },
});
