import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Screen from '../../components/Screen/Screen';
import FleetStatCard from '../../components/FleetStatCard';
import { styles } from './FleetDashboardScreen.styles';
import { Colors } from '../../theme';

export default function FleetDashboardScreen() {
  const navigation = useNavigation();



  const activities = [
    {
      id: '1',
      title: 'Vehicle #1024 went online',
      subtitle: 'Driver: Kamal Perera • Toyota Axio',
      time: '10 mins ago',
      icon: 'checkmark-circle',
      iconColor: Colors.success,
    },
    {
      id: '2',
      title: 'High Demand Area Detected',
      subtitle: 'Colombo 03 (Galle Face) showing 1.5x surge',
      time: '25 mins ago',
      icon: 'warning',
      iconColor: Colors.warning,
    },
    {
      id: '3',
      title: 'New Driver Onboarded',
      subtitle: 'Amila Silva registered as Driver Partner',
      time: '1 hour ago',
      icon: 'person-add',
      iconColor: Colors.info,
    },
    {
      id: '4',
      title: 'Maintenance Status Update',
      subtitle: 'Vehicle #3019 (Suzuki Alto) sent for routine servicing',
      time: '3 hours ago',
      icon: 'construct',
      iconColor: Colors.danger,
    },
    {
      id: '5',
      title: 'Daily Revenue Target Achieved',
      subtitle: 'Surpassed the Rs. 80,000 threshold at 2:30 PM',
      time: '4 hours ago',
      icon: 'trophy',
      iconColor: Colors.warning,
    },
  ];

  return (
    <Screen style={styles.container}>
      {/* Premium Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Enterprise Fleet</Text>
          <Text style={styles.headerSubtitle}>AutoSphere Console</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View entering={FadeInDown.duration(600).springify()}>
          {/* Welcome Section */}
          <View style={styles.welcomeCard}>
            <View style={styles.welcomeContent}>
              <Text style={styles.welcomeTitle}>Welcome Back, Manager</Text>
              <Text style={styles.welcomeDescription}>
                Monitor assets, track dispatch rates, and review today&apos;s gross revenue metrics.
              </Text>
              <View style={styles.welcomeFooter}>
                <View style={styles.activeTag}>
                  <View style={styles.pulseDot} />
                  <Text style={styles.activeTagText}>LIVE MONITOR</Text>
                </View>
                <Pressable
                  onPress={() => navigation.navigate('FleetProfileScreen')}
                  style={({ pressed }) => [
                    styles.settingsButton,
                    {
                      transform: [{ scale: pressed ? 0.95 : 1 }],
                      opacity: pressed ? 0.9 : 1,
                    }
                  ]}
                  android_ripple={{ color: 'rgba(255, 255, 255, 0.2)', borderless: true }}
                  accessibilityLabel="Settings"
                >
                  <Ionicons name="settings-outline" size={18} color="rgba(255, 255, 255, 0.9)" />
                </Pressable>
              </View>
            </View>
          </View>

          {/* Stats Section (2x2 Grid) */}
          <Text style={styles.sectionTitle}>Fleet Overview</Text>
          <View style={styles.statsGrid}>
            <View style={styles.gridRow}>
              <FleetStatCard
                label="Total Vehicles"
                value="48"
                iconName="car-sport-outline"
                trend="+3"
                trendLabel="this week"
                trendType="up"
                style={styles.statCard}
                onPress={() => navigation.navigate('VehicleList')}
              />
              <FleetStatCard
                label="Active Vehicles"
                value="42"
                iconName="flash-outline"
                trend="87.5%"
                trendLabel="utilization"
                trendType="neutral"
                style={styles.statCard}
                onPress={() => navigation.navigate('VehicleList')}
              />
            </View>
            <View style={styles.gridRow}>
              <FleetStatCard
                label="Drivers Online"
                value="38"
                iconName="people-outline"
                trend="+5"
                trendLabel="last hr"
                trendType="up"
                style={styles.statCard}
                onPress={() => navigation.navigate('DriverList')}
              />
              <FleetStatCard
                label="Today's Revenue"
                value="Rs. 84,250"
                iconName="cash-outline"
                trend="+14.2%"
                trendLabel="vs yesterday"
                trendType="up"
                dark
                style={styles.statCard}
                onPress={() => navigation.navigate('Reports')}
              />
            </View>
          </View>

          {/* Quick Actions Section */}
          <Text style={styles.sectionTitle}>Quick Management</Text>
          <View style={styles.actionsGrid}>
            {/* Action 1: Vehicles */}
            <Pressable
              style={({ pressed }) => [
                styles.actionCard,
                {
                  transform: [
                    { translateY: pressed ? -2 : 0 },
                    { scale: pressed ? 0.98 : 1 }
                  ]
                }
              ]}
              onPress={() => navigation.navigate('VehicleList')}
              android_ripple={{ color: 'rgba(0, 0, 0, 0.05)', borderless: false }}
            >
              <View style={[styles.actionIconCircle, { backgroundColor: Colors.primary + '15' }]}>
                <Ionicons name="car" size={24} color={Colors.primary} />
              </View>
              <Text style={styles.actionCardTitle}>Vehicles</Text>
              <Text style={styles.actionCardDesc}>Manage fleet, track status, add assets</Text>
              <View style={styles.actionCardFooter}>
                <Text style={styles.actionLinkText}>Enter module</Text>
                <Ionicons name="chevron-forward" size={14} color={Colors.primary} />
              </View>
            </Pressable>

            {/* Action 2: Drivers */}
            <Pressable
              style={({ pressed }) => [
                styles.actionCard,
                {
                  transform: [
                    { translateY: pressed ? -2 : 0 },
                    { scale: pressed ? 0.98 : 1 }
                  ]
                }
              ]}
              onPress={() => navigation.navigate('DriverList')}
              android_ripple={{ color: 'rgba(0, 0, 0, 0.05)', borderless: false }}
            >
              <View style={[styles.actionIconCircle, { backgroundColor: Colors.info + '15' }]}>
                <Ionicons name="people" size={24} color={Colors.info} />
              </View>
              <Text style={styles.actionCardTitle}>Drivers</Text>
              <Text style={styles.actionCardDesc}>Assign vehicles, verify registrations</Text>
              <View style={styles.actionCardFooter}>
                <Text style={[styles.actionLinkText, { color: Colors.info }]}>Enter module</Text>
                <Ionicons name="chevron-forward" size={14} color={Colors.info} />
              </View>
            </Pressable>

            {/* Action 3: Reports */}
            <Pressable
              style={({ pressed }) => [
                styles.actionCard,
                {
                  transform: [
                    { translateY: pressed ? -2 : 0 },
                    { scale: pressed ? 0.98 : 1 }
                  ]
                }
              ]}
              onPress={() => navigation.navigate('Reports')}
              android_ripple={{ color: 'rgba(0, 0, 0, 0.05)', borderless: false }}
            >
              <View style={[styles.actionIconCircle, { backgroundColor: Colors.success + '15' }]}>
                <Ionicons name="bar-chart" size={24} color={Colors.success} />
              </View>
              <Text style={styles.actionCardTitle}>Reports</Text>
              <Text style={styles.actionCardDesc}>Revenue, trips, mileage insights</Text>
              <View style={styles.actionCardFooter}>
                <Text style={[styles.actionLinkText, { color: Colors.success }]}>Enter module</Text>
                <Ionicons name="chevron-forward" size={14} color={Colors.success} />
              </View>
            </Pressable>
          </View>

          {/* Recent Activity Section */}
          <View style={styles.activityHeader}>
            <Text style={[styles.sectionTitle, { marginTop: 0, marginBottom: 0 }]}>Recent Activity</Text>
            <Pressable onPress={() => navigation.navigate('ActivityLogs')}>
              <Text style={styles.viewAllText}>View All</Text>
            </Pressable>
          </View>

          <View style={styles.activityContainer}>
            {activities.map((item, index) => (
              <Pressable
                key={item.id}
                style={({ pressed }) => [
                  styles.activityItem,
                  index === activities.length - 1 && { borderBottomWidth: 0 },
                  {
                    backgroundColor: pressed ? 'rgba(0, 0, 0, 0.02)' : Colors.white,
                  }
                ]}
                android_ripple={{ color: 'rgba(0, 0, 0, 0.05)', borderless: false }}
                onPress={() => navigation.navigate('ActivityLogs')}
              >
                <View style={[styles.activityIconWrapper, { backgroundColor: item.iconColor + '15' }]}>
                  <Ionicons name={item.icon} size={20} color={item.iconColor} />
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>{item.title}</Text>
                  <Text style={styles.activitySubtitle}>{item.subtitle}</Text>
                </View>
                <Text style={styles.activityTime}>{item.time}</Text>
              </Pressable>
            ))}
          </View>
        </Animated.View>
      </ScrollView>
    </Screen>
  );
}
