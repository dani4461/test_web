import api from './api';

export function checkout() {
  return api.post('/orders/checkout', {}, { auth: true });
}

export function getMyOrders() {
  return api.get('/orders', { auth: true });
}

export function getMyBookings() {
  return api.get('/orders/bookings', { auth: true });
}
