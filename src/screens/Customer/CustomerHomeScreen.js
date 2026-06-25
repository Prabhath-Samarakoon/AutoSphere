/* eslint-disable react-hooks/immutability */
import { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Pressable,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';

import { Colors } from '../../theme';
import { styles } from './CustomerHomeScreen.styles';

// ─── Data Constants ───────────────────────────────────────────────────────────

const POPULAR_VEHICLES = [
  {
    id: 'bike',
    vehicleId: '1', // Matches vehicle.id in vehicles.js
    icon: 'bicycle',
    iconLib: 'Ionicons',
    label: 'Bike',
    sublabel: 'Fast & cheap',
    accent: '#8B5CF6',
    bg: 'rgba(139,92,246,0.10)',
  },
  {
    id: 'tuk',
    vehicleId: '2', // Matches vehicle.id in vehicles.js
    icon: 'rickshaw',
    iconLib: 'MaterialCommunityIcons',
    label: 'Tuk',
    sublabel: 'Local routes',
    accent: '#10B981',
    bg: 'rgba(16,185,129,0.10)',
  },
  {
    id: 'car',
    vehicleId: '3', // Matches vehicle.id in vehicles.js
    icon: 'car',
    iconLib: 'Ionicons',
    label: 'Car',
    sublabel: 'Comfortable',
    accent: '#F97316',
    bg: 'rgba(249,115,22,0.10)',
  },
  {
    id: 'van',
    vehicleId: '4', // Matches vehicle.id in vehicles.js
    icon: 'bus',
    iconLib: 'Ionicons',
    label: 'Van',
    sublabel: 'Group travel',
    accent: '#3B82F6',
    bg: 'rgba(59,130,246,0.10)',
  },
  {
    id: 'luxury',
    vehicleId: '5', // Matches vehicle.id in vehicles.js
    icon: 'car-sport',
    iconLib: 'Ionicons',
    label: 'Luxury',
    sublabel: 'Premium exp.',
    accent: '#EF4444',
    bg: 'rgba(239,68,68,0.10)',
  },
];

const QUICK_DESTINATIONS = [
  { id: 'home', icon: 'home', label: 'Home', address: 'Nugegoda, Colombo' },
  { id: 'work', icon: 'briefcase', label: 'Work', address: 'Fort, Colombo 01' },
  { id: 'airport', icon: 'airplane', label: 'Airport', address: 'BIA, Katunayake' },
];

const RECENT_TRIPS = [
  {
    id: '1',
    destination: 'One Galle Face Mall',
    date: 'Today, 10:30 AM',
    amount: 'LKR 850',
    type: 'car',
    rating: 5,
  },
  {
    id: '2',
    destination: 'Colombo Fort Station',
    date: 'Yesterday, 6:15 PM',
    amount: 'LKR 320',
    type: 'bike',
    rating: 4,
  },
];

const PROMO = {
  title: '30% off your next ride',
  subtitle: 'Use code SPHERE30 before midnight',
  expires: 'Expires in 5h 42m',
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function PulseDot() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.8, { duration: 900, easing: Easing.out(Easing.ease) }),
        withTiming(1, { duration: 600, easing: Easing.in(Easing.ease) }),
      ),
      -1,
    );
    opacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 900, easing: Easing.out(Easing.ease) }),
        withTiming(0.6, { duration: 300 }),
      ),
      -1,
    );
  }, [scale, opacity]);

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={styles.pulseDotWrapper}>
      <Animated.View style={[styles.pulseDotRing, ringStyle]} />
      <View style={styles.pulseDotCore} />
    </View>
  );
}

