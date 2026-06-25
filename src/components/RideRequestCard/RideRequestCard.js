import React, { useEffect, useState } from 'react';
import { View, Text, Animated, Easing, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './RideRequestCard.styles';
import { Colors } from '../../theme';
import Button from '../Button/Button';
import Svg, { Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const { height, width } = Dimensions.get('window');

export default function RideRequestCard({
  pickup, 
  destination, 
  distance, 
  fare, 
  passenger, 
  timeLeft, 
  onAccept, 
  onReject, 
  status 
}) {
  const [slideAnim] = useState(() => new Animated.Value(600));
  const [pulseAnim] = useState(() => new Animated.Value(1));
  
  // Timer ring animation
  const [timerAnim] = useState(() => new Animated.Value(1));
  const circumference = 2 * Math.PI * 26;

  // Rejected animations
  const [scaleAnim] = useState(() => new Animated.Value(0.5));
  const [fadeAnim] = useState(() => new Animated.Value(0));
  const [pulseAnimRej] = useState(() => new Animated.Value(1));
  const [countdownAnim] = useState(() => new Animated.Value(1));

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: 0,
      tension: 40,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, [slideAnim]);

  useEffect(() => {
    // Animate the stroke dashoffset based on timeLeft (15s max)
    Animated.timing(timerAnim, {
      toValue: timeLeft / 15,
      duration: 1000,
      useNativeDriver: true,
      easing: Easing.linear
    }).start();
  }, [timeLeft, timerAnim]);

  useEffect(() => {
    if (status === 'pending') {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 800,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    }
  }, [pulseAnim, status]);

  useEffect(() => {
    if (status === 'rejected') {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(countdownAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
          easing: Easing.linear,
        })
      ]).start();

      const pulseRej = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnimRej, {
            toValue: 1.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnimRej, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          })
        ])
      );
      pulseRej.start();
      return () => pulseRej.stop();
    }
  }, [status, scaleAnim, fadeAnim, countdownAnim, pulseAnimRej]);

  // Critical Fix: If status is accepted, do not render the rejection UI.
  // The screen is navigating to the pickup view, so we can just return null or the existing pending UI momentarily.
  if (status === 'accepted') {
    return null; 
  }

  if (status === 'rejected') {
    const ringOffset = countdownAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [2 * Math.PI * 20, 0],
    });

    return (
      <View style={styles.premiumRejectOverlay}>
        {/* Subtle orange accent glow */}
        <View style={styles.glowBackground} />

        <Animated.View style={[styles.premiumRejectContent, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
          
          <View style={styles.declineIconWrapper}>
            <Animated.View style={[styles.declineGlow1, { transform: [{ scale: pulseAnimRej }] }]} />
            <Animated.View style={[styles.declineGlow2, { transform: [{ scale: pulseAnimRej }] }]} />
            <View style={styles.declineIconInner}>
              <Ionicons name="close" size={48} color={Colors.white} />
            </View>
          </View>

          <Text style={styles.declineTitle}>Ride Request Declined</Text>
          <Text style={styles.declineSubtitle}>This request has been removed from your queue.</Text>

          <View style={styles.declineStatusCard}>
            <View style={styles.declineRow}>
              <Text style={styles.declineRowLabel}>Passenger</Text>
              <Text style={styles.declineRowValue}>{passenger}</Text>
            </View>
            <View style={styles.declineDivider} />
            <View style={styles.declineRow}>
              <Text style={styles.declineRowLabel}>Destination</Text>
              <Text style={styles.declineRowValue}>{destination}</Text>
            </View>
            <View style={styles.declineDivider} />
            <View style={styles.declineRow}>
              <Text style={styles.declineRowLabel}>Estimated Fare</Text>
              <Text style={[styles.declineRowValue, { color: Colors.success }]}>{fare}</Text>
            </View>
            <View style={styles.declineDivider} />
            <View style={styles.declineRow}>
              <Text style={styles.declineRowLabel}>Status</Text>
              <View style={styles.declineBadge}>
                <Text style={styles.declineBadgeText}>DECLINED</Text>
              </View>
            </View>
          </View>

          <View style={styles.returnIndicatorContainer}>
            <View style={styles.returnSvgWrapper}>
              <Svg width="44" height="44" viewBox="0 0 44 44">
                <Circle cx="22" cy="22" r="20" stroke={Colors.grayLight + '40'} strokeWidth="4" fill="none" />
                <AnimatedCircle
                  cx="22"
                  cy="22"
                  r="20"
                  stroke={Colors.primary}
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={2 * Math.PI * 20}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 22 22)"
                />
              </Svg>
            </View>
            <Text style={styles.returnText}>Returning to dashboard...</Text>
          </View>

        </Animated.View>
      </View>
    );
  }

  if (status === 'expired') {
    return (
      <View style={[styles.overlay, styles.fullScreenModalOverlay]}>
        <Animated.View style={[styles.modalCard, { transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.modalIconContainer}>
            <Ionicons 
              name={'time'} 
              size={48} 
              color={Colors.white} 
            />
          </View>
          <Text style={styles.modalTitle}>
            Request Expired
          </Text>
          <Text style={styles.modalMessage}>
            The ride request has timed out.
            {'\n\n'}Returning to dashboard...
          </Text>
        </Animated.View>
      </View>
    );
  }

  const strokeDashoffset = timerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  const isWarning = timeLeft <= 5;
  const ringColor = isWarning ? Colors.danger : Colors.primary;

  return (
    <View style={styles.overlay}>
      <Animated.View style={[styles.cardContainer, { transform: [{ translateY: slideAnim }] }]}>
        
        {/* Header & Animated Timer */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>New Ride Request</Text>
          <View style={styles.timerBadgeContainer}>
            <Svg width="60" height="60" viewBox="0 0 60 60">
              <Circle
                cx="30"
                cy="30"
                r="26"
                stroke={Colors.grayLight}
                strokeWidth="4"
                fill="none"
              />
              <AnimatedCircle
                cx="30"
                cy="30"
                r="26"
                stroke={ringColor}
                strokeWidth="4"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transform="rotate(-90 30 30)"
              />
            </Svg>
            <Text style={[styles.timerText, isWarning && styles.timerWarning]}>
              {timeLeft}
            </Text>
          </View>
        </View>

        {/* Passenger Card */}
        <View style={styles.passengerCard}>
          <View style={styles.passengerAvatar}>
            <Ionicons name="person" size={24} color={Colors.white} />
          </View>
          <View style={styles.passengerInfo}>
            <Text style={styles.passengerLabel}>Passenger</Text>
            <Text style={styles.passengerName}>{passenger}</Text>
          </View>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={14} color={Colors.warning} />
            <Text style={styles.ratingValue}>4.9</Text>
          </View>
        </View>

        {/* Ride Details Grid */}
        <View style={styles.detailsGrid}>
          <View style={styles.detailBox}>
            <Ionicons name="navigate-circle" size={24} color={Colors.info} />
            <Text style={styles.detailLabel}>Distance</Text>
            <Text style={styles.detailValue}>{distance}</Text>
          </View>
          <View style={[styles.detailBox, styles.fareHighlightBox]}>
            <Ionicons name="wallet" size={24} color={Colors.success} />
            <Text style={[styles.detailLabel, { color: Colors.success }]}>Est. Earnings</Text>
            <Text style={[styles.detailValue, { color: Colors.success }]}>{fare}</Text>
          </View>
        </View>

        {/* Locations */}
        <View style={styles.locationContainer}>
          <View style={styles.locationRow}>
            <View style={styles.locationIconContainer}>
              <View style={styles.locationDot} />
              <View style={styles.locationLine} />
            </View>
            <View style={styles.locationTextContainer}>
              <Text style={styles.locationLabel}>Pickup</Text>
              <Text style={styles.locationValue}>{pickup}</Text>
            </View>
          </View>
          
          <View style={styles.locationRow}>
            <View style={styles.locationIconContainer}>
              <View style={styles.locationSquare} />
            </View>
            <View style={styles.locationTextContainer}>
              <Text style={styles.locationLabel}>Destination</Text>
              <Text style={styles.locationValue}>{destination}</Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionRow}>
          <Button 
            title="Reject" 
            variant="outline" 
            onPress={onReject} 
            style={styles.rejectButton}
            textStyle={styles.rejectText}
          />
          <Animated.View style={[styles.acceptButtonWrapper, { transform: [{ scale: pulseAnim }] }]}>
            <Button 
              title="Accept Ride" 
              variant="primary" 
              onPress={onAccept} 
              style={styles.acceptButton}
            />
          </Animated.View>
        </View>

      </Animated.View>
    </View>
  );
}
