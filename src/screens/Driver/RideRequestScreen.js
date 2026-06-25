import React, { useState, useEffect, useRef } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './RideRequestScreen.styles';
import { RideRequestCard } from '../../components/RideRequestCard';

export default function RideRequestScreen({ route }) {
  const navigation = useNavigation();
  const [timeLeft, setTimeLeft] = useState(15);
  
  const [isAccepted, setIsAccepted] = useState(false);
  const [isRejected, setIsRejected] = useState(false);
  const [isExpired, setIsExpired] = useState(false);

  const timerRef = useRef(null);
  const navigationTimeoutRef = useRef(null);

  const routeRideData = route.params?.rideData || {
    passengerName: 'Prabhath',
    pickup: 'High Level Road, Nugegoda',
    destination: 'Galle Face Green, Colombo',
    fare: 'Rs. 650',
    distance: '4.2 km',
    vehicleType: 'Car'
  };

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (!isAccepted && !isRejected && !isExpired && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearTimer();
            if (!isAccepted && !isRejected) {
              setIsExpired(true);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearTimer();
  }, [isAccepted, isRejected, isExpired]);

  useEffect(() => {
    if (isRejected || isExpired) {
      navigationTimeoutRef.current = setTimeout(() => {
        navigation.navigate('DriverDashboard');
      }, 2000);
    }
    return () => {
      if (navigationTimeoutRef.current) clearTimeout(navigationTimeoutRef.current);
    };
  }, [isRejected, isExpired, navigation]);

  const handleAccept = () => {
    if (!isAccepted && !isRejected && !isExpired) {
      clearTimer();
      setIsAccepted(true);
      navigation.navigate('NavigationToPickup', { rideData: routeRideData });
    }
  };

  const handleReject = () => {
    if (!isAccepted && !isRejected && !isExpired) {
      clearTimer();
      setIsRejected(true);
    }
  };

  let status = 'pending';
  if (isAccepted) status = 'accepted';
  else if (isRejected) status = 'rejected';
  else if (isExpired) status = 'expired';

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <RideRequestCard
          pickup={routeRideData.pickup}
          destination={routeRideData.destination}
          distance={routeRideData.distance}
          fare={routeRideData.fare}
          passenger={routeRideData.passengerName}
          timeLeft={timeLeft}
          onAccept={handleAccept}
          onReject={handleReject}
          status={status}
        />
      </View>
    </View>
  );
}