function PopularVehicleTile({ item, index, onPress }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.94, { damping: 15, stiffness: 300 });
  };
  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 200 });
  };

  const IconComponent =
    item.iconLib === 'MaterialCommunityIcons' ? MaterialCommunityIcons : Ionicons;

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 60).springify().damping(14)}
      style={animatedStyle}
    >
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => onPress(item)}
        style={[styles.fleetTile]}
      >
        <View style={[styles.fleetTileIconWrap, { backgroundColor: item.bg }]}>
          <IconComponent name={item.icon} size={26} color={item.accent} />
        </View>
        <Text style={styles.fleetTileLabel}>{item.label}</Text>
        <Text style={styles.fleetTileSublabel}>{item.sublabel}</Text>
      </Pressable>
    </Animated.View>
  );
}

function QuickDestCard({ item, onPress }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.95, { damping: 15 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 12 }); }}
        onPress={() => onPress(item)}
        style={styles.quickDestCard}
      >
        <View style={styles.quickDestIconWrap}>
          <Ionicons name={item.icon} size={16} color={Colors.primary} />
        </View>
        <View style={styles.quickDestText}>
          <Text style={styles.quickDestLabel}>{item.label}</Text>
          <Text style={styles.quickDestAddress} numberOfLines={1}>{item.address}</Text>
        </View>
        <Ionicons name="chevron-forward" size={14} color="#9CA3AF" />
      </Pressable>
    </Animated.View>
  );
}

