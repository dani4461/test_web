import api, { toQueryString } from './api';

// GET /api/hotels?destination=&minPrice=&maxPrice=
export function getHotels(filters = {}) {
  return api.get(`/hotels${toQueryString(filters)}`);
}

export function getHotelById(id) {
  return api.get(`/hotels/${id}`);
}

// POST /api/hotels/:id/book  { checkIn, checkOut, guests, rooms }
export function bookHotel(id, booking) {
  return api.post(`/hotels/${id}/book`, booking, { auth: true });
}
