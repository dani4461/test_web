import api from './api';

export function getCart() {
  return api.get('/cart', { auth: true });
}

// { itemType: 'food' | 'drink', itemId, quantity }
export function addToCart(item) {
  return api.post('/cart', item, { auth: true });
}

export function updateCartItem(cartItemId, quantity) {
  return api.put(`/cart/${cartItemId}`, { quantity }, { auth: true });
}

export function removeCartItem(cartItemId) {
  return api.delete(`/cart/${cartItemId}`, { auth: true });
}

export function clearCart() {
  return api.delete('/cart', { auth: true });
}
