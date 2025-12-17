import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const COLORS = { 
  bg: '#F8FAFC', 
  card: '#FFFFFF', 
  text: '#334155', 
  green: '#10B981', 
  border: '#E2E8F0',
  primary: '#3B82F6'
};

interface Transaction {
  id: number;
  customer_account_number: string; // ✅ Added this field
  payment_amount: string;
  payment_date: string;
  status: string;
}

export default function TransactionList({ transactions }: { transactions: Transaction[] }) {
  if (!transactions || transactions.length === 0) return null;

  return (
    <View style={styles.container}>
      {/* Only show header if we have data */}
      <View style={styles.listContainer}>
        {transactions.map((item) => (
          <View key={item.id} style={styles.row}>
            
            {/* Left Side: Account Info & Date */}
            <View>
              {/* ✅ Display Account Number */}
              <Text style={styles.accountNo}>{item.customer_account_number}</Text>
              <Text style={styles.date}>
                {new Date(item.payment_date).toLocaleDateString('en-GB', {
                  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                })}
              </Text>
            </View>

            {/* Right Side: Amount & Status */}
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.amount}>₹{item.payment_amount}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </View>

          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 10, marginBottom: 20 },
  listContainer: { backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden' },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: COLORS.border 
  },
  accountNo: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 2 },
  date: { fontSize: 12, color: '#94A3B8' },
  
  amount: { fontSize: 16, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
  badge: { backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  badgeText: { color: COLORS.green, fontSize: 10, fontWeight: '700', textTransform: 'uppercase' }
});