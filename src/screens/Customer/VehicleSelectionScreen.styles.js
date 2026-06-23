import { StyleSheet } from 'react-native';
import { Colors, Spacing, Typography } from '../../theme';

export const styles = StyleSheet.create({
  screen: {
    padding: 0,
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  customHeader: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    marginBottom: Spacing.md,
    backgroundColor: '#FFFFFF',
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  backButton: {
    padding: Spacing.xs,
    marginLeft: -Spacing.xs,
  },
  headerContentRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: Typography.fontWeight.bold,
    color: '#0D1117',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.gray,
    fontWeight: Typography.fontWeight.regular,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  footer: {
    padding: Spacing.xl,
    paddingTop: Spacing.lg,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  infoBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.xs,
    backgroundColor: '#F8FAFC',
    paddingVertical: Spacing.md,
    borderRadius: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: Typography.fontSize.xs,
    color: '#4B5563',
    marginLeft: 6,
    fontWeight: Typography.fontWeight.medium,
  },
  continueButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 16,
  },
});
