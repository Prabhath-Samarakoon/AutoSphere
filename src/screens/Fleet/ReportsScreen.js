import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Svg, { Rect, Line, Circle } from 'react-native-svg';

import { styles } from './ReportsScreen.styles';
import { Colors } from '../../theme';

export default function ReportsScreen() {
  const navigation = useNavigation();

  const reportMetrics = [
    { label: 'Total Revenue', value: 'Rs. 482,500', trend: '+12.4%', icon: 'cash', color: Colors.primary },
    { label: 'Completed Trips', value: '1,420', trend: '+8.2%', icon: 'ribbon', color: Colors.success },
    { label: 'Average Ticket', value: 'Rs. 340', trend: '-2.1%', icon: 'calculator', color: Colors.info },
    { label: 'Asset Utilization', value: '92.4%', trend: '+4.5%', icon: 'pulse', color: Colors.warning },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.black} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Analytics & Reports</Text>
          <Text style={styles.headerSubtitle}>System Performance Insights</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Metric Cards Grid */}
        <View style={styles.metricsGrid}>
          {reportMetrics.map((item, index) => (
            <View key={index} style={styles.metricCard}>
              <View style={styles.metricCardHeader}>
                <View style={[styles.iconWrapper, { backgroundColor: item.color + '1A' }]}>
                  <Ionicons name={item.icon} size={20} color={item.color} />
                </View>
                <Text style={[styles.trendText, { color: item.trend.startsWith('+') ? Colors.success : Colors.danger }]}>
                  {item.trend}
                </Text>
              </View>
              <Text style={styles.metricLabel}>{item.label}</Text>
              <Text style={styles.metricValue}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* Mock Chart Section */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Weekly Revenue Trends</Text>
          <Text style={styles.chartSubtitle}>Comparing current week vs. previous week</Text>
          
          <View style={styles.chartPlaceholder}>
            {/* SVG mock line chart */}
            <Svg height="160" width="100%">
              {/* Grid Lines */}
              <Line x1="0" y1="30" x2="100%" y2="30" stroke={Colors.grayLight} strokeWidth="1" />
              <Line x1="0" y1="70" x2="100%" y2="70" stroke={Colors.grayLight} strokeWidth="1" />
              <Line x1="0" y1="110" x2="100%" y2="110" stroke={Colors.grayLight} strokeWidth="1" />
              <Line x1="0" y1="150" x2="100%" y2="150" stroke={Colors.grayLight} strokeWidth="1" />

              {/* Prev Week line (Gray dashed) */}
              <Line x1="10" y1="130" x2="60" y2="100" stroke={Colors.gray} strokeWidth="2" strokeDasharray="4 4" />
              <Line x1="60" y1="100" x2="110" y2="110" stroke={Colors.gray} strokeWidth="2" strokeDasharray="4 4" />
              <Line x1="110" y1="110" x2="160" y2="60" stroke={Colors.gray} strokeWidth="2" strokeDasharray="4 4" />
              <Line x1="160" y1="60" x2="210" y2="80" stroke={Colors.gray} strokeWidth="2" strokeDasharray="4 4" />
              <Line x1="210" y1="80" x2="260" y2="40" stroke={Colors.gray} strokeWidth="2" strokeDasharray="4 4" />
              <Line x1="260" y1="40" x2="310" y2="50" stroke={Colors.gray} strokeWidth="2" strokeDasharray="4 4" />

              {/* Current Week line (Orange/Primary) */}
              <Line x1="10" y1="120" x2="60" y2="85" stroke={Colors.primary} strokeWidth="3" />
              <Line x1="60" y1="85" x2="110" y2="90" stroke={Colors.primary} strokeWidth="3" />
              <Line x1="110" y1="90" x2="160" y2="40" stroke={Colors.primary} strokeWidth="3" />
              <Line x1="160" y1="40" x2="210" y2="55" stroke={Colors.primary} strokeWidth="3" />
              <Line x1="210" y1="55" x2="260" y2="20" stroke={Colors.primary} strokeWidth="3" />
              <Line x1="260" y1="20" x2="310" y2="15" stroke={Colors.primary} strokeWidth="3" />

              {/* Highlight Nodes */}
              <Circle cx="260" cy="20" r="4" fill={Colors.primary} />
              <Circle cx="310" cy="15" r="4" fill={Colors.primary} />
            </Svg>

            <View style={styles.chartLabelsRow}>
              <Text style={styles.chartLabel}>Mon</Text>
              <Text style={styles.chartLabel}>Tue</Text>
              <Text style={styles.chartLabel}>Wed</Text>
              <Text style={styles.chartLabel}>Thu</Text>
              <Text style={styles.chartLabel}>Fri</Text>
              <Text style={styles.chartLabel}>Sat</Text>
              <Text style={styles.chartLabel}>Sun</Text>
            </View>
          </View>
        </View>

        {/* System Downloads section */}
        <View style={styles.downloadsContainer}>
          <Text style={styles.sectionTitle}>Export Reports</Text>
          
          <TouchableOpacity style={styles.downloadItem}>
            <View style={styles.downloadLeft}>
              <Ionicons name="document-text-outline" size={24} color={Colors.primary} />
              <View style={styles.downloadTexts}>
                <Text style={styles.downloadName}>Weekly Financial Summary</Text>
                <Text style={styles.downloadDesc}>PDF • Updated today at 6:00 AM</Text>
              </View>
            </View>
            <Ionicons name="download-outline" size={22} color={Colors.gray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.downloadItem}>
            <View style={styles.downloadLeft}>
              <Ionicons name="stats-chart-outline" size={24} color={Colors.primary} />
              <View style={styles.downloadTexts}>
                <Text style={styles.downloadName}>Driver Performance Metrics</Text>
                <Text style={styles.downloadDesc}>CSV • Updated yesterday</Text>
              </View>
            </View>
            <Ionicons name="download-outline" size={22} color={Colors.gray} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
