import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  SafeAreaView, KeyboardAvoidingView,
  Platform, ActivityIndicator, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

// IMPORTS DE SERVICIOS
import { loginApi, registerApi, setToken } from "../../infrastructure/services/api";

// ESTILOS
import { s } from '../styles/LoginScreenStyles';

export default function LoginScreen({ dispatch }: any) {
  const { setLoggedIn, setUser } = useApp(); // 🟢 Importante: consumimos setUser del AppContext
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  // FUNCIÓN PRINCIPAL DE ENVÍO (LOGIN Y REGISTRO)
  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert("Campos requeridos", "Por favor ingresa tu correo y contraseña.");
      return;
    }

    if (mode === 'register' && !name) {
      Alert.alert("Campos requeridos", "Por favor ingresa tu nombre completo.");
      return;
    }

    setLoading(true);
    try {
      let data;
      
      // Evaluamos el modo activo
      if (mode === 'login') {
        data = await loginApi(email.trim(), password);
      } else {
        data = await registerApi(name, email.trim(), password);
      }

      if (data && data.token) {
        setToken(data.token); // guarda el token

        // 🟢 PREPARACIÓN DEL USUARIO:
        // Si la API trae el usuario en data.user o data.usuario, lo usamos.
        // De lo contrario, armamos el nombre dinámicamente según el correo usado en Login.
        const cleanEmail = email.trim();
        const derivedName = mode === 'register' 
          ? name 
          : cleanEmail.split('@')[0].replace('.', ' ').replace(/(^\w|\s\w)/g, m => m.toUpperCase());

        const userData = data.user || data.usuario || {
          name: derivedName,
          email: cleanEmail
        };

        // Guardamos en Redux / Contexto global
        if (dispatch) dispatch({ type: "SET_USER", payload: userData });
        if (setUser) setUser(userData); 
        
        // Cambiamos el estado de login
        setLoggedIn(true);
      } else {
        Alert.alert("Error", data?.error || data?.message || "Ocurrió un problema al procesar la solicitud.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error de conexión", "No se pudo conectar al servidor Backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={s.container}>
        {/* Logo */}
        <View style={s.logoWrap}>
          <View style={s.logoBox}>
            <Ionicons name="bag-handle" size={36} color="#0d1117" />
          </View>
          <Text style={s.appName}>DarkShop</Text>
          <Text style={s.tagline}>Tu tienda favorita, siempre contigo</Text>
        </View>

        {/* Tab switcher */}
        <View style={s.tabRow}>
          {(['login', 'register'] as const).map(m => (
            <TouchableOpacity key={m} style={[s.tab, mode === m && s.tabActive]} onPress={() => setMode(m)}>
              <Text style={[s.tabText, mode === m && s.tabTextActive]}>
                {m === 'login' ? 'Iniciar sesión' : 'Registrarse'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Form */}
        <View style={s.form}>
          {mode === 'register' && (
            <View style={s.inputWrap}>
              <Text style={s.label}>Nombre completo</Text>
              <View style={s.inputRow}>
                <Ionicons name="person-outline" size={18} color="#6b7280" />
                <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Gabriel Test" placeholderTextColor="#4b5563" />
              </View>
            </View>
          )}
          <View style={s.inputWrap}>
            <Text style={s.label}>Correo electrónico</Text>
            <View style={s.inputRow}>
              <Ionicons name="mail-outline" size={18} color="#6b7280" />
              <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="correo@ejemplo.com" placeholderTextColor="#4b5563" keyboardType="email-address" autoCapitalize="none" />
            </View>
          </View>
          <View style={s.inputWrap}>
            <Text style={s.label}>Contraseña</Text>
            <View style={s.inputRow}>
              <Ionicons name="lock-closed-outline" size={18} color="#6b7280" />
              <TextInput style={s.input} value={password} onChangeText={setPassword} placeholder="••••••••" placeholderTextColor="#4b5563" secureTextEntry={!showPass} />
              <TouchableOpacity onPress={() => setShowPass(v => !v)}>
                <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={18} color="#6b7280" />
              </TouchableOpacity>
            </View>
          </View>
          {mode === 'login' && (
            <TouchableOpacity style={s.forgot}>
              <Text style={s.forgotText}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>
          )}
          
          {/* BOTÓN SUBMIT */}
          <TouchableOpacity style={s.btn} onPress={handleSubmit} disabled={loading}>
            {loading ? <ActivityIndicator color="#0d1117" /> : <Text style={s.btnText}>{mode === 'login' ? 'Entrar a DarkShop' : 'Crear cuenta'}</Text>}
          </TouchableOpacity>
        </View>

        {/* Social */}
        <View style={s.dividerRow}>
          <View style={s.divider} />
          <Text style={s.dividerText}>o continúa con</Text>
          <View style={s.divider} />
        </View>
        <View style={s.socialRow}>
          {[{ label: 'Google', icon: '🇬' }, { label: 'Apple', icon: '🍎' }, { label: 'Facebook', icon: 'f' }].map(s2 => (
            <TouchableOpacity key={s2.label} style={s.socialBtn} onPress={handleSubmit}>
              <Text style={s.socialIcon}>{s2.icon}</Text>
              <Text style={s.socialLabel}>{s2.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={s.terms}>Al continuar aceptas nuestros{' '}
          <Text style={s.termsLink}>Términos</Text> y{' '}
          <Text style={s.termsLink}>Privacidad</Text>
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}