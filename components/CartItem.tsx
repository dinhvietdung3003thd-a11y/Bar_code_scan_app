import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CartItemType } from '../context/CartContext';

type Props = {
  item: CartItemType;
  onIncrease: () => void;
  onDecrease: () => void;
};

export default function CartItem({ item, onIncrease, onDecrease }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.leftSection}>
        <View style={styles.imageBox}>
          <Image source={{ uri: item.image }} style={styles.image} />
        </View>

        <View style={styles.textBox}>
          <Text style={styles.brand}>{item.brand}</Text>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>₹ {item.price}</Text>
        </View>
      </View>

      <View style={styles.quantityWrap}>
        <TouchableOpacity onPress={onDecrease} activeOpacity={0.8}>
          <Feather name="minus" size={14} color="#F08F5F" />
        </TouchableOpacity>

        <Text style={styles.quantity}>{item.quantity}</Text>

        <TouchableOpacity onPress={onIncrease} activeOpacity={0.8}>
          <Feather name="plus" size={14} color="#F08F5F" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F8F8FB',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 12,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  imageBox: {
    width: 61,
    height: 60,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  image: {
    width: 30,
    height: 46,
    resizeMode: 'contain',
  },
  textBox: {
    flexShrink: 1,
  },
  brand: {
    fontSize: 10,
    color: '#C8C8C8',
    marginBottom: 2,
  },
  name: {
    fontSize: 14,
    color: '#535353',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F08F5F',
  },
  quantityWrap: {
    width: 67,
    height: 25,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  quantity: {
    fontSize: 12,
    color: '#A6A6A6',
    fontWeight: '600',
  },
});