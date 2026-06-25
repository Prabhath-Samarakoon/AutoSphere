import React, { useState } from 'react';
import { 
  View, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  Switch, 
  TouchableOpacity, 
  Modal, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Card from '../../components/Card/Card';
import { Colors } from '../../theme';
import { styles } from './FleetSettingsScreen.styles';

export default function FleetSettingsScreen() {
  const navigation = useNavigation();

  // General Settings States
  const [companyName, setCompanyName] = useState('AutoSphere Logistics Ltd');
  const [fleetName, setFleetName] = useState('Colombo Central Hub');
  const [currency, setCurrency] = useState('Rs.');

  // Notification States
  const [rideAlerts, setRideAlerts] = useState(true);
  const [maintenanceAlerts, setMaintenanceAlerts] = useState(true);
  const [revenueReports, setRevenueReports] = useState(false);
  const [driverStatus, setDriverStatus] = useState(true);

  // Fleet Preference States
  const [vehicleStatus, setVehicleStatus] = useState('Online');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState('1m');

  // Modal States
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');

  const handleLogout = () => {
    navigation.replace('RoleSelection');
  };

  const openModal = (type) => {
    setModalType(type);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={styles.backButton}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={24} color={Colors.black} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Fleet Settings</Text>
          <Text style={styles.headerSubtitle}>
            Configure your fleet management preferences
          </Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Section: GENERAL */}
          <Text style={styles.sectionHeaderTitle}>General</Text>
          <Card style={styles.sectionCard}>
            <Text style={styles.inputLabel}>Company Name</Text>
            <Input 
              placeholder="Enter company name"
              value={companyName}
              onChangeText={setCompanyName}
              style={styles.inputOverride}
              containerStyle={{ marginBottom: 0 }}
            />

            <Text style={[styles.inputLabel, { marginTop: 12 }]}>Fleet Name</Text>
            <Input 
              placeholder="Enter fleet name"
              value={fleetName}
              onChangeText={setFleetName}
              style={styles.inputOverride}
              containerStyle={{ marginBottom: 0 }}
            />

            <View style={styles.currencyRow}>
              <Text style={styles.currencyLabel}>Default Currency</Text>
              <View style={styles.segmentContainer}>
                {['Rs.', '$'].map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[
                      styles.segmentButton,
                      currency === opt ? styles.segmentButtonActive : styles.segmentButtonInactive
                    ]}
                    onPress={() => setCurrency(opt)}
                  >
                    <Text style={[
                      styles.segmentText,
                      currency === opt ? styles.segmentTextActive : styles.segmentTextInactive
                    ]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </Card>

          {/* Section: NOTIFICATIONS */}
          <Text style={styles.sectionHeaderTitle}>Notifications</Text>
          <Card style={styles.sectionCard}>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Ride Alerts</Text>
              <Switch 
                value={rideAlerts}
                onValueChange={setRideAlerts}
                trackColor={{ false: '#E2E8F0', true: '#FED7AA' }}
                thumbColor={rideAlerts ? Colors.primary : '#94A3B8'}
              />
            </View>

            <View style={styles.row}>
              <Text style={styles.rowLabel}>Maintenance Alerts</Text>
              <Switch 
                value={maintenanceAlerts}
                onValueChange={setMaintenanceAlerts}
                trackColor={{ false: '#E2E8F0', true: '#FED7AA' }}
                thumbColor={maintenanceAlerts ? Colors.primary : '#94A3B8'}
              />
            </View>

            <View style={styles.row}>
              <Text style={styles.rowLabel}>Revenue Reports</Text>
              <Switch 
                value={revenueReports}
                onValueChange={setRevenueReports}
                trackColor={{ false: '#E2E8F0', true: '#FED7AA' }}
                thumbColor={revenueReports ? Colors.primary : '#94A3B8'}
              />
            </View>

            <View style={[styles.row, styles.rowLast]}>
              <Text style={styles.rowLabel}>Driver Status Updates</Text>
              <Switch 
                value={driverStatus}
                onValueChange={setDriverStatus}
                trackColor={{ false: '#E2E8F0', true: '#FED7AA' }}
                thumbColor={driverStatus ? Colors.primary : '#94A3B8'}
              />
            </View>
          </Card>

          {/* Section: FLEET PREFERENCES */}
          <Text style={styles.sectionHeaderTitle}>Fleet Preferences</Text>
          <Card style={styles.sectionCard}>
            <Text style={styles.rowLabel}>Default Vehicle Status</Text>
            <View style={styles.preferenceSelector}>
              {['Online', 'Offline', 'Maintenance'].map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[
                    styles.prefButton,
                    vehicleStatus === opt ? styles.prefButtonActive : styles.prefButtonInactive
                  ]}
                  onPress={() => setVehicleStatus(opt)}
                >
                  <Text style={[
                    styles.prefText,
                    vehicleStatus === opt ? styles.prefTextActive : styles.prefTextInactive
                  ]}>
                    {opt === 'Maintenance' ? 'Maint.' : opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.row}>
              <Text style={styles.rowLabel}>Auto Refresh Dashboard</Text>
              <Switch 
                value={autoRefresh}
                onValueChange={setAutoRefresh}
                trackColor={{ false: '#E2E8F0', true: '#FED7AA' }}
                thumbColor={autoRefresh ? Colors.primary : '#94A3B8'}
              />
            </View>

            <Text style={[styles.rowLabel, { marginTop: 12 }]}>Analytics Refresh Interval</Text>
            <View style={styles.preferenceSelector}>
              {['30s', '1m', '5m'].map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[
                    styles.prefButton,
                    refreshInterval === opt ? styles.prefButtonActive : styles.prefButtonInactive
                  ]}
                  onPress={() => setRefreshInterval(opt)}
                >
                  <Text style={[
                    styles.prefText,
                    refreshInterval === opt ? styles.prefTextActive : styles.prefTextInactive
                  ]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Card>

          {/* Section: ACCOUNT */}
          <Text style={styles.sectionHeaderTitle}>Account</Text>
          <Card style={styles.sectionCard}>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Manager Profile</Text>
              <Text style={styles.rowValueText}>Kamal Perera</Text>
            </View>

            <TouchableOpacity style={styles.row} onPress={() => openModal('password')}>
              <Text style={styles.rowLabel}>Change Password</Text>
              <View style={styles.rowTappable}>
                <Ionicons name="chevron-forward" size={16} color={Colors.gray} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.row, styles.rowLast]} onPress={() => openModal('about')}>
              <Text style={styles.rowLabel}>About AutoSphere</Text>
              <View style={styles.rowTappable}>
                <Ionicons name="information-circle-outline" size={18} color={Colors.gray} />
              </View>
            </TouchableOpacity>
          </Card>

          {/* Logout Action Button */}
          <Button 
            title="Logout"
            variant="danger"
            onPress={handleLogout}
            style={styles.logoutButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Modal for Password / About Info */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIconCircle}>
              <Ionicons 
                name={modalType === 'password' ? 'lock-closed' : 'information-circle'} 
                size={28} 
                color={Colors.primary} 
              />
            </View>
            <Text style={styles.modalTitle}>
              {modalType === 'password' ? 'Change Password' : 'About AutoSphere'}
            </Text>
            <Text style={styles.modalMessage}>
              {modalType === 'password' 
                ? 'Password modification is disabled in demo mode. Please evaluate other interactive console screens.' 
                : `AutoSphere Console v1.0\nEnterprise Ride & Fleet Management Platform\n\nThis launcher is provided for assignment evaluation.`
              }
            </Text>
            <TouchableOpacity 
              style={styles.modalButton} 
              onPress={closeModal}
              activeOpacity={0.8}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
