import { StyleSheet } from 'react-native';
import { Colors, Spacing, Typography, Shadows } from '../../theme';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
  },
  heroSection: {
    alignItems: 'center',
    marginTop: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  heroLogoContainer: {
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: 24,
    ...Shadows.small,
    marginBottom: Spacing.md,
  },
  heroTitle: {
    ...Typography.h1,
    fontSize: 28,
    fontWeight: '700',
    color: Colors.black,
    letterSpacing: 0.5,
  },
  heroSubtitle: {
    ...Typography.bodyMedium,
    color: Colors.gray,
    fontWeight: '500',
    marginTop: Spacing.xs,
  },
  titleSection: {
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.xs,
  },
  sectionTitle: {
    ...Typography.h2,
    fontSize: 22,
    color: Colors.black,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  sectionSubtitle: {
    ...Typography.bodyMedium,
    color: Colors.gray,
    lineHeight: 20,
  },
  cardsContainer: {
    width: '100%',
    marginBottom: Spacing.xxl,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    ...Shadows.small,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.5)', // Subtle gray border
  },
  cardIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTextContainer: {
    flex: 1,
    marginLeft: Spacing.lg,
  },
  cardTitle: {
    ...Typography.h3,
    fontSize: 16,
    color: Colors.black,
    fontWeight: '700',
    marginBottom: 2,
  },
  cardDescription: {
    ...Typography.bodySmall,
    fontSize: 13,
    color: Colors.gray,
    lineHeight: 18,
  },
  cardChevron: {
    marginLeft: Spacing.sm,
  },
  footerContainer: {
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9', // Subtle gray-blue badge BG
    paddingVertical: 6,
    paddingHorizontal: Spacing.md,
    borderRadius: 99,
    marginBottom: Spacing.sm,
  },
  badgeText: {
    ...Typography.bodySmall,
    color: Colors.gray,
    fontWeight: '700',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  badgeSubText: {
    ...Typography.bodySmall,
    color: Colors.gray,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: Spacing.lg,
  },
  footerText: {
    ...Typography.bodySmall,
    color: Colors.gray,
    opacity: 0.7,
    fontSize: 11,
  },
});
