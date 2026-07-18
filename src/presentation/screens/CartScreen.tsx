import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  Image, SafeAreaView, TextInput, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParams } from '../navigation/AppNavigator';

// ¡AQUÍ IMPORTAMOS TUS ESTILOS DESDE LA CARPETA NUEVA!
import { s } from '../styles/CartScreenStyles';

type Nav = NativeStackNavigationProp<RootStackParams>;

export default function CartScreen() {
  const navigation = useNavigation<Nav>();
  const { cart, removeFromCart, updateQty } = useApp();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal > 300 ? 0 : 149;
  const total = subtotal - discount + shipping;

  const applyCoupon = () => {
    if (coupon.toLowerCase() === 'dark10') setCouponApplied(true);
    else Alert.alert('Cupón inválido', 'Prueba con DARK10');
  };

  if (cart.length === 0) {
    return (
      <SafeAreaView style={s.safe}>
        <View style={s.header}><Text style={s.headerTitle}>Tu carrito</Text></View>
        <View style={s.empty}>
          <Ionicons name="bag-outline" size={64} color="#d1d5db" />
          <Text style={s.emptyTitle}>Tu carrito está vacío</Text>
          <Text style={s.emptySub}>¡Explora miles de productos!</Text>
          <TouchableOpacity style={s.emptyBtn} onPress={() => navigation.navigate('Main', { screen: 'Home' } as any)}>
            <Text style={s.emptyBtnText}>Seguir comprando</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Tu carrito</Text>
        <Text style={s.headerCount}>{cart.length} artículos</Text>
      </View>
      <ScrollView>
        {cart.map(item => (
          <View key={item.product.id} style={s.item}>
            <Image source={{ uri: item.product.img }} style={s.itemImg} />
            <View style={s.itemInfo}>
              <Text style={s.itemName} numberOfLines={2}>{item.product.name}</Text>
              {item.product.prime && <Text style={s.prime}>prime · Envío gratis</Text>}
              <Text style={s.itemPrice}>${item.product.price.toFixed(2)}</Text>
              <View style={s.qtyRow}>
                <TouchableOpacity style={s.qtyBtn} onPress={() => updateQty(item.product.id, item.quantity - 1)}>
                  <Ionicons name="remove" size={16} color="#374151" />
                </TouchableOpacity>
                <Text style={s.qtyNum}>{item.quantity}</Text>
                <TouchableOpacity style={s.qtyBtn} onPress={() => updateQty(item.product.id, item.quantity + 1)}>
                  <Ionicons name="add" size={16} color="#374151" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => removeFromCart(item.product.id)} style={s.removeBtn}>
                  <Ionicons name="trash-outline" size={14} color="#ef4444" />
                  <Text style={s.removeText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {/* Coupon */}
        <View style={s.couponBox}>
          <Ionicons name="pricetag-outline" size={16} color="#febd69" />
          <Text style={s.couponTitle}>Código de descuento</Text>
        </View>
        {couponApplied ? (
          <View style={s.couponSuccess}><Text style={s.couponSuccessText}>✓ DARK10 aplicado — 10% off</Text></View>
        ) : (
          <View style={s.couponRow}>
            <TextInput style={s.couponInput} value={coupon} onChangeText={setCoupon} placeholder="Ingresa tu código (DARK10)" />
            <TouchableOpacity style={s.couponBtn} onPress={applyCoupon}>
              <Text style={s.couponBtnText}>Aplicar</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Summary */}
        <View style={s.summary}>
          <Text style={s.summaryTitle}>Resumen del pedido</Text>
          <View style={s.summaryRow}><Text style={s.summaryLabel}>Subtotal</Text><Text style={s.summaryVal}>${subtotal.toFixed(2)}</Text></View>
          {couponApplied && <View style={s.summaryRow}><Text style={[s.summaryLabel, { color: '#16a34a' }]}>Descuento</Text><Text style={[s.summaryVal, { color: '#16a34a' }]}>-${discount.toFixed(2)}</Text></View>}
          <View style={s.summaryRow}><Text style={s.summaryLabel}>Envío</Text><Text style={[s.summaryVal, shipping === 0 && { color: '#16a34a' }]}>{shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}</Text></View>
          <View style={[s.summaryRow, { marginTop: 8, borderTopWidth: 1, borderTopColor: '#f0f0f0', paddingTop: 8 }]}>
            <Text style={[s.summaryLabel, { fontWeight: '700', fontSize: 15, color: '#111827' }]}>Total</Text>
            <Text style={[s.summaryVal, { fontWeight: '700', fontSize: 15, color: '#111827' }]}>${total.toFixed(2)}</Text>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={s.checkoutBar}>
        <TouchableOpacity style={s.checkoutBtn} onPress={() => navigation.navigate('Checkout')}>
          <Text style={s.checkoutBtnText}>Proceder al pago — ${total.toFixed(2)}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}