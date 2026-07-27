import api, { toQueryString } from './api';

// GET /api/rooms?type=&minPrice=&maxPrice=&guests=
export function getRooms(filters = {}) {
  return api.get(`/rooms${toQueryString(filters)}`);
}

export function getRoomById(id) {
  return api.get(`/rooms/${id}`);
}

// POST /api/rooms/:id/book  { checkIn, checkOut, guests }
export function bookRoom(id, booking) {
  return api.post(`/rooms/${id}/book`, booking, { auth: true });
}
