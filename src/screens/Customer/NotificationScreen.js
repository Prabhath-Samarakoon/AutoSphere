import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/Screen/Screen';
import Header from '../../components/Header/Header';
import Card from '../../components/Card/Card';
import { Colors, Spacing, Typography } from '../../theme';

const NOTIFICATIONS = [
  {
    id: '1',
    title: 'Driver accepted your ride',
    body: 'Your driver Kamal is heading to pick you up in a Toyota Prius.',
    time: 'Today, 10:32 AM',
    group: 'Today',
    icon: 'checkmark-circle',
    iconColor: Colors.success,
  },
  {
    id: '2',
    title: 'Driver arrived at pickup location',
    body: 'Kamal has arrived. Please meet him at Colombo City Center.',
    time: 'Today, 10:30 AM',
    group: 'Today',
    icon: 'pin',
    iconColor: Colors.primary,
  },
  {
    id: '3',
    title: 'Trip completed successfully',
    body: 'Thank you for riding with AutoSphere! Your fare was LKR 850.',
    time: 'Yesterday, 11:15 AM',
    group: 'Yesterday',
    icon: 'flag',
    iconColor: Colors.secondary,
  },
  {
    id: '4',
    title: 'Payment successful',
    body: 'LKR 850 has been successfully charged to your Card ending in 1234.',
    time: 'Yesterday, 11:16 AM',
    group: 'Yesterday',
    icon: 'card',
    iconColor: Colors.success,
  },
  {
    id: '5',
    title: '30% Off Your Next Ride!',
    body: 'Use promo code SPHERE30 before midnight to get a 30% discount.',
    time: 'Earlier, June 24',
    group: 'Earlier',
    icon: 'gift',
    iconColor: Colors.primary,
  },
  {
    id: '6',
    title: 'New Live Tracking Feature',
    body: 'You can now share your live trip details with family and friends.',
    time: 'Earlier, June 20',
    group: 'Earlier',
    icon: 'navigate',
    iconColor: Colors.info,
  },
];

export default function NotificationScreen({ navigation }) {
  const groupedNotifications = ['Today', 'Yesterday', 'Earlier'].map((groupName) => {
    return {
      title: groupName,
      data: NOTIFICATIONS.filter((n) => n.group === groupName),
    };
  });

  const renderItem = ({ item }) => (
    <Card style={styles.notificationCard}>
      <View style={styles.notificationContent}>
        <View style={[styles.iconContainer, { backgroundColor: item.iconColor + '15' }]}>
          <Ionicons name={item.icon} size={20} color={item.iconColor} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.notificationTitle}>{item.title}</Text>
          <Text style={styles.notificationBody}>{item.body}</Text>
          <Text style={styles.notificationTime}>{item.time}</Text>
        </View>
      </View>
    </Card>
  );

  return (
    <Screen style={styles.container}>
      <Header
        title="Notifications"
        showBack={true}
        onBackPress={() => navigation.goBack()}
      />

      {NOTIFICATIONS.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="notifications-off-outline" size={64} color={Colors.gray} />
          <Text style={styles.emptyText}>No notifications yet</Text>
          <Text style={styles.emptySubtext}>We will notify you when something important happens.</Text>
        </View>
      ) : (
        <FlatList
          data={groupedNotifications}
          keyExtractor={(item) => item.title}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            if (item.data.length === 0) return null;
            return (
              <View style={styles.sectionContainer}>
                <Text style={styles.sectionHeader}>{item.title}</Text>
                <FlatList
                  data={item.data}
                  keyExtractor={(n) => n.id}
                  renderItem={renderItem}
                  scrollEnabled={false}
                />
              </View>
            );
          }}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 0,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  sectionContainer: {
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.gray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  notificationCard: {
    marginBottom: Spacing.sm,
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 2,
  },
  notificationBody: {
    fontSize: Typography.fontSize.sm,
    color: '#4B5563',
    lineHeight: 18,
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '700',
    color: Colors.black,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  emptySubtext: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray,
    textAlign: 'center',
  },
});
