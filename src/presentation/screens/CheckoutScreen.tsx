import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, StyleSheet, SafeAreaView, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const steps = ['Dirección', 'Pago', 'Confirmar'];

export default function CheckoutScreen() {
  const navigation = useNavigation<any>();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: 'Carlos Mendoza', street: 'Bo. Linda Vista, Casa 14', city: 'Managua', zip: '10200', state: 'Nicaragua', phone: '+505 8888 9999' });
  const [payMethod, setPayMethod] = useState('card');
  const [cardNum, setCardNum] = useState('4242 4242 4242 4242');
  const [cardName, setCardName] = useState('Carlos Mendoza');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('');
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);
  const total = 494.96;

  const handleConfirm = () => {
    setPlacing(true);
    setTimeout(() => { setPlacing(false); setDone(true); setStep(3); }, 1500);
  };

  if (done) {
    return (
      <SafeAreaView style={s.safe}>
        <ScrollView contentContainerStyle={s.successWrap}>
          <View style={s.successIcon}><Ionicons name="checkmark-circle" size={64} color="#16a34a" /></View>
          <Text style={s.successTitle}>¡Pedido confirmado!</Text>
          <Text style={s.successSub}>Pedido #DS-{Math.floor(Math.random() * 9000000) + 1000000}</Text>
          {[
            { icon: 'cube-outline', title: 'Pedido recibido', sub: 'Procesando', done: true },
            { icon: 'car-outline', title: 'En camino', sub: 'Mañana 16 jun', done: false },
            { icon: 'location-outline', title: 'Entregado', sub: 'Estimado 16 jun', done: false },
          ].map((t, i) => (
            <View key={i} style={s.trackRow}>
              <View style={[s.trackIcon, t.done && s.trackIconDone]}>
                <Ionicons name={t.icon as any} size={20} color={t.done ? '#febd69' : '#9ca3af'} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.trackTitle, !t.done && { color: '#9ca3af' }]}>{t.title}</Text>
                <Text style={s.trackSub}>{t.sub}</Text>
              </View>
              {t.done && <Ionicons name="checkmark" size={16} color="#16a34a" />}
            </View>
          ))}
          <TouchableOpacity style={s.homeBtn} onPress={() => navigation.navigate('Main', { screen: 'Home' })}>
            <Text style={s.homeBtnText}>Seguir comprando</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={step === 0 ? () => navigation.goBack() : () => setStep(s2 => s2 - 1)}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Pago seguro</Text>
        <View style={{ width: 22 }} />
      </View>

      {/* Steps */}
      <View style={s.stepsRow}>
        {steps.map((label, i) => (
          <React.Fragment key={i}>
            <View style={s.stepItem}>
              <View style={[s.stepDot, i < step && s.stepDone, i === step && s.stepActive]}>
                {i < step ? <Ionicons name="checkmark" size={12} color="#fff" /> : <Text style={[s.stepNum, i === step && { color: '#131921' }]}>{i + 1}</Text>}
              </View>
              <Text style={[s.stepLabel, i === step && s.stepLabelActive]}>{label}</Text>
            </View>
            {i < 2 && <View style={[s.stepLine, i < step && s.stepLineDone]} />}
          </React.Fragment>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        {/* Step 0 */}
        {step === 0 && (
          <View style={s.card}>
            <View style={s.cardHeader}>
              <Ionicons name="location-outline" size={16} color="#febd69" />
              <Text style={s.cardTitle}>Dirección de entrega</Text>
            </View>
            {Object.entries(address).map(([key, val]) => (
              <View key={key} style={s.fieldWrap}>
                <Text style={s.fieldLabel}>{key === 'name' ? 'Nombre' : key === 'street' ? 'Calle' : key === 'city' ? 'Ciudad' : key === 'zip' ? 'Código postal' : key === 'state' ? 'Departamento' : 'Teléfono'}</Text>
                <TextInput style={s.fieldInput} value={val} onChangeText={t => setAddress(a => ({ ...a, [key]: t }))} />
              </View>
            ))}
          </View>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <View style={s.card}>
            <View style={s.cardHeader}>
              <Ionicons name="card-outline" size={16} color="#febd69" />
              <Text style={s.cardTitle}>Método de pago</Text>
            </View>
            {[{ id: 'card', label: 'Tarjeta', icon: '💳' }, { id: 'oxxo', label: 'OXXO', icon: '🏪' }, { id: 'transfer', label: 'Transferencia', icon: '🏦' }].map(m => (
              <TouchableOpacity key={m.id} style={[s.methodBtn, payMethod === m.id && s.methodBtnActive]} onPress={() => setPayMethod(m.id)}>
                <Text style={s.methodIcon}>{m.icon}</Text>
                <Text style={s.methodLabel}>{m.label}</Text>
                <View style={[s.radio, payMethod === m.id && s.radioActive]}>
                  {payMethod === m.id && <View style={s.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
            {payMethod === 'card' && (
              <View style={{ gap: 10, marginTop: 8 }}>
                <TextInput style={s.fieldInput} value={cardNum} onChangeText={setCardNum} placeholder="Número de tarjeta" />
                <TextInput style={s.fieldInput} value={cardName} onChangeText={setCardName} placeholder="Nombre en la tarjeta" />
                <View style={{ flexDirection: 'row', gap: 10 }}>
                  <TextInput style={[s.fieldInput, { flex: 1 }]} value={expiry} onChangeText={setExpiry} placeholder="MM/AA" />
                  <TextInput style={[s.fieldInput, { flex: 1 }]} value={cvv} onChangeText={setCvv} placeholder="CVV" secureTextEntry />
                </View>
              </View>
            )}
          </View>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <>
            <View style={s.card}>
              <View style={s.cardHeader}>
                <Ionicons name="location-outline" size={15} color="#febd69" />
                <Text style={s.cardTitle}>Entrega</Text>
                <TouchableOpacity onPress={() => setStep(0)} style={{ marginLeft: 'auto' }}><Text style={s.editLink}>Editar</Text></TouchableOpacity>
              </View>
              <Text style={s.confirmText}>{address.name}</Text>
              <Text style={s.confirmSub}>{address.street}, {address.city}</Text>
              <Text style={s.confirmSub}>{address.phone}</Text>
            </View>
            <View style={s.card}>
              <View style={s.cardHeader}>
                <Ionicons name="card-outline" size={15} color="#febd69" />
                <Text style={s.cardTitle}>Pago</Text>
                <TouchableOpacity onPress={() => setStep(1)} style={{ marginLeft: 'auto' }}><Text style={s.editLink}>Editar</Text></TouchableOpacity>
              </View>
              <Text style={s.confirmText}>💳 Tarjeta terminada en {cardNum.slice(-4)}</Text>
            </View>
            <View style={s.card}>
              <Text style={s.cardTitle}>Total del pedido</Text>
              <View style={s.totalRow}>
                <Text style={s.totalLabel}>Total a pagar</Text>
                <Text style={s.totalAmount}>${total.toFixed(2)}</Text>
              </View>
            </View>
          </>
        )}
        <View style={{ height: 80 }} />
      </ScrollView>

      <View style={s.bottomBar}>
        {step < 2 ? (
          <TouchableOpacity style={s.nextBtn} onPress={() => setStep(s2 => s2 + 1)}>
            <Text style={s.nextBtnText}>{step === 0 ? 'Continuar al pago' : 'Revisar pedido'}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={s.nextBtn} onPress={handleConfirm} disabled={placing}>
            {placing ? <ActivityIndicator color="#131921" /> : <Text style={s.nextBtnText}>Confirmar pedido — ${total.toFixed(2)}</Text>}
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f8' },
  header: { backgroundColor: '#131921', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  headerTitle: { color: '#fff', fontSize: 17, fontWeight: '700' },
  stepsRow: { backgroundColor: '#131921', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 16 },
  stepItem: { alignItems: 'center', gap: 4 },
  stepDot: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#37475A', alignItems: 'center', justifyContent: 'center' },
  stepActive: { backgroundColor: '#febd69' },
  stepDone: { backgroundColor: '#16a34a' },
  stepNum: { color: '#9ca3af', fontSize: 11, fontWeight: '700' },
  stepLabel: { color: '#9ca3af', fontSize: 10 },
  stepLabelActive: { color: '#febd69', fontWeight: '600' },
  stepLine: { flex: 1, height: 2, backgroundColor: '#37475A', marginBottom: 14 },
  stepLineDone: { backgroundColor: '#16a34a' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, gap: 10 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#111827' },
  fieldWrap: { gap: 4 },
  fieldLabel: { fontSize: 11, color: '#9ca3af' },
  fieldInput: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: '#111827' },
  methodBtn: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  methodBtnActive: { borderColor: '#febd69', backgroundColor: '#fffbeb' },
  methodIcon: { fontSize: 20 },
  methodLabel: { flex: 1, fontSize: 14, color: '#374151' },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: '#d1d5db', alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: '#febd69' },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#febd69' },
  editLink: { color: '#007185', fontSize: 12 },
  confirmText: { fontSize: 14, fontWeight: '600', color: '#111827' },
  confirmSub: { fontSize: 12, color: '#6b7280' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 15, fontWeight: '700', color: '#111827' },
  totalAmount: { fontSize: 18, fontWeight: '800', color: '#111827' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, paddingBottom: 28, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  nextBtn: { backgroundColor: '#febd69', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  nextBtnText: { color: '#131921', fontWeight: '800', fontSize: 15 },
  successWrap: { padding: 24, alignItems: 'center', gap: 16 },
  successIcon: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#f0fdf4', alignItems: 'center', justifyContent: 'center' },
  successTitle: { fontSize: 22, fontWeight: '800', color: '#111827' },
  successSub: { fontSize: 13, color: '#6b7280' },
  trackRow: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', padding: 14, borderRadius: 14 },
  trackIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center' },
  trackIconDone: { backgroundColor: '#fffbeb' },
  trackTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  trackSub: { fontSize: 11, color: '#6b7280' },
  homeBtn: { width: '100%', backgroundColor: '#febd69', borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  homeBtnText: { color: '#131921', fontWeight: '800', fontSize: 15 },
});