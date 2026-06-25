import React from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { styles } from './ActivityLogsScreen.styles';
import { Colors } from '../../theme';

export default function ActivityLogsScreen() {
  const navigation = useNavigation();

  const allActivities = [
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
    {
      id: '6',
      title: 'Vehicle #2087 reported offline',
      subtitle: 'Driver: Janaka Silva • Honda Fit',
      time: '5 hours ago',
      icon: 'close-circle',
      iconColor: Colors.gray,
    },
    {
      id: '7',
      title: 'Customer Refund Processed',
      subtitle: 'Rs. 450 refunded for Ride #77491',
      time: '6 hours ago',
      icon: 'refresh-circle',
      iconColor: Colors.danger,
    },
    {
      id: '8',
      title: 'System Backup Completed',
      subtitle: 'Database backup successfully saved to AWS S3',
      time: '12 hours ago',
      icon: 'cloud-done',
      iconColor: Colors.success,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.black} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Recent Activities</Text>
          <Text style={styles.headerSubtitle}>Complete Audit Log</Text>
        </View>
      </View>

      <FlatList
        data={allActivities}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.activityItem}>
            <View style={[styles.activityIconWrapper, { backgroundColor: item.iconColor + '15' }]}>
              <Ionicons name={item.icon} size={20} color={item.iconColor} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>{item.title}</Text>
              <Text style={styles.activitySubtitle}>{item.subtitle}</Text>
            </View>
            <Text style={styles.activityTime}>{item.time}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
