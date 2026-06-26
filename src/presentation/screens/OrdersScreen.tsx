import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { mockProducts } from '../../infrastructure/data/mockProducts';

const orders = [
  { id: 'DS-7823041', date: '12 jun 2026', total: 279.99, status: 'Entregado', productId: 1 },
  { id: 'DS-7812930', date: '5 jun 2026', total: 179.98, status: 'En camino', productId: 3 },
  { id: 'DS-7801205', date: '28 may 2026', total: 1099.00, status: 'Entregado', productId: 2 },
  { id: 'DS-7798340', date: '15 may 2026', total: 34.99, status: 'Entregado', productId: 4 },
];

const statusStyle: Record<string, { bg: string; color: string }> = {
  'Entregado': { bg: '#f0fdf4', color: '#16a34a' },
  'En camino': { bg: '#eff6ff', color: '#007185' },
  'Procesando': { bg: '#fffbeb', color: '#d97706' },
};

export default function OrdersScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color="#fff" /></TouchableOpacity>
        <Text style={s.headerTitle}>Mis pedidos</Text>
        <Ionicons name="cube-outline" size={22} color="#febd69" />
      </View>
      <FlatList
        data={orders}
        keyExtractor={i => i.id}
        contentContainerStyle={{ padding: 12, gap: 10 }}
        renderItem={({ item }) => {
          const product = mockProducts.find(p => p.id === item.productId);
          const st = statusStyle[item.status] ?? statusStyle['Procesando'];
          return (
            <TouchableOpacity style={s.card} onPress={() => navigation.navigate('ProductDetail', { productId: item.productId })}>
              <Image source={{ uri: product?.img }} style={s.img} />
              <View style={s.info}>
                <View style={s.topRow}>
                  <Text style={s.orderId}>{item.id}</Text>
                  <View style={[s.statusBadge, { backgroundColor: st.bg }]}>
                    <Text style={[s.statusText, { color: st.color }]}>{item.status}</Text>
                  </View>
                </View>
                <Text style={s.date}>{item.date}</Text>
                <View style={s.bottomRow}>
                  <Text style={s.total}>${item.total.toFixed(2)}</Text>
                  <Ionicons name="chevron-forward" size={16} color="#9ca3af" />
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f8' },
  header: { backgroundColor: '#131921', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  card: { backgroundColor: '#fff', borderRadius: 16, flexDirection: 'row', padding: 12, gap: 12, borderWidth: 1, borderColor: '#f0f0f0' },
  img: { width: 64, height: 64, borderRadius: 12, resizeMode: 'cover', backgroundColor: '#f3f4f6' },
  info: { flex: 1, gap: 4 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  orderId: { fontSize: 11, fontFamily: 'monospace', color: '#6b7280' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  statusText: { fontSize: 10, fontWeight: '700' },
  date: { fontSize: 11, color: '#9ca3af' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  total: { fontSize: 15, fontWeight: '800', color: '#111827' },
});