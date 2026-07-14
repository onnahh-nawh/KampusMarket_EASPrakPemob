const USD_RATE = 15500;

export const formatPrice = (price) => {
  const idr = Math.round(price * USD_RATE);
  return `Rp${idr.toLocaleString('id-ID')}`;
};

export const CAMPUS_CATEGORIES = [
  'laptops',
  'tablets',
  'smartphones',
  'mobile-accessories',
  'furniture',
  'home-decoration',
  'kitchen-accessories',
  'sports-accessories',
  'womens-bags',
  'mens-shirts',
  'tops',
  't-shirts',
  'skin-care',
  'groceries',
];
