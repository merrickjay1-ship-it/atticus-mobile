import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { TransactionsStackParamList } from './index';

type Nav = NativeStackNavigationProp<TransactionsStackParamList, 'TransactionsList'>;

const DATA = [
  { id: 'tx_1001', title: 'Coffee at Blue Bottle', amount: -4.75 },
  { id: 'tx_1002', title: 'Groceries',              amount: -62.13 },
  { id: 'tx_1003', title: 'Paycheck',               amount: 1850.00 },
];

export default function TransactionsListScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('TransactionDetail', { id: item.id })}
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={[styles.amount, { color: item.amount < 0 ? '#d00' : '#0a0' }]}>
              {item.amount < 0 ? '-' : '+'}${Math.abs(item.amount).toFixed(2)}
            </Text>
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
  amount: { fontSize: 16, fontWeight: '600' },
});
