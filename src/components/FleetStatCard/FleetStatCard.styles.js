import { StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../../theme';

// Premium soft shadow system matching customer module
const cardShadow = {
  shadowColor: '#0D1117',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.05,
  shadowRadius: 12,
  elevation: 3,
};

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl, // 20px radius system consistency
    padding: Spacing.xl, // Increased internal padding (20px)
    flex: 1,
    minWidth: 150,
    ...cardShadow,
  },
  containerDark: {
    backgroundColor: Colors.secondary,
    ...cardShadow,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md + 2, // Space so value (e.g. 48) does not sit close to top
  },
  label: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    fontWeight: '600', // Card titles weight 600
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  labelDark: {
    color: Colors.grayLight,
    opacity: 0.8,
  },
  iconContainer: {
    width: 38, // Slightly larger icon circle for premium feel
    height: 38,
    borderRadius: Radius.md,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainerDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  value: {
    fontSize: 28, // Slightly larger metric value
    fontWeight: '700', // Metric values weight 700
    color: Colors.black,
    marginBottom: Spacing.md, // Spacing below value
  },
  valueDark: {
    color: Colors.white,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2, // Extra breathing room
  },
  trendIcon: {
    marginRight: 4, // Spacing between icon and percentage text
  },
  trendText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '700',
  },
  trendLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
    fontWeight: '500',
    marginLeft: 4, // Breathing room for trend label
  },
  trendLabelDark: {
    color: Colors.grayLight,
    opacity: 0.6,
  },
});
