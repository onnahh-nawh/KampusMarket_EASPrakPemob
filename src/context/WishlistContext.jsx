import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = async () => {
    try {
      const data = await AsyncStorage.getItem('wishlist');
      if (data) setWishlist(JSON.parse(data));
    } catch (e) {
      // ignore
    }
  };

  const addToWishlist = useCallback(async (product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) return prev;
      const updated = [...prev, product];
      AsyncStorage.setItem('wishlist', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeFromWishlist = useCallback(async (productId) => {
    setWishlist((prev) => {
      const updated = prev.filter((item) => item.id !== productId);
      AsyncStorage.setItem('wishlist', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isWishlisted = useCallback((productId) => {
    return wishlist.some((item) => item.id === productId);
  }, [wishlist]);

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
