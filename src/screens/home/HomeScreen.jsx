import React, { useState, useEffect, useRef } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ProductCard from '../../components/ProductCard';
import InputField from '../../components/InputField';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import * as api from '../../services/api';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { CAMPUS_CATEGORIES } from '../../utils/format';

const CATEGORY_ICONS = {
  laptops: 'laptop-outline',
  tablets: 'tablet-portrait-outline',
  smartphones: 'phone-portrait-outline',
  'mobile-accessories': 'headset-outline',
  furniture: 'bed-outline',
  'home-decoration': 'home-outline',
  'kitchen-accessories': 'flame-outline',
  'sports-accessories': 'football-outline',
  'womens-bags': 'bag-outline',
  'mens-shirts': 'shirt-outline',
  tops: 'shirt-outline',
  't-shirts': 'shirt-outline',
  'skin-care': 'leaf-outline',
  groceries: 'cart-outline',
};

const HomeScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isWishlisted, addToWishlist } = useWishlist();
  const { user } = useAuth();
  const debounceRef = useRef(null);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      const data = await api.getCategories();
      const allCats = data.map((item) => (typeof item === 'string' ? item : item.slug || item.name));
      const filtered = allCats.filter((cat) => CAMPUS_CATEGORIES.includes(cat));
      setCategories(filtered);
    } catch (e) {
      // silently fail for categories
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      let data;
      if (selectedCategory) {
        data = await api.getProductsByCategory(selectedCategory);
      } else {
        data = await api.getProducts(100);
      }
      const allProducts = data.products || [];
      const campusProducts = allProducts.filter((p) => CAMPUS_CATEGORIES.includes(p.category));
      setProducts(campusProducts);
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Gagal memuat produk');
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((product) => {
    if (!searchQuery.trim()) return true;
    return product.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleSearchChange = (text) => {
    setSearchText(text);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSearchQuery(text);
    }, 400);
  };

  const handleCategorySelect = (category) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setSelectedCategory((prev) => (prev === category ? null : category));
    setSearchQuery('');
    setSearchText('');
  };

  const handleProductPress = (product) => {
    navigation.navigate('Detail', { productId: product.id });
  };

  const renderProduct = ({ item }) => (
    <ProductCard
      product={item}
      onPress={() => handleProductPress(item)}
      onWishlist={addToWishlist}
      isWishlisted={isWishlisted(item.id)}
    />
  );

  if (error && products.length === 0) {
    return <ErrorMessage message={error} onRetry={fetchProducts} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.stickyHeader}>
        <View style={styles.searchContainer}>
          <InputField
            placeholder="Cari produk..."
            value={searchText}
            onChangeText={handleSearchChange}
            leftIcon="search-outline"
          />
        </View>

        <View style={styles.categoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
                onPress={() => handleCategorySelect(cat)}
              >
                <Ionicons
                  name={CATEGORY_ICONS[cat] || 'ellipse-outline'}
                  size={14}
                  color={selectedCategory === cat ? '#FFFFFF' : '#7C7C7C'}
                />
                <Text
                  style={[styles.categoryChipText, selectedCategory === cat && styles.categoryChipTextActive]}
                >
                  {cat.replace('-', ' ')}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <FlatList
          data={filteredProducts}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.productList}
          columnWrapperStyle={styles.productRow}
          ListHeaderComponent={
            <LinearGradient
              colors={['#B86CFF', '#9333EA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.greetingSectionScroll}
            >
              <View style={styles.decorBlob} />
              <View style={styles.greetingRow}>
                <View style={styles.profileHeaderWrap}>
                  {user?.image ? (
                    <Image source={{ uri: user.image }} style={styles.avatar} />
                  ) : (
                    <View style={styles.avatarPlaceholder}>
                      <Ionicons name="person-outline" size={20} color="#FFFFFF" />
                    </View>
                  )}
                  <View style={styles.greetingTextWrap}>
                    <Text style={styles.greetingSub}>Halo,</Text>
                    <Text style={styles.greeting}>{user?.firstName || 'Pengguna'} {user?.lastName || ''}</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFC',
  },
  stickyHeader: {
    backgroundColor: '#FAFAFC',
    zIndex: 10,
  },
  greetingSectionScroll: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
  },
  decorBlob: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -20,
    right: -20,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileHeaderWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greetingTextWrap: {
    marginLeft: 12,
  },
  greetingSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '400',
  },
  greeting: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#ECECEC',
    elevation: 2,
    shadowColor: '#B86CFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  categoryChipActive: {
    backgroundColor: '#B86CFF',
    borderColor: '#B86CFF',
    elevation: 3,
    shadowColor: '#B86CFF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  categoryChipText: {
    fontSize: 13,
    color: '#7C7C7C',
    textTransform: 'capitalize',
    marginLeft: 6,
    fontWeight: '500',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  productList: {
    paddingHorizontal: 12,
    paddingBottom: 24,
  },
  productRow: {
    justifyContent: 'space-between',
  },
});

export default HomeScreen;
