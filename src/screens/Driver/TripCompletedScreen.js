import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming, 
  withDelay, 
  Easing 
} from 'react-native-reanimated';
import Screen from '../../components/Screen/Screen';
import Button from '../../components/Button/Button';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../theme';

export default function TripCompletedScreen({ route }) {
  const navigation = useNavigation();
  
  const rideData = route.params?.rideData || {
    passengerName: 'Prabhath',
    pickup: 'High Level Road, Nugegoda',
    destination: 'Galle Face Green, Colombo',
    fare: 'Rs. 650',
    distance: '4.2 km',
    vehicleType: 'Car'
  };

  const iconScale = useSharedValue(0);
  const cardOpacity = useSharedValue(0);
  const cardTranslateY = useSharedValue(50);

  useEffect(() => {
    // Sequence animations
    iconScale.value = withSpring(1, { damping: 12, stiffness: 90 });
    cardOpacity.value = withDelay(300, withTiming(1, { duration: 500, easing: Easing.out(Easing.ease) }));
    cardTranslateY.value = withDelay(300, withTiming(0, { duration: 500, easing: Easing.out(Easing.ease) }));
  }, []);

  const animatedIconStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: iconScale.value }]
    };
  });

  const animatedCardStyle = useAnimatedStyle(() => {
    return {
      opacity: cardOpacity.value,
      transform: [{ translateY: cardTranslateY.value }]
    };
  });

  return (
    <Screen style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Success Header */}
        <View style={styles.headerArea}>
          <Animated.View style={[styles.successIconContainer, animatedIconStyle]}>
            <View style={styles.successCircle}>
              <Ionicons name="checkmark-sharp" size={48} color={Colors.white} />
            </View>
            <View style={styles.pulseRing1} />
            <View style={styles.pulseRing2} />
          </Animated.View>
          <Text style={styles.title}>Trip Completed!</Text>
          <Text style={styles.subtitle}>Excellent job.</Text>
        </View>

        {/* Earnings Card */}
        <Animated.View style={[styles.earningsCard, animatedCardStyle]}>
          <View style={styles.earningsHeader}>
            <Ionicons name="wallet-outline" size={24} color={Colors.white} />
            <Text style={styles.earningsLabel}>Fare Earned</Text>
          </View>
          <Text style={styles.earningsValue}>{rideData.fare}</Text>
          <View style={styles.earningsFooter}>
            <Text style={styles.earningsSubText}>Cash Payment</Text>
            <Ionicons name="cash-outline" size={20} color={Colors.white} />
          </View>
        </Animated.View>

        {/* Trip Metrics Grid */}
        <Animated.View style={[styles.metricsContainer, animatedCardStyle]}>
          <Text style={styles.sectionTitle}>Trip Summary</Text>
          <View style={styles.detailsGrid}>
            <View style={styles.detailBox}>
              <View style={[styles.iconWrapper, { backgroundColor: Colors.info + '1A' }]}>
                <Ionicons name="map" size={20} color={Colors.info} />
              </View>
              <Text style={styles.detailLabel}>Distance</Text>
              <Text style={styles.detailValue}>{rideData.distance}</Text>
            </View>
            <View style={styles.detailBox}>
              <View style={[styles.iconWrapper, { backgroundColor: Colors.primary + '1A' }]}>
                <Ionicons name="time" size={20} color={Colors.primary} />
              </View>
              <Text style={styles.detailLabel}>Duration</Text>
              <Text style={styles.detailValue}>15 Min</Text>
            </View>
            <View style={styles.detailBox}>
              <View style={[styles.iconWrapper, { backgroundColor: Colors.warning + '1A' }]}>
                <Ionicons name="star" size={20} color={Colors.warning} />
              </View>
              <Text style={styles.detailLabel}>Rating</Text>
              <Text style={styles.detailValue}>5.0</Text>
            </View>
            <View style={styles.detailBox}>
              <View style={[styles.iconWrapper, { backgroundColor: Colors.success + '1A' }]}>
                <Ionicons name="car" size={20} color={Colors.success} />
              </View>
              <Text style={styles.detailLabel}>Service</Text>
              <Text style={styles.detailValue}>{rideData.vehicleType}</Text>
            </View>
          </View>
        </Animated.View>

      </ScrollView>

      {/* Footer */}
      <Animated.View style={[styles.footer, animatedCardStyle]}>
        <Button 
          title="Back to Dashboard" 
          onPress={() => navigation.navigate('DriverDashboard')}
          variant="primary"
          style={styles.backButton}
        />
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.xl,
    paddingTop: Spacing.xxl * 2,
    alignItems: 'center',
  },
  headerArea: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  successIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    width: 120,
    height: 120,
  },
  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 3,
    ...Shadows.md,
  },
  pulseRing1: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.success + '40',
    zIndex: 2,
  },
  pulseRing2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.success + '20',
    zIndex: 1,
  },
  title: {
    ...Typography.h1,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 4,
  },
  subtitle: {
    ...Typography.bodyLarge,
    color: Colors.gray,
  },
  earningsCard: {
    width: '100%',
    backgroundColor: Colors.primary,
    padding: Spacing.xl,
    borderRadius: Radius.lg,
    marginBottom: Spacing.xl,
    ...Shadows.lg,
  },
  earningsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  earningsLabel: {
    ...Typography.bodyLarge,
    color: Colors.white,
    marginLeft: Spacing.xs,
    opacity: 0.9,
  },
  earningsValue: {
    ...Typography.h1,
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.md,
  },
  earningsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingTop: Spacing.sm,
  },
  earningsSubText: {
    ...Typography.bodyMedium,
    color: Colors.white,
    opacity: 0.9,
  },
  metricsContainer: {
    width: '100%',
  },
  sectionTitle: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  detailBox: {
    width: '47%',
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: Radius.md,
    ...Shadows.sm,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  detailLabel: {
    ...Typography.bodySmall,
    color: Colors.gray,
    marginBottom: 4,
  },
  detailValue: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: Colors.black,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.grayLight,
  },
  backButton: {
    width: '100%',
  }
});
