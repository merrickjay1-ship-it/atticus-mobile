import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OverviewStackParamList } from './index';

type Nav = NativeStackNavigationProp<OverviewStackParamList, 'OverviewHome'>;

const ACCOUNTS = [
  { id: 'chk', name: 'Checking', balance: 1240.55 },
  { id: 'sav', name: 'Savings', balance: 5200.00 },
  { id: 'cc',  name: 'Credit Card', balance: -312.47 },
];

export default function OverviewHomeScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <View style={styles.container}>
      <FlatList
        data={ACCOUNTS}
        keyExtractor={(a) => a.id}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('AccountDetail', { id: item.id })}
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}
          >
            <Text style={styles.title}>{item.name}</Text>
            <Text style={[styles.amount, { color: item.balance < 0 ? '#d00' : '#0a0' }]}>
              ${item.balance.toFixed(2)}
            </Text>
          </Pressable>
        )}
        contentContainerStyle={{ padding: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#fff' },
  row: { backgroundColor:'#f6f6f6', borderRadius:10, padding:14, flexDirection:'row', justifyContent:'space-between' },
  title: { fontSize:16, fontWeight:'600' },
  amount: { fontSize:16, fontWeight:'600' },
});
