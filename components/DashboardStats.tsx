import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface StatsProps {
  collected: number;
  pending: number;
}

export default function DashboardStats({ collected, pending }: StatsProps) {
  // Format numbers to currency (e.g. 1,200)
  const format = (num: number) => {
    return Number(num).toLocaleString('en-IN');
  };

  return (
    <View style={styles.container}>
      
      {/* Card 1: Collected Today */}
      <View style={[styles.card, styles.greenCard]}>
        <View style={styles.iconCircleGreen}>
          <Ionicons name="arrow-up" size={18} color="#059669" />
        </View>
        <Text style={styles.label}>Collected Today</Text>
        <Text style={styles.valueGreen}>₹{format(collected)}</Text>
      </View>

      {/* Card 2: Total Pending */}
      <View style={[styles.card, styles.orangeCard]}>
        <View style={styles.iconCircleOrange}>
          <Ionicons name="alert" size={18} color="#D97706" />
        </View>
        <Text style={styles.label}>Total Outstanding</Text>
        <Text style={styles.valueOrange}>₹{format(pending)}</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  card: { flex: 0.48, borderRadius: 16, padding: 15, borderWidth: 1, elevation: 2 },
  
  // Green Theme
  greenCard: { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' },
  iconCircleGreen: { backgroundColor: '#D1FAE5', width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  valueGreen: { fontSize: 20, fontWeight: '800', color: '#059669' },

  // Orange Theme
  orangeCard: { backgroundColor: '#FFFBEB', borderColor: '#FDE68A' },
  iconCircleOrange: { backgroundColor: '#FEF3C7', width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  valueOrange: { fontSize: 20, fontWeight: '800', color: '#D97706' },

  label: { fontSize: 12, color: '#6B7280', fontWeight: '600', marginBottom: 4 }
});