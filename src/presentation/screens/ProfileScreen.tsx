import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  SafeAreaView, TextInput, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParams } from '../navigation/AppNavigator';

// IMPORTAMOS TUS ESTILOS
import { s } from '../styles/ProfileScreenStyles';

type Nav = NativeStackNavigationProp<RootStackParams>;

export default function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  
  // 🟢 1. Extraemos 'user' y 'setUser' del contexto global
  const { user, setUser, setLoggedIn, wishlist } = useApp();
  
  const [editing, setEditing] = useState(false);
  
  // 🟢 2. Inicializamos el estado local con los datos reales del usuario
  const [name, setName] = useState(user?.name || user?.nombre || 'Usuario DarkShop');
  const [email, setEmail] = useState(user?.email || 'correo@ejemplo.com');

  // Sincronizar por si el usuario global cambia desde otro lado
  useEffect(() => {
    if (user) {
      setName(user.name || user.nombre || 'Usuario DarkShop');
      setEmail(user.email || 'correo@ejemplo.com');
    }
  }, [user]);

  const confirmLogout = () =>
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sí, salir', style: 'destructive', onPress: () => setLoggedIn(false) },
    ]);

  // 🟢 3. Función para guardar los cambios de edición
  const handleSave = () => {
    if (setUser) {
      setUser({ ...user, name, email });
    }
    setEditing(false);
  };

  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const menuItems = [
    { icon: 'cube-outline', label: 'Mis pedidos', badge: '3', action: () => navigation.navigate('Orders') },
    { icon: 'heart-outline', label: 'Lista de deseos', badge: String(wishlist?.length || 0), action: () => {} },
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
                <TouchableOpacity style={s.cancelBtn} onPress={() => {
                  // Restaurar valores si cancela
                  setName(user?.name || 'Usuario DarkShop');
                  setEmail(user?.email || 'correo@ejemplo.com');
                  setEditing(false);
                }}>
                  <Text style={s.cancelBtnText}>Cancelar</Text>
                </TouchableOpacity>
                
                {/* Usar handleSave al guardar */}
                <TouchableOpacity style={s.saveBtn} onPress={handleSave}>
                  <Text style={s.saveBtnText}>Guardar</Text>
                </TouchableOpacity>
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
                  <Text style={s.memberSince}>Miembro desde 2026</Text>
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