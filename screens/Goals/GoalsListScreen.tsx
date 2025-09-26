import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { GoalsStackParamList } from './index';

type Nav = NativeStackNavigationProp<GoalsStackParamList, 'GoalsList'>;

const DATA = [
  { id: 'goal_1', title: 'Emergency Fund $5k' },
  { id: 'goal_2', title: 'Pay off Card' },
  { id: 'goal_3', title: 'Roth IRA 2025 Max' },
];

export default function GoalsListScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('GoalDetail', { id: item.id })}
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        )}
        contentContainerStyle={{ padding: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  row: {
    backgroundColor: '#f6f6f6',
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: { fontSize: 16, fontWeight: '600' },
  chevron: { fontSize: 20, fontWeight: '600' },
});
