import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import OverviewStack from './screens/Overview';          // ← use the stack
import TransactionsStack from './screens/Transactions';
import GoalsStack from './screens/Goals';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerTitleAlign: 'center',
          tabBarIcon: ({ focused, color, size }) => {
            let name: keyof typeof Ionicons.glyphMap = 'ellipse';
            if (route.name === 'Overview') name = focused ? 'home' : 'home-outline';
            else if (route.name === 'Transactions') name = focused ? 'card' : 'card-outline';
            else if (route.name === 'Goals') name = focused ? 'flag' : 'flag-outline';
            else if (route.name === 'Settings') name = focused ? 'settings' : 'settings-outline';
            return <Ionicons name={name} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#1e40af',
          tabBarInactiveTintColor: '#64748b',
        })}
      >
        <Tab.Screen name="Overview" component={OverviewStack} />
        <Tab.Screen name="Transactions" component={TransactionsStack} />
        <Tab.Screen name="Goals" component={GoalsStack} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
