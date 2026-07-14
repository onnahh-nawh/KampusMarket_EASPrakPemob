import React, { useCallback } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Alert, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Button from '../../components/Button';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import * as api from '../../services/api';
import { useWishlist } from '../../context/WishlistContext';
import useFetch from '../../hooks/useFetch';
import { formatPrice } from '../../utils/format';

const { width } = Dimensions.get('window');

const DetailScreen = ({ route }) => {
  const { productId } = route.params;
  const { isWishlisted, addToWishlist, removeFromWishlist } = useWishlist();

  const fetchProduct = useCallback(() => api.getProductById(productId), [productId]);
  const { data: product, loading, error, refetch } = useFetch(fetchProduct);

  const handleWishlist = () => {
    if (!product) return;
    if (isWishlisted(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleContact = () => {
    Alert.alert('Hubungi Penjual', 'Fitur ini akan segera tersedia.');
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;
  if (!product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [product.thumbnail];

  return (
    <ScrollView style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
        style={styles.imageScroll}
      >
        {images.map((img, index) => (
          <Image key={index} source={{ uri: img }} style={styles.image} resizeMode="cover" />
        ))}
      </ScrollView>

      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>

        <View style={styles.metaRow}>
          {product.brand ? (
            <View style={styles.metaTag}>
              <Ionicons name="business-outline" size={14} color="#7C7C7C" />
              <Text style={styles.metaText}>{product.brand}</Text>
            </View>
          ) : null}
          <View style={styles.metaTag}>
            <Ionicons name="pricetag-outline" size={14} color="#7C7C7C" />
            <Text style={styles.metaText}>{product.category}</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={16} color="#F59E0B" />
            <Text style={styles.rating}>{product.rating.toFixed(1)}</Text>
          </View>
          <Text style={[styles.stock, product.stock <= 0 && styles.stockOut]}>
            {product.stock > 0 ? `Stok: ${product.stock}` : 'Stok Habis'}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Deskripsi</Text>
        <Text style={styles.description}>{product.description}</Text>

        <View style={styles.actions}>
          <Button
            title={isWishlisted(product.id) ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist'}
            onPress={handleWishlist}
            variant={isWishlisted(product.id) ? 'danger' : 'primary'}
          />
          <View style={{ height: 16 }} />
          <Button title="Hubungi Penjual" onPress={handleContact} variant="secondary" />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFC',
  },
  imageScroll: {
    height: 320,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
  },
  image: {
    width,
    height: 320,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E1E1E',
    marginBottom: 8,
    lineHeight: 30,
  },
  price: {
    fontSize: 26,
    fontWeight: '700',
    color: '#B86CFF',
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  metaTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F3EAFF',
    elevation: 2,
    shadowColor: '#B86CFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#7C7C7C',
    marginLeft: 6,
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  rating: {
    color: '#92400E',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  stock: {
    fontSize: 14,
    color: '#22C55E',
    fontWeight: '600',
  },
  stockOut: {
    color: '#EF4444',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F3F3',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E1E1E',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#7C7C7C',
    lineHeight: 24,
    marginBottom: 28,
  },
  actions: {
    marginBottom: 40,
  },
});

export default DetailScreen;
