import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  SafeAreaView, FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { mockProducts } from '../../infrastructure/data/mockProducts';
import { useApp } from '../context/AppContext';

// IMPORTAMOS TUS ESTILOS
import { s } from '../styles/ProductDetailScreenStyles';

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
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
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
            {[1, 2, 3, 4, 5].map(n => (
              <Ionicons key={n} name="star" size={14} color={n <= product.rating ? '#febd69' : '#e5e7eb'} />
            ))}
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
              {[1, 2, 3, 4, 5].map(n => (
                <Ionicons key={n} name="star" size={16} color={n <= product.rating ? '#febd69' : '#e5e7eb'} />
              ))}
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
                {[1, 2, 3, 4, 5].map(n => (
                  <Ionicons key={n} name="star" size={12} color={n <= r.rating ? '#febd69' : '#e5e7eb'} />
                ))}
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