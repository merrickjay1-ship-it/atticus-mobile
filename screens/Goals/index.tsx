import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GoalsListScreen from './GoalsListScreen';
import GoalDetailScreen from './GoalDetailScreen';

export type GoalsStackParamList = {
  GoalsList: undefined;
  GoalDetail: { id: string };
};

const Stack = createNativeStackNavigator<GoalsStackParamList>();

export default function GoalsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="GoalsList"
        component={GoalsListScreen}
        options={{ title: 'Goals' }}
      />
      <Stack.Screen
        name="GoalDetail"
        component={GoalDetailScreen}
        options={{ title: 'Goal' }}
      />
    </Stack.Navigator>
  );
}
