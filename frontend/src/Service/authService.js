import API from './axios';

export const registerUser = (data) =>
  API.post('/api/auth/register', data);

export const loginUser = (data) =>
  API.post('/api/auth/login', data);

export const getCurrentUser = () =>
  API.get('/api/auth/me');

export const uploadAvatarService = (formData) =>
  API.put('/api/auth/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });