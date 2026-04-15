import AsyncStorage from '@react-native-async-storage/async-storage';

const CART_KEY = '@barcode_scan_cart';

export type CartProduct = {
  id: number;
  brand: string;
  name: string;
  price: number;
  image: any;
  quantity: number;
};

export async function saveCartToStorage(items: CartProduct[]) {
  try {
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (error) {
    console.log('Save cart error:', error);
  }
}

export async function loadCartFromStorage(): Promise<CartProduct[]> {
  try {
    const data = await AsyncStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Load cart error:', error);
    return [];
  }
}
