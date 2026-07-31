import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, TextInput, FlatList,
  StyleSheet, Animated, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { sendChatMessage } from '../../infrastructure/services/api';

interface Message {
  id: string | number;
  from: 'bot' | 'user';
  text: string;
  time: string;
}

const quickReplies = [
  '¿Dónde está mi pedido?',
  '¿Cómo hago una devolución?',
  '¿Qué métodos de pago aceptan?',
  '¿Cuáles son las ofertas de hoy?',
];

function getTime() {
  return new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [conversationId] = useState<string>(`conv-${Date.now()}`);
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', from: 'bot', text: '¡Hola! 👋 Soy DarkBot, tu asistente. ¿En qué puedo ayudarte?', time: getTime() },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<FlatList>(null);
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, { toValue: open ? 1 : 0, useNativeDriver: true, damping: 15 }).start();
  }, [open]);

  // Enviar mensaje conectando a la API centralizada
  const sendMessage = async (text: string) => {
    if (!text.trim() || typing) return;

    const userMsgText = text.trim();
    const userMsg: Message = { id: Date.now(), from: "user", text: userMsgText, time: getTime() };
    
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    try {
      // 🟢 Usa la API global para evitar problemas de IP o JWT
      const data = await sendChatMessage(userMsgText, conversationId);

      setTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        from: "bot",
        text: data?.response || data?.reply || data?.message || "Sin respuesta del bot",
        time: getTime()
      }]);
    } catch (error) {
      console.error("Error en ChatBot:", error);
      setTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        from: "bot",
        text: "Sin conexión 😔 Intenta nuevamente.",
        time: getTime()
      }]);
    }
  };

  return (
    <>
      {/* Ventana de Chat */}
      <Animated.View style={[s.chatWindow, { transform: [{ scale }], opacity: scale }]} pointerEvents={open ? 'auto' : 'none'}>
        {/* Header */}
        <View style={s.chatHeader}>
          <View style={s.botAvatar}><Ionicons name="hardware-chip-outline" size={20} color="#131921" /></View>
          <View style={{ flex: 1 }}>
            <Text style={s.botName}>DarkBot</Text>
            <View style={s.onlineRow}>
              <View style={s.onlineDot} />
              <Text style={s.onlineText}>En línea</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => setOpen(false)}>
            <Ionicons name="close" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Mensajes */}
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={i => i.id.toString()}
          style={s.msgList}
          contentContainerStyle={{ padding: 12, gap: 10 }}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          ListFooterComponent={typing ? (
            <View style={[s.bubble, s.bubbleBot]}>
              <View style={s.typingDots}>
                {[0, 1, 2].map(i => <View key={i} style={[s.typingDot, { opacity: 0.4 + i * 0.2 }]} />)}
              </View>
            </View>
          ) : messages.length === 1 ? (
            <View style={s.quickWrap}>
              <Text style={s.quickTitle}>Preguntas frecuentes</Text>
              <View style={s.quickGrid}>
                {quickReplies.map(q => (
                  <TouchableOpacity key={q} style={s.quickBtn} onPress={() => sendMessage(q)}>
                    <Text style={s.quickBtnText} numberOfLines={2}>{q}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : null}
          renderItem={({ item }) => (
            <View style={[s.msgRow, item.from === 'user' && s.msgRowUser]}>
              {item.from === 'bot' && (
                <View style={s.msgAvatar}><Ionicons name="hardware-chip-outline" size={12} color="#131921" /></View>
              )}
              <View style={[s.bubble, item.from === 'user' ? s.bubbleUser : s.bubbleBot]}>
                <Text style={[s.bubbleText, item.from === 'user' && s.bubbleTextUser]}>{item.text}</Text>
                <Text style={s.bubbleTime}>{item.time}</Text>
              </View>
            </View>
          )}
        />

        {/* Input */}
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={s.inputRow}>
            <TextInput
              style={s.textInput}
              value={input}
              onChangeText={setInput}
              placeholder="Escribe un mensaje..."
              placeholderTextColor="#6b7280"
              onSubmitEditing={() => sendMessage(input)}
            />
            <TouchableOpacity style={[s.sendBtn, !input.trim() && s.sendBtnDisabled]} onPress={() => sendMessage(input)} disabled={!input.trim()}>
              <Ionicons name="send" size={16} color="#131921" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Animated.View>

      {/* FAB */}
      <TouchableOpacity style={s.fab} onPress={() => setOpen(v => !v)}>
        <Ionicons name={open ? 'close' : 'chatbubble-ellipses'} size={24} color="#131921" />
        <View style={s.fabDot} />
      </TouchableOpacity>
    </>
  );
}

const s = StyleSheet.create({
  fab: { position: 'absolute', bottom: 80, right: 16, width: 56, height: 56, borderRadius: 28, backgroundColor: '#febd69', alignItems: 'center', justifyContent: 'center', shadowColor: '#febd69', shadowOpacity: 0.5, shadowRadius: 10, elevation: 8, zIndex: 999 },
  fabDot: { position: 'absolute', top: 6, right: 6, width: 12, height: 12, borderRadius: 6, backgroundColor: '#22c55e', borderWidth: 2, borderColor: '#febd69' },
  chatWindow: { position: 'absolute', bottom: 148, right: 16, width: 320, height: 440, backgroundColor: '#0d1117', borderRadius: 20, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 20, elevation: 12, zIndex: 999 },
  chatHeader: { backgroundColor: '#131921', flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 },
  botAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#febd69', alignItems: 'center', justifyContent: 'center' },
  botName: { color: '#fff', fontWeight: '700', fontSize: 13 },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#22c55e' },
  onlineText: { color: '#22c55e', fontSize: 10 },
  msgList: { flex: 1 },
  msgRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  msgRowUser: { flexDirection: 'row-reverse' },
  msgAvatar: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#febd69', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  bubble: { maxWidth: '78%', padding: 10, borderRadius: 16, gap: 2 },
  bubbleBot: { backgroundColor: '#1a1f2e', borderBottomLeftRadius: 4 },
  bubbleUser: { backgroundColor: '#febd69', borderBottomRightRadius: 4 },
  bubbleText: { fontSize: 12, color: '#fff', lineHeight: 17 },
  bubbleTextUser: { color: '#131921', fontWeight: '500' },
  bubbleTime: { fontSize: 9, color: 'rgba(255,255,255,0.4)', alignSelf: 'flex-end' },
  typingDots: { flexDirection: 'row', gap: 4, padding: 4 },
  typingDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#9ca3af' },
  quickWrap: { gap: 8, marginTop: 8 },
  quickTitle: { color: '#6b7280', fontSize: 10, textAlign: 'center' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  quickBtn: { backgroundColor: '#1a1f2e', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 8, flex: 1, minWidth: '45%' },
  quickBtnText: { color: '#fff', fontSize: 10 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, backgroundColor: '#131921' },
  textInput: { flex: 1, backgroundColor: '#1a1f2e', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, color: '#fff', fontSize: 13, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  sendBtn: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#febd69', alignItems: 'center', justifyContent: 'center' },
  sendBtnDisabled: { opacity: 0.4 },
});