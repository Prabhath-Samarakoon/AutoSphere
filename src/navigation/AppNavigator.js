import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/Auth/LoginScreen';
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
    </Stack.Navigator>
  );
}
