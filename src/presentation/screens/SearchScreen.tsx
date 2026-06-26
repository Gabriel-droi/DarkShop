import React, { useState } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity,
  Image, StyleSheet, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { mockProducts } from '../../infrastructure/data/mockProducts';
import { useApp } from '../context/AppContext';
import { RootStackParams } from '../navigation/AppNavigator';

type Nav = NativeStackNavigationProp<RootStackParams>;

const filters = ['Todos', 'Electrónica', 'Moda', 'Hogar', 'Deportes'];

export default function SearchScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<any>();
  const { wishlist, toggleWishlist } = useApp();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState(route.params?.category ?? 'Todos');

  const filtered = mockProducts.filter(p => {
    const matchQ = query === '' || p.name.toLowerCase().includes(query.toLowerCase());
    const matchF = activeFilter === 'Todos' || p.category === activeFilter;
    return matchQ && matchF;
  });

  return (
    <SafeAreaView style={s.safe}>
      {/* Search bar */}
      <View style={s.header}>
        <View style={s.searchRow}>
          <Ionicons name="search" size={16} color="#febd69" />
          <TextInput
            style={s.input}
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar en DarkShop"
            placeholderTextColor="#9ca3af"
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close" size={16} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </View>
        {/* Filters */}
        <FlatList
          horizontal showsHorizontalScrollIndicator={false}
          data={filters}
          keyExtractor={i => i}
          contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingVertical: 10 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[s.filterBtn, activeFilter === item && s.filterBtnActive]}
              onPress={() => setActiveFilter(item)}
            >
              <Text style={[s.filterText, activeFilter === item && s.filterTextActive]}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Results count */}
      <View style={s.resultsBar}>
        <Text style={s.resultsText}>{filtered.length} resultados</Text>
      </View>

      {/* List */}
      {filtered.length === 0 ? (
        <View style={s.empty}>
          <Text style={{ fontSize: 40 }}>🔍</Text>
          <Text style={s.emptyTitle}>Sin resultados</Text>
          <TouchableOpacity onPress={() => { setQuery(''); setActiveFilter('Todos'); }} style={s.clearBtn}>
            <Text style={s.clearBtnText}>Limpiar filtros</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={i => String(i.id)}
          contentContainerStyle={{ padding: 12, gap: 10 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={s.card} onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
              <Image source={{ uri: item.img }} style={s.cardImg} />
              {item.badge && <View style={s.badge}><Text style={s.badgeText}>{item.badge}</Text></View>}
              <View style={s.cardInfo}>
                <Text style={s.cardName} numberOfLines={2}>{item.name}</Text>
                <View style={s.stars}>
                  {[1,2,3,4,5].map(n => (
                    <Ionicons key={n} name="star" size={11} color={n <= item.rating ? '#febd69' : '#e5e7eb'} />
                  ))}
                  <Text style={s.ratingText}>{item.rating} ({item.reviews})</Text>
                </View>
                {item.prime && <Text style={s.prime}>prime · Envío gratis</Text>}
                <View style={s.priceRow}>
                  <Text style={s.price}>${item.price.toFixed(2)}</Text>
                  <Text style={s.original}>${item.original.toFixed(2)}</Text>
                  <Text style={s.discount}>-{Math.round((1 - item.price / item.original) * 100)}%</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => toggleWishlist(item.id)} style={{ padding: 4 }}>
                <Ionicons name={wishlist.includes(item.id) ? 'heart' : 'heart-outline'} size={18} color={wishlist.includes(item.id) ? '#ef4444' : '#d1d5db'} />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f8' },
  header: { backgroundColor: '#131921' },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', margin: 12, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10 },
  input: { flex: 1, fontSize: 14, color: '#111827' },
  filterBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: '#37475A' },
  filterBtnActive: { backgroundColor: '#febd69' },
  filterText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  filterTextActive: { color: '#131921' },
  resultsBar: { backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  resultsText: { fontSize: 12, color: '#6b7280' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  clearBtn: { backgroundColor: '#febd69', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12 },
  clearBtnText: { color: '#131921', fontWeight: '700' },
  card: { backgroundColor: '#fff', borderRadius: 14, flexDirection: 'row', overflow: 'hidden', borderWidth: 1, borderColor: '#f0f0f0', padding: 10, gap: 10, alignItems: 'flex-start' },
  cardImg: { width: 90, height: 90, borderRadius: 10, resizeMode: 'cover', backgroundColor: '#f3f4f6' },
  badge: { position: 'absolute', top: 10, left: 10, backgroundColor: '#febd69', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  badgeText: { fontSize: 9, fontWeight: '800', color: '#131921' },
  cardInfo: { flex: 1, gap: 4 },
  cardName: { fontSize: 13, fontWeight: '500', color: '#111827', lineHeight: 18 },
  stars: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  ratingText: { fontSize: 10, color: '#6b7280', marginLeft: 4 },
  prime: { fontSize: 10, color: '#0ea5e9', fontWeight: '700' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  price: { fontSize: 15, fontWeight: '800', color: '#111827' },
  original: { fontSize: 11, color: '#9ca3af', textDecorationLine: 'line-through' },
  discount: { fontSize: 11, color: '#dc2626', fontWeight: '700' },
});
