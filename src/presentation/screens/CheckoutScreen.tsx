import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, SafeAreaView, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// ¡IMPORTAMOS TUS ESTILOS!
import { s } from '../styles/CheckoutScreenStyles';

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