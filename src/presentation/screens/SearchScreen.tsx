import React, { useState } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity,
  Image, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { mockProducts } from '../../infrastructure/data/mockProducts';
import { useApp } from '../context/AppContext';
import { RootStackParams } from '../navigation/AppNavigator';

// ESTILOS
import { s } from '../styles/SearchScreenStyles';

type Nav = NativeStackNavigationProp<RootStackParams>;

const filters = [
  'Todos',
  'Electrónica',
  'Moda',
  'Hogar',
  'Deportes',
  'Libros',
  'Juguetes',
  'Belleza',
  'Alimentos'
];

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
          renderItem={({ item }) => {
            const imageUri = item.img || (item as any).image;
            const originalPrice = item.original || (item.price ? item.price * 1.2 : 0);
            const discountPercent = item.original && item.price
              ? Math.round((1 - item.price / item.original) * 100)
              : 15;

            return (
              <TouchableOpacity style={s.card} onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
                <Image source={{ uri: imageUri }} style={s.cardImg} />

                {item.badge && <View style={s.badge}><Text style={s.badgeText}>{item.badge}</Text></View>}

                <View style={s.cardInfo}>
                  <Text style={s.cardName} numberOfLines={2}>{item.name}</Text>
                  <View style={s.stars}>
                    {[1, 2, 3, 4, 5].map(n => (
                      <Ionicons key={n} name="star" size={11} color={n <= (item.rating || 4) ? '#febd69' : '#e5e7eb'} />
                    ))}
                    <Text style={s.ratingText}>{item.rating || 4.5} ({item.reviews || 100})</Text>
                  </View>

                  {item.prime && <Text style={s.prime}>prime · Envío gratis</Text>}

                  <View style={s.priceRow}>
                    <Text style={s.price}>${item.price?.toFixed(2)}</Text>
                    {originalPrice > 0 && <Text style={s.original}>${originalPrice.toFixed(2)}</Text>}
                    <Text style={s.discount}>-{discountPercent}%</Text>
                  </View>
                </View>

                <TouchableOpacity onPress={() => toggleWishlist(item.id)} style={{ padding: 4 }}>
                  <Ionicons name={wishlist.includes(item.id) ? 'heart' : 'heart-outline'} size={18} color={wishlist.includes(item.id) ? '#ef4444' : '#d1d5db'} />
                </TouchableOpacity>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}