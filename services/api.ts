// services/api.ts
import axios from 'axios';

// Use `API_URL` from `.env` (via @env). Fallback to local IP if not provided.
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://10.164.237.113:3000';

export const fetchCustomers = async () => {
  try {
    const response = await axios.get(`${API_URL}/customers`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const fetchHistory = async (accountNo: string) => {
  try {
    const response = await axios.get(`${API_URL}/payments/${accountNo}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const makePayment = async (accountNo: string, amount: number) => {
  try {
    const response = await axios.post(`${API_URL}/payments`, {
      account_number: accountNo,
      amount: amount
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Fetch ALL transactions for the History Tab
export const fetchAllTransactions = async () => {
  try {
    const response = await axios.get(`${API_URL}/payments`);
    return response.data;
  } catch (error) {
    console.error("Error fetching all transactions", error);
    throw error;
  }
};

// Fetch Dashboard Stats
export const fetchAnalytics = async () => {
  try {
    const response = await axios.get(`${API_URL}/analytics`);
    return response.data;
  } catch (error) {
    console.error("Error fetching analytics", error);
    return { collected_today: 0, pending_total: 0 }; // Return 0s if error
  }
};