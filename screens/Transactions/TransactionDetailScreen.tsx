import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { TransactionsStackParamList } from './index';

type DetailRoute = RouteProp<TransactionsStackParamList, 'TransactionDetail'>;

export default function TransactionDetailScreen() {
  const route = useRoute<DetailRoute>();
  const { id } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transaction</Text>
      <Text>ID: {id}</Text>
      <Text style={{ marginTop: 8 }}>More details will go here…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 8 },
});
