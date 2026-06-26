import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, TextInput, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParams } from '../navigation/AppNavigator';

type Nav = NativeStackNavigationProp<RootStackParams>;

export default function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  const { setLoggedIn, wishlist } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('Carlos Mendoza');
  const [email, setEmail] = useState('carlos.mendoza@email.com');

  const confirmLogout = () =>
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sí, salir', style: 'destructive', onPress: () => setLoggedIn(false) },
    ]);

  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const menuItems = [
    { icon: 'cube-outline', label: 'Mis pedidos', badge: '3', action: () => navigation.navigate('Orders') },
    { icon: 'heart-outline', label: 'Lista de deseos', badge: String(wishlist.length), action: () => {} },
    { icon: 'location-outline', label: 'Mis direcciones', badge: '', action: () => {} },
    { icon: 'card-outline', label: 'Métodos de pago', badge: '', action: () => {} },
    { icon: 'notifications-outline', label: 'Notificaciones', badge: '', action: () => {} },
    { icon: 'shield-outline', label: 'Privacidad', badge: '', action: () => {} },
    { icon: 'help-circle-outline', label: 'Ayuda y soporte', badge: '', action: () => {} },
  ];

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView>
        {/* Header */}
        <View style={s.header}>
          {editing ? (
            <View style={s.editForm}>
              <Text style={s.editTitle}>Editar perfil</Text>
              <TextInput style={s.editInput} value={name} onChangeText={setName} />
              <TextInput style={s.editInput} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
              <View style={s.editBtns}>
                <TouchableOpacity style={s.cancelBtn} onPress={() => setEditing(false)}><Text style={s.cancelBtnText}>Cancelar</Text></TouchableOpacity>
                <TouchableOpacity style={s.saveBtn} onPress={() => setEditing(false)}><Text style={s.saveBtnText}>Guardar</Text></TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={s.profileRow}>
              <View style={s.avatar}><Text style={s.avatarText}>{initials}</Text></View>
              <View style={s.profileInfo}>
                <Text style={s.profileName}>{name}</Text>
                <Text style={s.profileEmail}>{email}</Text>
                <View style={s.primeRow}>
                  <View style={s.primeBadge}><Text style={s.primeBadgeText}>prime</Text></View>
                  <Text style={s.memberSince}>Miembro desde 2022</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => setEditing(true)} style={s.editBtn}>
                <Ionicons name="pencil" size={12} color="#febd69" />
                <Text style={s.editBtnText}>Editar</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Prime card */}
        <View style={s.primeCard}>
          <View style={s.primeLogo}><Text style={[s.primeBadgeText, { fontSize: 20 }]}>P</Text></View>
          <View style={s.primeCardInfo}>
            <Text style={s.primeCardTitle}>DarkShop Prime</Text>
            <Text style={s.primeCardSub}>Envíos ilimitados · Ofertas exclusivas</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#febd69" />
        </View>

        {/* Menu */}
        <View style={s.menuCard}>
          {menuItems.map((item, i) => (
            <TouchableOpacity key={i} style={[s.menuItem, i < menuItems.length - 1 && s.menuItemBorder]} onPress={item.action}>
              <View style={s.menuIcon}><Ionicons name={item.icon as any} size={18} color="#febd69" /></View>
              <Text style={s.menuLabel}>{item.label}</Text>
              {item.badge ? <View style={s.menuBadge}><Text style={s.menuBadgeText}>{item.badge}</Text></View> : null}
              <Ionicons name="chevron-forward" size={15} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={s.logoutBtn} onPress={confirmLogout}>
          <Ionicons name="log-out-outline" size={18} color="#ef4444" />
          <Text style={s.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
        <Text style={s.version}>DarkShop v1.0.0 · © 2026</Text>
        <View style={{ height: 80 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f8' },
  header: { backgroundColor: '#131921', padding: 20 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#febd69', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#131921', fontSize: 22, fontWeight: '800' },
  profileInfo: { flex: 1, gap: 2 },
  profileName: { color: '#fff', fontSize: 16, fontWeight: '700' },
  profileEmail: { color: '#9ca3af', fontSize: 13 },
  primeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  primeBadge: { backgroundColor: '#0ea5e9', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  primeBadgeText: { color: '#fff', fontWeight: '800', fontSize: 11 },
  memberSince: { color: '#9ca3af', fontSize: 11 },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 1, borderColor: '#febd69', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6 },
  editBtnText: { color: '#febd69', fontSize: 11, fontWeight: '600' },
  editForm: { gap: 10 },
  editTitle: { color: '#fff', fontSize: 15, fontWeight: '700' },
  editInput: { backgroundColor: '#232f3e', color: '#fff', borderRadius: 10, padding: 12, fontSize: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  editBtns: { flexDirection: 'row', gap: 8, marginTop: 4 },
  cancelBtn: { flex: 1, borderWidth: 1, borderColor: '#ef4444', borderRadius: 10, padding: 10, alignItems: 'center' },
  cancelBtnText: { color: '#ef4444', fontWeight: '600' },
  saveBtn: { flex: 1, backgroundColor: '#febd69', borderRadius: 10, padding: 10, alignItems: 'center' },
  saveBtnText: { color: '#131921', fontWeight: '700' },
  primeCard: { backgroundColor: '#1e293b', margin: 12, borderRadius: 16, flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  primeLogo: { width: 44, height: 44, backgroundColor: 'rgba(14,165,233,0.2)', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  primeCardInfo: { flex: 1, gap: 2 },
  primeCardTitle: { color: '#fff', fontWeight: '700', fontSize: 14 },
  primeCardSub: { color: '#9ca3af', fontSize: 11 },
  menuCard: { backgroundColor: '#fff', margin: 12, borderRadius: 16, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  menuIcon: { width: 36, height: 36, backgroundColor: '#fef9ec', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 14, color: '#111827', fontWeight: '500' },
  menuBadge: { backgroundColor: '#eff6ff', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  menuBadgeText: { color: '#0ea5e9', fontSize: 11, fontWeight: '600' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, margin: 12, borderWidth: 1, borderColor: '#fecaca', borderRadius: 14, paddingVertical: 14 },
  logoutText: { color: '#ef4444', fontWeight: '600', fontSize: 14 },
  version: { textAlign: 'center', color: '#9ca3af', fontSize: 11, marginBottom: 8 },
});