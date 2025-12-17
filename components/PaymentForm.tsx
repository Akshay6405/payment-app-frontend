import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';

const COLORS = { primary: '#3B82F6', text: '#1E293B', secondary: '#64748B', inputBg: '#F8FAFC' };

interface PaymentFormProps {
  accountNo: string;
  amount: string;
  setAmount: (text: string) => void;
  setAccountNo: (text: string) => void; // Added this prop
  onPay: () => void;
  loading: boolean;
}

export default function PaymentForm({ accountNo, amount, setAmount, setAccountNo, onPay, loading }: PaymentFormProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Quick Pay</Text>
      
      <Text style={styles.label}>Account Number</Text>
      <TextInput 
        style={styles.input} 
        value={accountNo} 
        onChangeText={setAccountNo} // Allow manual typing
        placeholder="Enter Account No (e.g. L-101)" 
        placeholderTextColor="#94A3B8"
        autoCapitalize="characters"
      />

      <Text style={styles.label}>Amount (₹)</Text>
      <TextInput 
        style={styles.input} 
        value={amount} 
        onChangeText={setAmount} 
        placeholder="0.00" 
        keyboardType="numeric" 
        placeholderTextColor="#94A3B8"
      />

      <TouchableOpacity 
        style={[styles.button, loading && styles.disabledBtn]} 
        onPress={onPay} 
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>PAY SECURELY</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFF', padding: 20, borderRadius: 16, marginBottom: 20, elevation: 4 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: COLORS.text },
  label: { fontSize: 12, fontWeight: '600', color: COLORS.secondary, marginBottom: 6, textTransform: 'uppercase' },
  input: { backgroundColor: COLORS.inputBg, borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 12, marginBottom: 15, color: COLORS.text },
  button: { backgroundColor: COLORS.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  disabledBtn: { backgroundColor: '#94A3B8' },
  btnText: { color: '#FFF', fontWeight: 'bold', letterSpacing: 1 },
});