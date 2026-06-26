import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, KeyboardAvoidingView,
  Platform, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export default function LoginScreen() {
  const { setLoggedIn } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setLoggedIn(true); }, 1200);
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
                <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Carlos Mendoza" placeholderTextColor="#4b5563" />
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

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0d1117' },
  container: { flex: 1, paddingHorizontal: 24 },
  logoWrap: { alignItems: 'center', paddingTop: 48, paddingBottom: 24 },
  logoBox: { width: 80, height: 80, backgroundColor: '#febd69', borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 12, shadowColor: '#febd69', shadowOpacity: 0.4, shadowRadius: 12, elevation: 8 },
  appName: { color: '#fff', fontSize: 28, fontWeight: '900', letterSpacing: -0.5 },
  tagline: { color: '#6b7280', fontSize: 13, marginTop: 4 },
  tabRow: { flexDirection: 'row', backgroundColor: '#1a1f2e', borderRadius: 16, padding: 4, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  tabActive: { backgroundColor: '#febd69' },
  tabText: { color: '#6b7280', fontWeight: '600', fontSize: 13 },
  tabTextActive: { color: '#0d1117' },
  form: { gap: 12 },
  inputWrap: { gap: 6 },
  label: { color: '#9ca3af', fontSize: 12 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1f2e', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', gap: 10 },
  input: { flex: 1, color: '#fff', fontSize: 14 },
  forgot: { alignSelf: 'flex-end' },
  forgotText: { color: '#febd69', fontSize: 12 },
  btn: { backgroundColor: '#febd69', borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#0d1117', fontWeight: '800', fontSize: 15 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20, gap: 10 },
  divider: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.08)' },
  dividerText: { color: '#4b5563', fontSize: 12 },
  socialRow: { flexDirection: 'row', gap: 10 },
  socialBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: '#1a1f2e', borderRadius: 16, paddingVertical: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  socialIcon: { fontSize: 14, fontWeight: '700' },
  socialLabel: { color: '#fff', fontSize: 12, fontWeight: '600' },
  terms: { color: '#4b5563', fontSize: 11, textAlign: 'center', marginTop: 20, paddingBottom: 20 },
  termsLink: { color: '#febd69' },
});