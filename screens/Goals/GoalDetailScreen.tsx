import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { GoalsStackParamList } from './index';

type DetailRoute = RouteProp<GoalsStackParamList, 'GoalDetail'>;

export default function GoalDetailScreen() {
  const route = useRoute<DetailRoute>();
  const { id } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Goal</Text>
      <Text>ID: {id}</Text>
      <Text style={{ marginTop: 8 }}>Goal details will go here…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 8 },
});
