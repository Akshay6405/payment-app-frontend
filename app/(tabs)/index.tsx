import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, StatusBar, Image, Alert, RefreshControl } from 'react-native';
// ✅ Import new service and component
import { fetchCustomers, makePayment, fetchAnalytics } from '../../services/api';
import DashboardStats from '../../components/DashboardStats'; 
import LoanCard from '../../components/LoanCard';
import PaymentForm from '../../components/PaymentForm';

const LOGO = require('../../assets/images/logo.png'); 

export default function Index() {
  const [customers, setCustomers] = useState([]);
  
  // ✅ New State for Stats
  const [stats, setStats] = useState({ collected_today: 0, pending_total: 0 });

  const [accountNo, setAccountNo] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // ✅ Fetch both Customers and Analytics in parallel
      const [custData, statsData] = await Promise.all([
        fetchCustomers(),
        fetchAnalytics()
      ]);
      setCustomers(custData);
      setStats(statsData);
    } catch (e) { console.log('API Error'); }
  };

  const handlePay = async () => {
    if (!accountNo || !amount) return Alert.alert('Error', 'Enter account and amount');
    setLoading(true);
    try {
      await makePayment(accountNo, parseFloat(amount));
      Alert.alert('Success', 'Payment Received & Balance Updated');
      setAmount('');
      setAccountNo(''); 
      
      // ✅ Refresh data (Numbers will update instantly)
      loadData(); 

    } catch (e) {
      Alert.alert('Failed', 'Transaction error. Check Account No.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scroll} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        
        <View style={styles.header}>
          <Image source={LOGO} style={styles.logo} resizeMode="contain" />
          <View>
            <Text style={styles.title}>NovaPay</Text>
            <Text style={styles.subtitle}>Collector Dashboard</Text>
          </View>
        </View>

        {/* ✅ ADD THE DASHBOARD COMPONENT HERE */}
        <DashboardStats collected={stats.collected_today} pending={stats.pending_total} />

        <PaymentForm 
          accountNo={accountNo} 
          setAccountNo={setAccountNo} 
          amount={amount} 
          setAmount={setAmount} 
          onPay={handlePay} 
          loading={loading} 
        />

        <Text style={styles.sectionTitle}>Active Collections</Text>
        {customers.map((cust: any) => (
          <LoanCard 
            key={cust.account_number} 
            customer={cust} 
            isSelected={accountNo === cust.account_number}
            onSelect={setAccountNo} 
          />
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdfdfd' },
  scroll: { padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, marginTop: 10 },
  logo: { width: 50, height: 50, marginRight: 15 }, 
  title: { fontSize: 24, fontWeight: '800', color: '#1E293B' },
  subtitle: { color: '#64748B' },
  sectionTitle: { fontSize: 20, fontWeight: '700', marginBottom: 15, marginLeft: 4, color: '#1E293B' },
});