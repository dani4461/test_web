import api, { toQueryString } from './api';

// GET /api/drinks?category=
export function getDrinks(category) {
  return api.get(`/drinks${toQueryString({ category })}`);
}

export function getDrinkById(id) {
  return api.get(`/drinks/${id}`);
}
