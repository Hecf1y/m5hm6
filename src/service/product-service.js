import { $mainApi } from "../api/http";

export const productService = {
  baseKey: "products",

  // params: { search, category, minPrice, maxPrice, sortBy, order, page, limit }
  // Пустые значения в запрос не попадают.
  async getAll(params = {}) {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, value);
      }
    });

    const { data } = await $mainApi.get(`/products/?${query}`);
    return data;
  },

  async getById(id) {
    const { data } = await $mainApi.get(`/products/${id}`);
    return data;
  },
};
