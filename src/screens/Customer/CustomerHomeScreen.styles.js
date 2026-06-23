import { StyleSheet, Platform, Dimensions } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../../theme';

const { width: W } = Dimensions.get('window');
const TILE_SIZE = (W - Spacing.xl * 2 - Spacing.md) / 2.5; // Wider cards for horizontal scroll

// ─── Shadows ──────────────────────────────────────────────────────────────────

const cardShadow = {
  shadowColor: '#0D1117',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.07,
  shadowRadius: 12,
  elevation: 4,
};

const deepShadow = {
  shadowColor: '#F97316',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.28,
  shadowRadius: 20,
  elevation: 12,
};

const subtleShadow = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 6,
  elevation: 2,
};

// ─── StyleSheet ───────────────────────────────────────────────────────────────

export const styles = StyleSheet.create({

  // ── Root ────────────────────────────────────────────────────────────────────
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  // ── Hero Section ────────────────────────────────────────────────────────────
  hero: {
    backgroundColor: Colors.secondary,          // #0D1117 dark
    paddingBottom: 28,
    overflow: 'hidden',
  },
  heroBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0D1117',
  },
  // Decorative accent orbs
  heroCircle1: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(249,115,22,0.12)',
    top: -60,
    right: -50,
  },
  heroCircle2: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(249,115,22,0.06)',
    top: 80,
    left: -30,
  },
  heroSafeArea: {
    paddingHorizontal: Spacing.xl,
  },

  // Top row
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  heroGreeting: {
    flex: 1,
  },
  heroGreetText: {
    fontSize: Typography.fontSize.sm,
    color: 'rgba(255,255,255,0.55)',
    fontWeight: Typography.fontWeight.medium,
    letterSpacing: 0.2,
  },
  heroUserName: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    color: '#FFFFFF',
    marginTop: 3,
    letterSpacing: -0.5,
  },
  heroActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  heroIconBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.round,
    backgroundColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  notifBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    borderWidth: 1.5,
    borderColor: Colors.secondary,
  },
  heroAvatar: {
    width: 40,
    height: 40,
    borderRadius: Radius.round,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(249,115,22,0.4)',
  },
  heroAvatarText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    color: '#FFF',
  },

  // Location pill
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: Radius.round,
    paddingVertical: 9,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    gap: Spacing.sm,
  },
  pulseDotWrapper: {
    width: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseDotRing: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.primary,
  },
  pulseDotCore: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  locationPillText: {
    flex: 1,
  },
  locationPillLabel: {
    fontSize: 9,
    fontWeight: Typography.fontWeight.bold,
    color: 'rgba(255,255,255,0.40)',
    letterSpacing: 1.2,
    marginBottom: 1,
  },
  locationPillValue: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semiBold,
    color: '#FFFFFF',
  },
  locationPillChevron: {
    padding: 4,
  },

  // Search bar
  searchBarWrap: {
    marginBottom: 4,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xxl,
    paddingVertical: Platform.OS === 'ios' ? 14 : 13,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'space-between',
    ...deepShadow,
  },
  searchBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  searchBarText: {
    fontSize: Typography.fontSize.md,
    color: '#9CA3AF',
    fontWeight: Typography.fontWeight.medium,
  },
  searchBarBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: Radius.round,
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    gap: 3,
  },
  searchBarBadgeText: {
    fontSize: 10,
    fontWeight: Typography.fontWeight.bold,
    color: '#FFF',
    letterSpacing: 0.5,
  },

  // ── Body ────────────────────────────────────────────────────────────────────
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.section,
    paddingBottom: 120,                          // space for FAB
  },

  // ── Section Header ──────────────────────────────────────────────────────────
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: '#111827',
    letterSpacing: -0.3,
  },
  sectionAction: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.primary,
  },

  // ── Quick Destinations ──────────────────────────────────────────────────────
  quickDestList: {
    gap: Spacing.sm,
    marginBottom: Spacing.section,
  },
  quickDestCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    ...cardShadow,
  },
  quickDestIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(249,115,22,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickDestText: {
    flex: 1,
  },
  quickDestLabel: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: '#111827',
  },
  quickDestAddress: {
    fontSize: Typography.fontSize.xs,
    color: '#9CA3AF',
    marginTop: 2,
  },

  // ── Fleet Services Scroll ───────────────────────────────────────────────────
  fleetScrollView: {
    marginHorizontal: -Spacing.xl,
  },
  fleetListContainer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.section,
    gap: Spacing.md,
  },
  fleetTile: {
    width: TILE_SIZE,
    backgroundColor: Colors.white,
    borderRadius: Radius.xxl,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    ...cardShadow,
  },
  fleetTileIconWrap: {
    width: 52,
    height: 52,
    borderRadius: Radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  fleetTileLabel: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    color: '#111827',
    marginBottom: 4,
    textAlign: 'center',
  },
  fleetTileSublabel: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.medium,
    color: '#6B7280',
    textAlign: 'center',
  },

  // ── Promo Banner ────────────────────────────────────────────────────────────
  promoBanner: {
    backgroundColor: '#FFF7ED',
    borderRadius: Radius.xxl,
    padding: Spacing.xl,
    marginBottom: Spacing.section,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(249,115,22,0.18)',
    ...cardShadow,
  },
  promoGlow: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(249,115,22,0.07)',
    top: -60,
    right: -40,
  },
  promoContent: {
    flex: 1,
  },
  promoTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.sm,
  },
  promoTagText: {
    fontSize: 9,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
    letterSpacing: 1.2,
  },
  promoTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: '#111827',
    letterSpacing: -0.3,
    marginBottom: 4,
    lineHeight: 22,
  },
  promoSubtitle: {
    fontSize: Typography.fontSize.xs,
    color: '#6B7280',
    marginBottom: Spacing.sm,
  },
  promoFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  promoExpiry: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.primary,
  },
  promoIllustration: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 72,
  },
  promoPercentWrap: {
    position: 'absolute',
    alignItems: 'center',
  },
  promoPercent: {
    fontSize: 18,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
    lineHeight: 20,
  },
  promoOff: {
    fontSize: 9,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
    letterSpacing: 1,
  },
  promoCloseBtn: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(0,0,0,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ── Insight Card ────────────────────────────────────────────────────────────
  insightCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xxl,
    marginBottom: Spacing.section,
    overflow: 'hidden',
    ...cardShadow,
  },
  insightRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  insightStat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  insightStatIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#3B82F615',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  insightStatValue: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: '#111827',
    letterSpacing: -0.5,
  },
  insightStatLabel: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: Typography.fontWeight.medium,
    marginTop: 3,
    textAlign: 'center',
  },

  // ── Recent Trips ────────────────────────────────────────────────────────────
  recentList: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xxl,
    overflow: 'hidden',
    marginBottom: Spacing.section,
    ...cardShadow,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
    gap: Spacing.md,
  },
  recentIconWrap: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentInfo: {
    flex: 1,
  },
  recentDestination: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semiBold,
    color: '#111827',
  },
  recentDate: {
    fontSize: Typography.fontSize.xs,
    color: '#9CA3AF',
    marginTop: 2,
  },
  recentRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  recentAmount: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: '#111827',
  },
  recentStars: {
    flexDirection: 'row',
    gap: 1,
  },

  // ── Safety Strip ────────────────────────────────────────────────────────────
  safetyStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.section,
    ...subtleShadow,
  },
  safetyItem: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  safetyText: {
    fontSize: 10,
    fontWeight: Typography.fontWeight.semiBold,
    color: '#374151',
    textAlign: 'center',
  },
  safetyDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#F3F4F6',
  },

  // ── Floating Action Button ──────────────────────────────────────────────────
  fabWrap: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 32 : 24,
    left: Spacing.xl,
    right: Spacing.xl,
  },
  fab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: Radius.xxl,
    paddingVertical: 17,
    paddingHorizontal: Spacing.xl,
    ...deepShadow,
  },
  fabText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    color: '#FFF',
    letterSpacing: -0.2,
    flex: 1,
  },
  fabChevronWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ── Spacer ──────────────────────────────────────────────────────────────────
  bottomSpacer: {
    height: 8,
  },
});
