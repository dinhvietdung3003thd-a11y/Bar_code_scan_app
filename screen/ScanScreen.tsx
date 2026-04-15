import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

export default function ScanScreen() {
  const router = useRouter();
  const { addToCart } = useCart();
  const product = products[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.8}
          onPress={() => router.back()}
        >
          <Feather name="chevron-left" size={24} color="#6478FF" />
        </TouchableOpacity>

        <View style={styles.scanArea}>
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />

          <Image source={{ uri: product.image }} style={styles.bottleImage} />

          <View style={styles.overlayBox} />
        </View>

        <View style={styles.bottomCard}>
          <View style={styles.productInfo}>
            <View style={styles.productImageWrap}>
              <Image source={{ uri: product.image }} style={styles.productThumb} />
            </View>

            <View>
              <Text style={styles.brand}>{product.brand}</Text>
              <Text style={styles.productName}>{product.name}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            activeOpacity={0.8}
            onPress={() => addToCart(product)}
          >
            <Feather name="plus" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E0D5C4',
  },
  container: {
    flex: 1,
    backgroundColor: '#E0D5C4',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 120,
  },
  backButton: {
    width: 45,
    height: 44,
    borderRadius: 9,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  scanArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bottleImage: {
    width: 270,
    height: 493,
    resizeMode: 'contain',
    zIndex: 2,
  },
  overlayBox: {
    position: 'absolute',
    width: 286,
    height: 259,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.20)',
    top: '48%',
    zIndex: 3,
  },
  corner: {
    position: 'absolute',
    width: 92,
    height: 92,
    borderColor: '#FFFFFF',
    zIndex: 4,
  },
  topLeft: {
    left: 32,
    top: 70,
    borderLeftWidth: 4,
    borderTopWidth: 4,
    borderTopLeftRadius: 35,
  },
  topRight: {
    right: 32,
    top: 70,
    borderRightWidth: 4,
    borderTopWidth: 4,
    borderTopRightRadius: 35,
  },
  bottomLeft: {
    left: 32,
    bottom: 78,
    borderLeftWidth: 4,
    borderBottomWidth: 4,
    borderBottomLeftRadius: 35,
  },
  bottomRight: {
    right: 32,
    bottom: 78,
    borderRightWidth: 4,
    borderBottomWidth: 4,
    borderBottomRightRadius: 35,
  },
  bottomCard: {
    width: '100%',
    height: 82,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  productInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImageWrap: {
    width: 41,
    height: 41,
    borderRadius: 10,
    backgroundColor: '#FFF7EE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  productThumb: {
    width: 24,
    height: 34,
    resizeMode: 'contain',
  },
  brand: {
    fontSize: 10,
    color: '#C8C8C8',
    marginBottom: 3,
  },
  productName: {
    fontSize: 16,
    color: '#4A4A4A',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#5E6DF8',
    alignItems: 'center',
    justifyContent: 'center',
  },
});