import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';
import { products, ProductType } from '../data/products';

const CART_KEY = 'cart_items';

export type CartItemType = ProductType & {
  quantity: number;
};

type CartContextType = {
  cartItems: CartItemType[];
  addToCart: (product: ProductType) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  totalPrice: number;
  loading: boolean;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(CART_KEY, JSON.stringify(cartItems)).catch((error) =>
        console.log('Save cart error:', error)
      );
    }
  }, [cartItems, loading]);

  const loadCart = async () => {
    try {
      const data = await AsyncStorage.getItem(CART_KEY);

      if (data) {
        setCartItems(JSON.parse(data));
      } else {
        setCartItems([
          { ...products[0], quantity: 2 },
          { ...products[1], quantity: 2 },
          { ...products[2], quantity: 2 },
        ]);
      }
    } catch (error) {
      console.log('Load cart error:', error);
      setCartItems([
        { ...products[0], quantity: 2 },
        { ...products[1], quantity: 2 },
        { ...products[2], quantity: 2 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product: ProductType) => {
    setCartItems((prev) => {
      const found = prev.find((item) => item.id === product.id);

      if (found) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        totalPrice,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
}