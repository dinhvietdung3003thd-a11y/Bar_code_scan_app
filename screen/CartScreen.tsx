import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ActivityIndicator,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';

export default function CartScreen() {
  const router = useRouter();
  const { cartItems, loading, increaseQuantity, decreaseQuantity, totalPrice } =
    useCart();

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#F08F5F" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.8}
          onPress={() => router.back()}
        >
          <Feather name="chevron-left" size={24} color="#F08F5F" />
        </TouchableOpacity>

        <Text style={styles.title}>Your Cart🤟🏻</Text>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={() => increaseQuantity(item.id)}
              onDecrease={() => decreaseQuantity(item.id)}
            />
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>
              ₹ {totalPrice.toLocaleString('en-IN')}
            </Text>
          </View>

          <TouchableOpacity style={styles.checkoutButton} activeOpacity={0.85}>
            <Text style={styles.checkoutText}>Proceed to checkout</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 120,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 45,
    height: 44,
    borderRadius: 9,
    backgroundColor: '#F8F8FB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#363636',
    marginBottom: 22,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  totalRow: {
    marginTop: 8,
    marginBottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#363636',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F08F5F',
  },
  checkoutButton: {
    width: '100%',
    height: 62,
    backgroundColor: '#F08F5F',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});