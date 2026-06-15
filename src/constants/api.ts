export const API_URL =
  import.meta.env['VITE_API_URL'] ?? 'http://localhost:3000';

export const GRAPHQL_URL = `${API_URL}/graphql`;

export const APP_URL = import.meta.env['VITE_APP_URL'] ?? 'http://localhost:5173';

export const DEFAULT_PAGE_SIZE = 10;
