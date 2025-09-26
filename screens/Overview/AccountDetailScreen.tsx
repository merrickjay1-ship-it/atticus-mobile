import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { OverviewStackParamList } from './index';

type DetailRoute = RouteProp<OverviewStackParamList, 'AccountDetail'>;

export default function AccountDetailScreen() {
  const { params: { id } } = useRoute<DetailRoute>();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account</Text>
      <Text>ID: {id}</Text>
      <Text style={{ marginTop: 8 }}>Account-specific charts and details will go here…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, alignItems:'center', justifyContent:'center', backgroundColor:'#fff' },
  title: { fontSize:22, fontWeight:'600', marginBottom:8 },
});
