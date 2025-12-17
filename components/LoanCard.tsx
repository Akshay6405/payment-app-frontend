import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

const COLORS = { primary: '#3B82F6', card: '#FFF', border: '#E2E8F0', text: '#1E293B', secondary: '#64748B' };

export default function LoanCard({ customer, isSelected, onSelect }: any) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <TouchableOpacity activeOpacity={0.7} onPress={() => onSelect(customer.account_number)}>
      <View style={[styles.card, isSelected && styles.selectedCard]}>
        <View style={styles.header}>
          <Text style={styles.account}>{customer.account_number}</Text>
          <Text style={styles.emiLabel}>Due: <Text style={styles.emiValue}>₹{customer.emi_due}</Text></Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.grid}>
          <DetailItem label="Issued" value={formatDate(customer.issue_date)} />
          <DetailItem label="Tenure" value={`${customer.tenure} Months`} />
          <DetailItem label="Rate" value={`${customer.interest_rate}%`} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const DetailItem = ({ label, value }: any) => (
  <View>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.card, padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border, elevation: 2 },
  selectedCard: { borderColor: COLORS.primary, backgroundColor: '#EFF6FF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  account: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  emiLabel: { color: COLORS.secondary },
  emiValue: { color: '#EF4444', fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: COLORS.border, marginBottom: 10 },
  grid: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: 11, color: '#94A3B8', textTransform: 'uppercase', fontWeight: '600' },
  value: { fontSize: 14, fontWeight: '600', color: COLORS.text },
});