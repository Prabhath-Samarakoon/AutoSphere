import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/Auth/LoginScreen';
import RoleSelectionScreen from '../screens/Auth/RoleSelectionScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import SplashScreen from '../screens/Auth/SplashScreen';
import CustomerHomeScreen from '../screens/Customer/CustomerHomeScreen';
import VehicleSelectionScreen from '../screens/Customer/VehicleSelectionScreen';
import PickupScreen from '../screens/Customer/PickupScreen';
import FareScreen from '../screens/Customer/FareScreen';
import SearchingDriverScreen from '../screens/Customer/SearchingDriverScreen';
import DriverDetailsScreen from '../screens/Customer/DriverDetailsScreen';
import LiveTrackingScreen from '../screens/Customer/LiveTrackingScreen';
import TripSummaryScreen from '../screens/Customer/TripSummaryScreen';
import RatingScreen from '../screens/Customer/RatingScreen';
import NotificationScreen from '../screens/Customer/NotificationScreen';
import CustomerProfileScreen from '../screens/Customer/CustomerProfileScreen';
import DriverDashboardScreen from '../screens/Driver/DriverDashboardScreen';
import RideRequestScreen from '../screens/Driver/RideRequestScreen';
import NavigationToPickupScreen from '../screens/Driver/NavigationToPickupScreen';
import ArrivedScreen from '../screens/Driver/ArrivedScreen';
import NavigationToDestinationScreen from '../screens/Driver/NavigationToDestinationScreen';
import TripCompletedScreen from '../screens/Driver/TripCompletedScreen';
import EarningsScreen from '../screens/Driver/EarningsScreen';
import ProfileScreen from '../screens/Driver/ProfileScreen';
import DriverProfileScreen from '../screens/Driver/DriverProfileScreen';
import FleetDashboardScreen from '../screens/Fleet/FleetDashboardScreen';
import VehicleListScreen from '../screens/Fleet/VehicleListScreen';
import DriverListScreen from '../screens/Fleet/DriverListScreen';
import ReportsScreen from '../screens/Fleet/ReportsScreen';
import ActivityLogsScreen from '../screens/Fleet/ActivityLogsScreen';
import FleetSettingsScreen from '../screens/Fleet/FleetSettingsScreen';
import FleetProfileScreen from '../screens/Fleet/FleetProfileScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Splash">
      {/* ── Auth Screens ── */}
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RoleSelection"
        component={RoleSelectionScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ headerShown: false }}
      />

      {/* ── Customer Screens ── */}
      <Stack.Screen
        name="CustomerHome"
        component={CustomerHomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="VehicleSelection"
        component={VehicleSelectionScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Pickup"
        component={PickupScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Fare"
        component={FareScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SearchingDriver"
        component={SearchingDriverScreen}
        options={{ title: 'Finding Driver', headerShown: false }}
      />
      <Stack.Screen
        name="DriverDetails"
        component={DriverDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="LiveTracking"
        component={LiveTrackingScreen}
        options={{ title: 'Live Tracking', headerShown: false }}
      />
      <Stack.Screen
        name="TripSummary"
        component={TripSummaryScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Rating"
        component={RatingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Notification"
        component={NotificationScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CustomerProfile"
        component={CustomerProfileScreen}
        options={{ headerShown: false }}
      />

      {/* ── Driver Screens ── */}
      <Stack.Screen
        name="DriverDashboard"
        component={DriverDashboardScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RideRequest"
        component={RideRequestScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NavigationToPickup"
        component={NavigationToPickupScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Arrived"
        component={ArrivedScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NavigationToDestination"
        component={NavigationToDestinationScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TripCompleted"
        component={TripCompletedScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Earnings"
        component={EarningsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      
      {/* ── Fleet Screens ── */}
      <Stack.Screen
        name="FleetDashboard"
        component={FleetDashboardScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="VehicleList"
        component={VehicleListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DriverList"
        component={DriverListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Reports"
        component={ReportsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ActivityLogs"
        component={ActivityLogsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="FleetSettingsScreen"
        component={FleetSettingsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DriverProfileScreen"
        component={DriverProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="FleetProfileScreen"
        component={FleetProfileScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
