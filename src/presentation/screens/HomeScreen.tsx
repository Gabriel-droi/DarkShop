import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  StyleSheet, FlatList, SafeAreaView, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { mockProducts } from '../../infrastructure/data/mockProducts';
import { RootStackParams } from '../navigation/AppNavigator';

// 1. IMPORTACIÓN DEL CHATBOT AGREGADA AQUÍ:
import { ChatBot } from '../components/ChatBot';

const { width } = Dimensions.get('window');
type Nav = NativeStackNavigationProp<RootStackParams>;

const banners = [
  { id: 1, title: 'Gran Venta de Electrónica', sub: 'Hasta 50% de descuento', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=250&fit=crop', cat: 'Electrónica' },
  { id: 2, title: 'Moda Primavera 2026', sub: 'Nuevas colecciones', img: 'https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?w=600&h=250&fit=crop', cat: 'Moda' },
  { id: 3, title: 'Hogar & Decoración', sub: 'Transforma tu espacio', img: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&h=250&fit=crop', cat: 'Hogar' },
];

const categories = [
  { name: 'Electrónica', emoji: '📱' }, { name: 'Moda', emoji: '👗' },
  { name: 'Hogar', emoji: '🏠' }, { name: 'Deportes', emoji: '⚽' },
  { name: 'Libros', emoji: '📚' }, { name: 'Juguetes', emoji: '🧸' },
  { name: 'Belleza', emoji: '💄' }, { name: 'Más', emoji: '⋯' },
];

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { cartCount, wishlist, toggleWishlist } = useApp();
  const [bannerIndex, setBannerIndex] = useState(0);

  return (
    <SafeAreaView style={s.safe}>
      {/* Header */}
      <View style={s.header}>
        <View style={s.headerLeft}>
          <Ionicons name="location-outline" size={14} color="#febd69" />
          <Text style={s.deliverTo}>Entregar en</Text>
          <Text style={s.city}>Nicaragua</Text>
        </View>
        <View style={s.headerRight}>
          <Ionicons name="notifications-outline" size={22} color="#fff" />
          <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'Cart' } as any)} style={s.cartBtn}>
            <Ionicons name="cart-outline" size={22} color="#fff" />
            {cartCount > 0 && <View style={s.cartBadge}><Text style={s.cartBadgeText}>{cartCount}</Text></View>}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search bar */}
      <TouchableOpacity style={s.searchBar} onPress={() => navigation.navigate('Main', { screen: 'Search' } as any)}>
        <Ionicons name="search" size={18} color="#febd69" />
        <Text style={s.searchText}>Buscar en DarkShop</Text>
        <Text style={s.searchAll}>Todo</Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <FlatList
          horizontal pagingEnabled showsHorizontalScrollIndicator={false}
          data={banners}
          keyExtractor={i => String(i.id)}
          onMomentumScrollEnd={e => setBannerIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
          renderItem={({ item }) => (
            <TouchableOpacity activeOpacity={0.9} style={{ width }} onPress={() => navigation.navigate('Main', { screen: 'Search', params: { category: item.cat } } as any)}>
              <Image source={{ uri: item.img }} style={s.bannerImg} />
              <View style={s.bannerOverlay}>
                <Text style={s.bannerSub}>{item.sub}</Text>
                <Text style={s.bannerTitle}>{item.title}</Text>
                <View style={s.bannerBtn}><Text style={s.bannerBtnText}>Ver ofertas</Text></View>
              </View>
            </TouchableOpacity>
          )}
        />
        {/* Dots */}
        <View style={s.dots}>
          {banners.map((_, i) => <View key={i} style={[s.dot, i === bannerIndex && s.dotActive]} />)}
        </View>

        {/* Categories */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Categorías</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'Search' } as any)}>
              <Text style={s.seeAll}>Ver todas</Text>
            </TouchableOpacity>
          </View>
          <View style={s.catGrid}>
            {categories.map(cat => (
              <TouchableOpacity key={cat.name} style={s.catItem} onPress={() => navigation.navigate('Main', { screen: 'Search', params: { category: cat.name } } as any)}>
                <View style={s.catEmoji}><Text style={{ fontSize: 26 }}>{cat.emoji}</Text></View>
                <Text style={s.catName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Flash deals */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="flash" size={16} color="#febd69" />
              <Text style={s.sectionTitle}>Ofertas del día</Text>
              <View style={s.timerBadge}><Text style={s.timerText}>03:42:17</Text></View>
            </View>
            <TouchableOpacity><Text style={s.seeAll}>Ver todas</Text></TouchableOpacity>
          </View>
          <FlatList
            horizontal showsHorizontalScrollIndicator={false}
            data={mockProducts}
            keyExtractor={i => String(i.id)}
            contentContainerStyle={{ paddingLeft: 16, gap: 12 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={s.productCard} onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
                <Image source={{ uri: item.img }} style={s.productCardImg} />
                {item.discount && <View style={s.discountBadge}><Text style={s.discountText}>-{item.discount}%</Text></View>}
                <TouchableOpacity style={s.wishBtn} onPress={() => toggleWishlist(item.id)}>
                  <Ionicons name={wishlist.includes(item.id) ? 'heart' : 'heart-outline'} size={14} color={wishlist.includes(item.id) ? '#ef4444' : '#9ca3af'} />
                </TouchableOpacity>
                <View style={{ padding: 8 }}>
                  <Text style={s.productName} numberOfLines={2}>{item.name}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginVertical: 2 }}>
                    <Ionicons name="star" size={10} color="#febd69" />
                    <Text style={s.ratingText}>{item.rating}</Text>
                  </View>
                  <Text style={s.price}>${item.price.toFixed(2)}</Text>
                  <Text style={s.originalPrice}>${item.original.toFixed(2)}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Recommended */}
        <View style={[s.section, { paddingBottom: 100 }]}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Recomendados</Text>
            <TouchableOpacity><Text style={s.seeAll}>Ver más</Text></TouchableOpacity>
          </View>
          <View style={s.recGrid}>
            {mockProducts.map(item => (
              <TouchableOpacity key={item.id} style={s.recCard} onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
                <Image source={{ uri: item.img }} style={s.recImg} />
                <TouchableOpacity style={s.recWish} onPress={() => toggleWishlist(item.id)}>
                  <Ionicons name={wishlist.includes(item.id) ? 'heart' : 'heart-outline'} size={14} color={wishlist.includes(item.id) ? '#ef4444' : '#9ca3af'} />
                </TouchableOpacity>
                <View style={{ padding: 10 }}>
                  <Text style={s.productName} numberOfLines={2}>{item.name}</Text>
                  <Text style={s.price}>${item.price.toFixed(2)}</Text>
                  {item.prime && <Text style={s.prime}>prime · Envío gratis</Text>}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* 2. EL COMPONENTE CHATBOT SE AGREGÓ AQUÍ (Al final de la pantalla pero antes de cerrar el SafeAreaView) */}
      <ChatBot />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f8' },
  header: { backgroundColor: '#131921', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 10 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  deliverTo: { color: '#d1d5db', fontSize: 12 },
  city: { color: '#fff', fontSize: 12, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  cartBtn: { position: 'relative' },
  cartBadge: { position: 'absolute', top: -6, right: -6, backgroundColor: '#febd69', borderRadius: 8, width: 16, height: 16, alignItems: 'center', justifyContent: 'center' },
  cartBadgeText: { fontSize: 9, fontWeight: '800', color: '#131921' },
  searchBar: { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', marginHorizontal: 0, paddingHorizontal: 12, paddingVertical: 10, gap: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  searchText: { flex: 1, color: '#9ca3af', fontSize: 14 },
  searchAll: { color: '#febd69', fontSize: 12, fontWeight: '600' },
  bannerImg: { width, height: 180, resizeMode: 'cover' },
  bannerOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: 'rgba(0,0,0,0.45)' },
  bannerSub: { color: '#febd69', fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  bannerTitle: { color: '#fff', fontSize: 18, fontWeight: '800', marginVertical: 4 },
  bannerBtn: { backgroundColor: '#febd69', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, alignSelf: 'flex-start' },
  bannerBtnText: { color: '#131921', fontSize: 12, fontWeight: '700' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, paddingVertical: 8, backgroundColor: '#fff' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(0,0,0,0.2)' },
  dotActive: { width: 16, backgroundColor: '#febd69' },
  section: { backgroundColor: '#fff', marginTop: 8, padding: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#111827' },
  seeAll: { fontSize: 12, color: '#007185' },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  catItem: { width: '25%', alignItems: 'center', paddingVertical: 8, gap: 6 },
  catEmoji: { width: 48, height: 48, backgroundColor: '#f3f4f6', borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  catName: { fontSize: 11, color: '#374151', textAlign: 'center' },
  timerBadge: { backgroundColor: '#dc2626', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  timerText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  productCard: { width: 144, backgroundColor: '#f9fafb', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#f0f0f0' },
  productCardImg: { width: 144, height: 128, resizeMode: 'cover' },
  discountBadge: { position: 'absolute', top: 6, left: 6, backgroundColor: '#dc2626', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 20 },
  discountText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  wishBtn: { position: 'absolute', top: 6, right: 6, backgroundColor: '#fff', width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  productName: { fontSize: 12, fontWeight: '500', color: '#111827', lineHeight: 16 },
  ratingText: { fontSize: 10, color: '#6b7280' },
  price: { fontSize: 14, fontWeight: '700', color: '#111827' },
  originalPrice: { fontSize: 10, color: '#9ca3af', textDecorationLine: 'line-through' },
  prime: { fontSize: 10, color: '#0ea5e9', fontWeight: '700' },
  recGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  recCard: { width: '47%', backgroundColor: '#f9fafb', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#f0f0f0' },
  recImg: { width: '100%', height: 140, resizeMode: 'cover' },
  recWish: { position: 'absolute', top: 8, right: 8, backgroundColor: '#fff', width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});