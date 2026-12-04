export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    currentUser: '/auth/me',
  },

  products: {
    all: '/products',
    single: (id: number) => `/products/${id}`,
    search: '/products/search',
  },

  users: {
    all: '/users',
    single: (id: number) => `/users/${id}`,
  },

  carts: {
    all: '/carts',
    single: (id: number) => `/carts/${id}`,
    add: '/carts/add',
    update: (id: number) => `/carts/${id}`,
    delete: (id: number) => `/carts/${id}`,
  },
};