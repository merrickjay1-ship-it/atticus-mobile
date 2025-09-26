import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TransactionsListScreen from './TransactionsListScreen';
import TransactionDetailScreen from './TransactionDetailScreen';

export type TransactionsStackParamList = {
  TransactionsList: undefined;
  TransactionDetail: { id: string };
};

const Stack = createNativeStackNavigator<TransactionsStackParamList>();

export default function TransactionsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TransactionsList"
        component={TransactionsListScreen}
        options={{ title: 'Transactions' }}
      />
      <Stack.Screen
        name="TransactionDetail"
        component={TransactionDetailScreen}
        options={{ title: 'Transaction' }}
      />
    </Stack.Navigator>
  );
}
