import { StyleSheet } from 'react-native';

import { Colors, Radius, Shadows } from '../../theme';

export const styles = StyleSheet.create({
  outerContainer: {
    position: 'absolute',
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: Radius.round,
    backgroundColor: 'rgba(249, 115, 22, 0.25)', // Primary orange with opacity
    ...Shadows.medium,
    elevation: 4,
  },
  markerContainer: {
    width: 36,
    height: 36,
    borderRadius: Radius.round,
    backgroundColor: Colors.white,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.medium,
    elevation: 5,
  },
  driverMarker: {
    borderColor: Colors.primary,
  },
  driverIcon: {
    color: Colors.primary,
  },
  pickupMarker: {
    borderColor: Colors.success,
  },
  pickupIcon: {
    color: Colors.success,
  },
  destinationMarker: {
    borderColor: Colors.danger,
  },
  destinationIcon: {
    color: Colors.danger,
  },
});
