import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OverviewHomeScreen from './OverviewHomeScreen';
import AccountDetailScreen from './AccountDetailScreen';

export type OverviewStackParamList = {
  OverviewHome: undefined;
  AccountDetail: { id: string };
};

const Stack = createNativeStackNavigator<OverviewStackParamList>();

export default function OverviewStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="OverviewHome" component={OverviewHomeScreen} options={{ title: 'Overview' }} />
      <Stack.Screen name="AccountDetail" component={AccountDetailScreen} options={{ title: 'Account' }} />
    </Stack.Navigator>
  );
}

