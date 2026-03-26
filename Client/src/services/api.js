import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${BASE_URL}/api/contacts`,
  headers: { 'Content-Type': 'application/json' },
});

export const getContacts = () => api.get('/');
export const getContact = (id) => api.get(`/${id}`);
export const createContact = (data) => api.post('/', data);
export const updateContact = (id, data) => api.put(`/${id}`, data);
export const deleteContact = (id) => api.delete(`/${id}`);
