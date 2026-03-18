import api from './api';
import type { Product, ProductFilters } from '@/types';

export const productService = {
  getAll: async (filters: ProductFilters = {}) => {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.brand) params.append('brand', filters.brand);
    if (filters.search) params.append('name_like', filters.search);
    if (filters.page) params.append('_page', String(filters.page));
    if (filters.limit) params.append('_limit', String(filters.limit));
    if (filters.sortBy === 'price_asc') { params.append('_sort', 'price'); params.append('_order', 'asc'); }
    if (filters.sortBy === 'price_desc') { params.append('_sort', 'price'); params.append('_order', 'desc'); }
    if (filters.sortBy === 'rating') { params.append('_sort', 'rating'); params.append('_order', 'desc'); }
    if (filters.sortBy === 'newest') { params.append('_sort', 'createdAt'); params.append('_order', 'desc'); }

    const response = await api.get<Product[]>(`/products?${params.toString()}`);
    const total = parseInt(response.headers['x-total-count'] || '0', 10);
    return { data: response.data, total };
  },

  getById: async (id: string) => {
    const { data } = await api.get<Product>(`/products/${id}`);
    return data;
  },

  getFeatured: async () => {
    const { data } = await api.get<Product[]>('/products?featured=true&_limit=8');
    return data;
  },

  create: async (product: Omit<Product, 'id'>) => {
    const { data } = await api.post<Product>('/products', product);
    return data;
  },

  update: async (id: string, product: Partial<Product>) => {
    const { data } = await api.patch<Product>(`/products/${id}`, product);
    return data;
  },

  delete: async (id: string) => {
    await api.delete(`/products/${id}`);
  },

  getCategories: async () => {
    const { data } = await api.get<Product[]>('/products');
    return [...new Set(data.map((p) => p.category))];
  },
};
