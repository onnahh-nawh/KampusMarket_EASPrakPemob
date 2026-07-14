import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/format';

const WishlistScreen = ({ navigation }) => {
  const { wishlist, removeFromWishlist } = useWishlist();

  const handleProductPress = (product) => {
    navigation.navigate('HomeTab', { screen: 'Detail', params: { productId: product.id } });
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => handleProductPress(item)} activeOpacity={0.8}>
      <Image source={{ uri: item.thumbnail }} style={styles.cardImage} resizeMode="cover" />
      <View style={styles.cardInfo}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => removeFromWishlist(item.id)}
            activeOpacity={0.7}
          >
            <Ionicons name="heart" size={18} color="#EF4444" />
            <Ionicons name="trash-outline" size={16} color="#EF4444" style={{ marginTop: 4 }} />
          </TouchableOpacity>
        </View>
        <Text style={styles.cardPrice}>{formatPrice(item.price)}</Text>
        <View style={styles.cardMeta}>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={12} color="#F59E0B" />
            <Text style={styles.rating}>{item.rating.toFixed(1)}</Text>
          </View>
          <View style={styles.categoryTag}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (wishlist.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="heart-outline" size={64} color="#DDAEFF" />
        <Text style={styles.emptyTitle}>Belum ada produk favorit.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={renderProduct}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFC',
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#B86CFF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardImage: {
    width: 100,
    height: 100,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  cardInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E1E1E',
    flex: 1,
    marginRight: 8,
    lineHeight: 18,
  },
  removeBtn: {
    alignItems: 'center',
    padding: 4,
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#B86CFF',
    marginBottom: 6,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  rating: {
    fontSize: 12,
    color: '#7C7C7C',
    marginLeft: 4,
  },
  categoryTag: {
    backgroundColor: '#F3EAFF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 10,
    color: '#9333EA',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFC',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 15,
    color: '#7C7C7C',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 22,
    fontWeight: '500',
  },
});

export default WishlistScreen;
