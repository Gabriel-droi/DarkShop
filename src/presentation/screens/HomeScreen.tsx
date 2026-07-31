import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image, FlatList,
  SafeAreaView, Dimensions, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { mockProducts } from '../../infrastructure/data/mockProducts';
import { RootStackParams } from '../navigation/AppNavigator';

// IMPORTACIÓN DE LA API
import { getProducts } from "../../infrastructure/services/api";

// CHATBOT
import { ChatBot } from '../components/ChatBot';

// ESTILOS
import { s } from '../styles/HomeScreenStyles';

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
  { name: 'Belleza', emoji: '💄' }, { name: 'Alimentos', emoji: '🍎' },
];

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { cartCount, wishlist, toggleWishlist } = useApp();
  const [bannerIndex, setBannerIndex] = useState(0);

  // ESTADOS PARA LOS PRODUCTOS Y EL CARGANDO
  const [products, setProducts] = useState<any[]>(mockProducts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getProducts();
        
        // Extraemos los productos ya sea que la API responda un Array directo o un objeto { products: [...] }
        const productList = Array.isArray(data) ? data : data?.products;

        if (productList && productList.length > 0) {
          setProducts(productList);
        } else {
          setProducts(mockProducts);
        }
      } catch (error) {
        console.log("Error al conectar con la API, usando mockProducts locales:", error);
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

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
            <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'Search' } as any)}>
              <Text style={s.seeAll}>Ver todas</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator size="large" color="#febd69" style={{ marginVertical: 20 }} />
          ) : (
            <FlatList
              horizontal showsHorizontalScrollIndicator={false}
              data={products}
              keyExtractor={i => String(i.id)}
              contentContainerStyle={{ paddingLeft: 16, gap: 12 }}
              renderItem={({ item }) => {
                const imgUri = item.img || item.image;
                return (
                  <View style={s.productCard}>
                    <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
                      <Image source={{ uri: imgUri }} style={s.productCardImg} />
                    </TouchableOpacity>
                    {item.discount && <View style={s.discountBadge}><Text style={s.discountText}>-{item.discount}%</Text></View>}
                    <TouchableOpacity style={s.wishBtn} onPress={() => toggleWishlist(item.id)}>
                      <Ionicons name={wishlist.includes(item.id) ? 'heart' : 'heart-outline'} size={14} color={wishlist.includes(item.id) ? '#ef4444' : '#9ca3af'} />
                    </TouchableOpacity>
                    <View style={{ padding: 8 }}>
                      <Text style={s.productName} numberOfLines={2}>{item.name}</Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginVertical: 2 }}>
                        <Ionicons name="star" size={10} color="#febd69" />
                        <Text style={s.ratingText}>{item.rating || 4.5}</Text>
                      </View>
                      <Text style={s.price}>${item.price?.toFixed(2)}</Text>
                      {item.original && <Text style={s.originalPrice}>${item.original.toFixed(2)}</Text>}
                    </View>
                  </View>
                );
              }}
            />
          )}
        </View>

        {/* Recommended */}
        <View style={[s.section, { paddingBottom: 100 }]}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Recomendados</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'Search' } as any)}>
              <Text style={s.seeAll}>Ver más</Text>
            </TouchableOpacity>
          </View>
          <View style={s.recGrid}>
            {products.map(item => {
              const imgUri = item.img || item.image;
              return (
                <View key={item.id} style={s.recCard}>
                  <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
                    <Image source={{ uri: imgUri }} style={s.recImg} />
                  </TouchableOpacity>
                  <TouchableOpacity style={s.recWish} onPress={() => toggleWishlist(item.id)}>
                    <Ionicons name={wishlist.includes(item.id) ? 'heart' : 'heart-outline'} size={14} color={wishlist.includes(item.id) ? '#ef4444' : '#9ca3af'} />
                  </TouchableOpacity>
                  <View style={{ padding: 10 }}>
                    <Text style={s.productName} numberOfLines={2}>{item.name}</Text>
                    <Text style={s.price}>${item.price?.toFixed(2)}</Text>
                    {item.prime && <Text style={s.prime}>prime · Envío gratis</Text>}
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* CHATBOT */}
      <ChatBot />
    </SafeAreaView>
  );
}