import api, { toQueryString } from './api';

// GET /api/food?category=
export function getFoodItems(category) {
  return api.get(`/food${toQueryString({ category })}`);
}

export function getFoodById(id) {
  return api.get(`/food/${id}`);
}
