import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  StyleSheet, SafeAreaView, FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { mockProducts } from '../../infrastructure/data/mockProducts';
import { useApp } from '../context/AppContext';

const reviews = [
  { id: 1, user: 'Carlos M.', rating: 5, date: '15 may 2026', comment: 'Increíble producto. Vale cada centavo.', verified: true },
  { id: 2, user: 'Sofía R.', rating: 4, date: '10 may 2026', comment: 'Muy buena calidad, llegó rápido.', verified: true },
  { id: 3, user: 'Diego P.', rating: 5, date: '2 may 2026', comment: 'Los mejores que he tenido.', verified: false },
];

export default function ProductDetailScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const product = mockProducts.find(p => p.id === route.params?.productId) ?? mockProducts[0];

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = Math.round((1 - product.price / product.original) * 100);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <SafeAreaView style={s.safe}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color="#fff" /></TouchableOpacity>
        <Text style={s.headerCat}>{product.category}</Text>
        <View style={s.headerRight}>
          <TouchableOpacity onPress={() => toggleWishlist(product.id)}>
            <Ionicons name={isWishlisted ? 'heart' : 'heart-outline'} size={22} color={isWishlisted ? '#ef4444' : '#fff'} />
          </TouchableOpacity>
          <Ionicons name="share-outline" size={20} color="#fff" />
        </View>
      </View>

      <ScrollView>
        {/* Image */}
        <View>
          <Image source={{ uri: product.img }} style={s.mainImg} />
          {product.badge && <View style={s.badgeTop}><Text style={s.badgeText}>{product.badge}</Text></View>}
          <View style={s.discountBadge}><Text style={s.discountText}>-{discount}%</Text></View>
        </View>

        {/* Info */}
        <View style={s.section}>
          <Text style={s.brand}>{product.brand}</Text>
          <Text style={s.name}>{product.name}</Text>
          <View style={s.ratingRow}>
            {[1,2,3,4,5].map(n => <Ionicons key={n} name="star" size={14} color={n <= product.rating ? '#febd69' : '#e5e7eb'} />)}
            <Text style={s.ratingText}>{product.rating}</Text>
            <Text style={s.reviewCount}>({product.reviews.toLocaleString()} reseñas)</Text>
          </View>
          <View style={s.priceRow}>
            <Text style={s.price}>${product.price.toFixed(2)}</Text>
            <Text style={s.original}>${product.original.toFixed(2)}</Text>
            <Text style={s.saving}>Ahorras ${(product.original - product.price).toFixed(2)}</Text>
          </View>
          {product.prime && (
            <View style={s.primeRow}>
              <Text style={s.primeText}>prime</Text>
              <Text style={s.deliveryText}>Entrega mañana, <Text style={{ fontWeight: '700' }}>gratis</Text></Text>
            </View>
          )}
        </View>

        {/* Colors */}
        {product.colors && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Color</Text>
            <View style={s.colorsRow}>
              {product.colors.map((c, i) => (
                <TouchableOpacity key={i} onPress={() => setSelectedColor(i)}
                  style={[s.colorDot, { backgroundColor: c }, i === selectedColor && s.colorDotActive]} />
              ))}
            </View>
          </View>
        )}

        {/* Sizes */}
        {product.sizes && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Talla / Versión</Text>
            <FlatList horizontal showsHorizontalScrollIndicator={false} data={product.sizes} keyExtractor={i => i}
              contentContainerStyle={{ gap: 8 }}
              renderItem={({ item, index }) => (
                <TouchableOpacity onPress={() => setSelectedSize(index)}
                  style={[s.sizeBtn, index === selectedSize && s.sizeBtnActive]}>
                  <Text style={[s.sizeText, index === selectedSize && s.sizeTextActive]}>{item}</Text>
                </TouchableOpacity>
              )} />
          </View>
        )}

        {/* Quantity */}
        <View style={[s.section, { flexDirection: 'row', alignItems: 'center', gap: 16 }]}>
          <Text style={s.sectionTitle}>Cantidad:</Text>
          <View style={s.qtyRow}>
            <TouchableOpacity style={s.qtyBtn} onPress={() => setQuantity(q => Math.max(1, q - 1))}><Text style={s.qtyBtnText}>−</Text></TouchableOpacity>
            <Text style={s.qtyNum}>{quantity}</Text>
            <TouchableOpacity style={s.qtyBtn} onPress={() => setQuantity(q => q + 1)}><Text style={s.qtyBtnText}>+</Text></TouchableOpacity>
          </View>
        </View>

        {/* Shipping */}
        <View style={s.section}>
          {[
            { icon: 'car-outline', title: 'Envío gratis con Prime', sub: 'Llega mañana 16 jun' },
            { icon: 'shield-checkmark-outline', title: 'Garantía del comprador', sub: 'Devolución en 30 días' },
            { icon: 'refresh-outline', title: 'Devoluciones gratis', sub: 'Hasta 30 días' },
          ].map((item, i) => (
            <View key={i} style={s.shippingRow}>
              <Ionicons name={item.icon as any} size={16} color="#007185" />
              <View>
                <Text style={s.shippingTitle}>{item.title}</Text>
                <Text style={s.shippingSub}>{item.sub}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Description */}
        {product.description && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Descripción</Text>
            <Text style={s.desc} numberOfLines={showFullDesc ? undefined : 3}>{product.description}</Text>
            <TouchableOpacity onPress={() => setShowFullDesc(v => !v)}>
              <Text style={s.seeMore}>{showFullDesc ? 'Ver menos ▲' : 'Ver más ▼'}</Text>
            </TouchableOpacity>
            {product.features && product.features.map((f, i) => (
              <View key={i} style={s.featureRow}>
                <Ionicons name="checkmark" size={14} color="#febd69" />
                <Text style={s.featureText}>{f}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Reviews */}
        <View style={[s.section, { marginBottom: 100 }]}>
          <Text style={s.sectionTitle}>Reseñas de clientes</Text>
          <View style={s.ratingBig}>
            <Text style={s.ratingBigNum}>{product.rating}</Text>
            <View style={s.starsRow}>
              {[1,2,3,4,5].map(n => <Ionicons key={n} name="star" size={16} color={n <= product.rating ? '#febd69' : '#e5e7eb'} />)}
            </View>
            <Text style={s.ratingBigSub}>de 5</Text>
          </View>
          {reviews.map(r => (
            <View key={r.id} style={s.reviewCard}>
              <View style={s.reviewHeader}>
                <View style={s.reviewAvatar}><Text style={s.reviewAvatarText}>{r.user[0]}</Text></View>
                <Text style={s.reviewUser}>{r.user}</Text>
                <Text style={s.reviewDate}>{r.date}</Text>
              </View>
              <View style={s.starsRow}>
                {[1,2,3,4,5].map(n => <Ionicons key={n} name="star" size={12} color={n <= r.rating ? '#febd69' : '#e5e7eb'} />)}
                {r.verified && <Text style={s.verified}> ✓ Verificado</Text>}
              </View>
              <Text style={s.reviewComment}>{r.comment}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom bar */}
      <View style={s.bottomBar}>
        <TouchableOpacity style={s.cartOutlineBtn} onPress={() => navigation.navigate('Main', { screen: 'Cart' })}>
          <Ionicons name="cart-outline" size={18} color="#febd69" />
          <Text style={s.cartOutlineText}>Carrito</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[s.addBtn, added && s.addBtnDone]} onPress={handleAddToCart}>
          <Ionicons name={added ? 'checkmark' : 'flash'} size={18} color="#131921" />
          <Text style={s.addBtnText}>{added ? '¡Agregado!' : 'Agregar al carrito'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f8' },
  header: { backgroundColor: '#131921', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  headerCat: { color: '#fff', fontSize: 14, fontWeight: '600' },
  headerRight: { flexDirection: 'row', gap: 16 },
  mainImg: { width: '100%', height: 280, resizeMode: 'cover', backgroundColor: '#f3f4f6' },
  badgeTop: { position: 'absolute', top: 12, left: 12, backgroundColor: '#febd69', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  badgeText: { fontSize: 11, fontWeight: '800', color: '#131921' },
  discountBadge: { position: 'absolute', top: 12, right: 12, backgroundColor: '#dc2626', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  discountText: { fontSize: 11, fontWeight: '800', color: '#fff' },
  section: { backgroundColor: '#fff', marginTop: 8, padding: 16, gap: 8 },
  brand: { fontSize: 12, color: '#007185', fontWeight: '600' },
  name: { fontSize: 18, fontWeight: '800', color: '#111827' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: 13, color: '#007185', marginLeft: 4 },
  reviewCount: { fontSize: 12, color: '#6b7280' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  price: { fontSize: 24, fontWeight: '800', color: '#111827' },
  original: { fontSize: 14, color: '#9ca3af', textDecorationLine: 'line-through' },
  saving: { fontSize: 13, color: '#dc2626', fontWeight: '700' },
  primeRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  primeText: { color: '#0ea5e9', fontWeight: '800', fontSize: 14 },
  deliveryText: { fontSize: 13, color: '#374151' },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#111827' },
  colorsRow: { flexDirection: 'row', gap: 10 },
  colorDot: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: 'transparent' },
  colorDotActive: { borderColor: '#febd69', transform: [{ scale: 1.15 }] },
  sizeBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: '#e5e7eb' },
  sizeBtnActive: { backgroundColor: '#febd69', borderColor: '#febd69' },
  sizeText: { fontSize: 13, color: '#374151' },
  sizeTextActive: { color: '#131921', fontWeight: '700' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, overflow: 'hidden' },
  qtyBtn: { paddingHorizontal: 14, paddingVertical: 8 },
  qtyBtnText: { fontSize: 18, fontWeight: '600', color: '#374151' },
  qtyNum: { paddingHorizontal: 16, fontSize: 15, fontWeight: '700', color: '#111827', borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#e5e7eb' },
  shippingRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  shippingTitle: { fontSize: 13, fontWeight: '600', color: '#111827' },
  shippingSub: { fontSize: 11, color: '#6b7280' },
  desc: { fontSize: 13, color: '#6b7280', lineHeight: 20 },
  seeMore: { fontSize: 12, color: '#007185', marginTop: 4 },
  featureRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  featureText: { fontSize: 13, color: '#374151', flex: 1 },
  ratingBig: { alignItems: 'center', gap: 4 },
  ratingBigNum: { fontSize: 48, fontWeight: '800', color: '#111827' },
  starsRow: { flexDirection: 'row', gap: 3 },
  ratingBigSub: { fontSize: 12, color: '#6b7280' },
  reviewCard: { borderTopWidth: 1, borderTopColor: '#f3f4f6', paddingTop: 12, gap: 6 },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  reviewAvatar: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#131921', alignItems: 'center', justifyContent: 'center' },
  reviewAvatarText: { color: '#febd69', fontWeight: '700', fontSize: 12 },
  reviewUser: { fontSize: 13, fontWeight: '600', color: '#111827', flex: 1 },
  reviewDate: { fontSize: 11, color: '#9ca3af' },
  verified: { fontSize: 10, color: '#16a34a', marginLeft: 4 },
  reviewComment: { fontSize: 13, color: '#6b7280', lineHeight: 18 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff', flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 28, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  cartOutlineBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1.5, borderColor: '#febd69', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 14 },
  cartOutlineText: { color: '#febd69', fontWeight: '700', fontSize: 13 },
  addBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#febd69', borderRadius: 14, paddingVertical: 14 },
  addBtnDone: { backgroundColor: '#16a34a' },
  addBtnText: { color: '#131921', fontWeight: '800', fontSize: 14 },
});