function RecentTripRow({ item, onPress }) {
  const typeIconMap = {
    car: { icon: 'car', color: Colors.primary },
    bike: { icon: 'bicycle', color: '#8B5CF6' },
    tuk: { icon: 'car-sport', color: '#10B981' },
  };
  const meta = typeIconMap[item.type] || typeIconMap.car;

  return (
    <Animated.View entering={FadeInDown.springify().damping(14)}>
      <Pressable style={styles.recentRow} onPress={() => onPress(item)}>
        <View style={[styles.recentIconWrap, { backgroundColor: meta.color + '15' }]}>
          <Ionicons name={meta.icon} size={18} color={meta.color} />
        </View>
        <View style={styles.recentInfo}>
          <Text style={styles.recentDestination} numberOfLines={1}>{item.destination}</Text>
          <Text style={styles.recentDate}>{item.date}</Text>
        </View>
        <View style={styles.recentRight}>
          <Text style={styles.recentAmount}>{item.amount}</Text>
          <View style={styles.recentStars}>
            {Array.from({ length: item.rating }).map((_, i) => (
              <Ionicons key={i} name="star" size={9} color="#FACC15" />
            ))}
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

function SectionHeader({ title, actionLabel, onAction }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {actionLabel && (
        <TouchableOpacity onPress={onAction} activeOpacity={0.7}>
          <Text style={styles.sectionAction}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function CustomerHomeScreen({ navigation }) {
  const userName = 'Prabhath';

  const searchBarTranslateY = useSharedValue(20);
  const searchBarOpacity = useSharedValue(0);

  useEffect(() => {
    searchBarTranslateY.value = withSpring(0, { damping: 18, stiffness: 120 });
    searchBarOpacity.value = withTiming(1, { duration: 500 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searchBarStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: searchBarTranslateY.value }],
    opacity: searchBarOpacity.value,
  }));

  const handleServicePress = (item) => {
    // Open Vehicle Selection Screen with the selected vehicle highlighted
    navigation.navigate('VehicleSelection', { selectedVehicleId: item.vehicleId });
  };

  const handleSearchPress = () => {
    navigation.navigate('Pickup');
  };

  const handleQuickDest = (item) => {
    // Tap Quick Go -> Destination automatically filled -> Vehicle Selection
    navigation.navigate('Pickup', {
      prefilledDestination: item.address,
      autoProceed: true,
    });
  };

  const handleRecentTripPress = (trip) => {
    // Tapping a recent trip also auto-prefills destination and leads to vehicle selection
    navigation.navigate('Pickup', {
      prefilledDestination: trip.destination,
      autoProceed: true,
    });
  };

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* ── Hero Header ──────────────────────────────────────────── */}
      <View style={styles.hero}>
        {/* Dark gradient background */}
        <View style={styles.heroBg} />

        {/* Decorative accent circles */}
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />

        <SafeAreaView edges={['top']} style={styles.heroSafeArea}>
          {/* Top row: greeting + notifications + avatar */}
          <Animated.View entering={FadeInDown.delay(50).springify()} style={styles.heroTopRow}>
            <View style={styles.heroGreeting}>
              <Text style={styles.heroGreetText}>{greeting} 👋</Text>
              <Text style={styles.heroUserName}>{userName}</Text>
            </View>
            <View style={styles.heroActions}>
              <TouchableOpacity
                style={styles.heroIconBtn}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('Notification')}
              >
                <Ionicons name="notifications-outline" size={20} color="#FFF" />
                <View style={styles.notifBadge} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.heroAvatar}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('CustomerProfile')}
              >
                <Text style={styles.heroAvatarText}>P</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Live location pill */}
          <Animated.View entering={FadeInDown.delay(120).springify()} style={styles.locationPill}>
            <PulseDot />
            <View style={styles.locationPillText}>
              <Text style={styles.locationPillLabel}>YOUR LOCATION</Text>
              <Text style={styles.locationPillValue}>Colombo 03, Western Province</Text>
            </View>
            <TouchableOpacity style={styles.locationPillChevron} activeOpacity={0.7}>
              <Ionicons name="chevron-down" size={14} color="rgba(255,255,255,0.6)" />
            </TouchableOpacity>
          </Animated.View>

          {/* ── Smart Search Bar (Destination Search CTA) ── */}
          <Animated.View style={[styles.searchBarWrap, searchBarStyle]}>
            <TouchableOpacity
              style={styles.searchBar}
              activeOpacity={0.95}
              onPress={handleSearchPress}
            >
              <View style={styles.searchBarLeft}>
                <Ionicons name="search" size={18} color={Colors.primary} />
                <Text style={styles.searchBarText}>Where are you going?</Text>
              </View>
              <View style={styles.searchBarBadge}>
                <Ionicons name="flash" size={12} color="#FFF" />
                <Text style={styles.searchBarBadgeText}>Fast</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
        </SafeAreaView>
      </View>

      {/* ── Scrollable Body ──────────────────────────────────────── */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
        bounces
      >
        {/* ── Quick Destinations (Quick Go) ── */}
        <Animated.View entering={FadeInDown.delay(180).springify().damping(15)}>
          <SectionHeader title="Quick Go" />
          <View style={styles.quickDestList}>
            {QUICK_DESTINATIONS.map((item) => (
              <QuickDestCard key={item.id} item={item} onPress={handleQuickDest} />
            ))}
          </View>
        </Animated.View>

        {/* ── Choose Your Ride (Popular Vehicles) ── */}
        <Animated.View entering={FadeInDown.delay(260).springify().damping(15)}>
          <SectionHeader title="Popular Vehicles" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.fleetListContainer}
            style={styles.fleetScrollView}
          >
            {POPULAR_VEHICLES.map((item, index) => (
              <PopularVehicleTile
                key={item.id}
                item={item}
                index={index}
                onPress={handleServicePress}
              />
            ))}
          </ScrollView>
        </Animated.View>

        {/* ── Live Availability (Ride Availability) ── */}
        <Animated.View entering={FadeInDown.delay(400).springify().damping(15)}>
          <SectionHeader title="Ride Availability" />
          <View style={styles.insightCard}>
            <View style={styles.insightRow}>
              <View style={[styles.insightStat, { borderRightWidth: 1, borderRightColor: '#F3F4F6' }]}>
                <View style={styles.insightStatIcon}>
                  <MaterialCommunityIcons name="car-multiple" size={18} color="#3B82F6" />
                </View>
                <Text style={styles.insightStatValue}>247</Text>
                <Text style={styles.insightStatLabel}>Drivers Nearby</Text>
              </View>
              <View style={[styles.insightStat, { borderRightWidth: 1, borderRightColor: '#F3F4F6' }]}>
                <View style={[styles.insightStatIcon, { backgroundColor: '#10B98115' }]}>
                  <Ionicons name="time-outline" size={18} color="#10B981" />
                </View>
                <Text style={styles.insightStatValue}>3 mins</Text>
                <Text style={styles.insightStatLabel}>Average Pickup</Text>
              </View>
              <View style={styles.insightStat}>
                <View style={[styles.insightStatIcon, { backgroundColor: '#F9731615' }]}>
                  <Ionicons name="trending-down" size={18} color={Colors.primary} />
                </View>
                <Text style={styles.insightStatValue}>Low</Text>
                <Text style={styles.insightStatLabel}>Demand</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* ── Promo Banner ── */}
        <Animated.View entering={FadeInDown.delay(340).springify().damping(15)}>
          <TouchableOpacity
            style={styles.promoBanner}
            activeOpacity={0.92}
            onPress={() => {}}
          >
            {/* Accent glow */}
            <View style={styles.promoGlow} />

            <View style={styles.promoContent}>
              <View style={styles.promoTag}>
                <Ionicons name="pricetag" size={10} color={Colors.primary} />
                <Text style={styles.promoTagText}>LIMITED OFFER</Text>
              </View>
              <Text style={styles.promoTitle}>{PROMO.title}</Text>
              <Text style={styles.promoSubtitle}>{PROMO.subtitle}</Text>
              <View style={styles.promoFooter}>
                <Ionicons name="time-outline" size={12} color={Colors.primary} />
                <Text style={styles.promoExpiry}>{PROMO.expires}</Text>
              </View>
            </View>

            <View style={styles.promoIllustration}>
              <Ionicons name="car-sport" size={52} color={Colors.primary} style={{ opacity: 0.18 }} />
              <View style={styles.promoPercentWrap}>
                <Text style={styles.promoPercent}>30%</Text>
                <Text style={styles.promoOff}>OFF</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.promoCloseBtn} onPress={() => {}} hitSlop={12}>
              <Ionicons name="close" size={14} color="rgba(0,0,0,0.35)" />
            </TouchableOpacity>
          </TouchableOpacity>
        </Animated.View>

        {/* ── Recent Trips ── */}
        <Animated.View entering={FadeInDown.delay(460).springify().damping(15)}>
          <SectionHeader
            title="Recent Trips"
            actionLabel="See all"
            onAction={() => {}}
          />
          <View style={styles.recentList}>
            {RECENT_TRIPS.map((item) => (
              <RecentTripRow key={item.id} item={item} onPress={handleRecentTripPress} />
            ))}
          </View>
        </Animated.View>

        {/* ── Safety Strip ── */}
        <Animated.View entering={FadeInDown.delay(520).springify().damping(15)} style={styles.safetyStrip}>
          <View style={styles.safetyItem}>
            <Ionicons name="shield-checkmark" size={18} color={Colors.primary} />
            <Text style={styles.safetyText}>Verified Drivers</Text>
          </View>
          <View style={styles.safetyDivider} />
          <View style={styles.safetyItem}>
            <Ionicons name="lock-closed" size={18} color={Colors.primary} />
            <Text style={styles.safetyText}>Secure Payments</Text>
          </View>
          <View style={styles.safetyDivider} />
          <View style={styles.safetyItem}>
            <Ionicons name="navigate" size={18} color={Colors.primary} />
            <Text style={styles.safetyText}>Live Tracking</Text>
          </View>
        </Animated.View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* ── Floating Book CTA (Primary CTA) ── */}
      <Animated.View entering={FadeInUp.delay(600).springify().damping(16)} style={styles.fabWrap}>
        <TouchableOpacity
          style={styles.fab}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('Pickup')}
        >
          <Ionicons name="flash" size={18} color="#FFF" style={{ marginRight: 8 }} />
          <Text style={styles.fabText}>Book Ride</Text>
          <View style={styles.fabChevronWrap}>
            <Ionicons name="arrow-forward" size={16} color="#FFF" />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}
