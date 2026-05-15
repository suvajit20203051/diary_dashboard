import api from '../api/axios';

export const loginUser = async (token) => {
  const res = await api.post('/auth/login', { token });
  return res.data;
};