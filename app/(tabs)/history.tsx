import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, SafeAreaView, ActivityIndicator, RefreshControl, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchAllTransactions } from '../../services/api';
import TransactionList from '../../components/TransactionList';

export default function HistoryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [fullHistory, setFullHistory] = useState<any[]>([]); // Stores the complete list
  const [displayedHistory, setDisplayedHistory] = useState<any[]>([]); // Stores the filtered list
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Load all data when the tab opens
  useEffect(() => {
    loadAllHistory();
  }, []);

  // Filter logic: Runs whenever search text changes
  useEffect(() => {
    if (searchQuery.trim() === '') {
      // If search is empty, show everything
      setDisplayedHistory(fullHistory);
    } else {
      // Filter the full list
      const filtered = fullHistory.filter((item) => 
        item.customer_account_number.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setDisplayedHistory(filtered);
    }
  }, [searchQuery, fullHistory]);

  const loadAllHistory = async () => {
    setLoading(true);
    try {
      const data = await fetchAllTransactions();
      setFullHistory(data);
      setDisplayedHistory(data);
    } catch (e) {
      console.log('Error loading history');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadAllHistory();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transaction Ledger</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#64748B" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Filter by Account No (e.g. L-101)"
          placeholderTextColor="#94A3B8"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="characters"
        />
        {searchQuery.length > 0 && (
          <Ionicons 
            name="close-circle" 
            size={20} 
            color="#64748B" 
            onPress={() => setSearchQuery('')} // Clear button
          />
        )}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#3B82F6" style={{ marginTop: 20 }} />
      ) : (
        <ScrollView 
          contentContainerStyle={styles.content}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          {displayedHistory.length > 0 ? (
            <TransactionList transactions={displayedHistory} />
          ) : (
            <Text style={styles.emptyText}>No records found.</Text>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdfdfd' },
  header: { padding: 20, paddingBottom: 15, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  title: { fontSize: 24, fontWeight: '800', color: '#1E293B' },
  
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    margin: 20, 
    marginTop: 15,
    marginBottom: 5,
    paddingHorizontal: 15, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: '#CBD5E1',
    height: 50
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#1E293B' },
  
  content: { paddingHorizontal: 20, paddingBottom: 20 },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#64748B', fontSize: 16 }
});