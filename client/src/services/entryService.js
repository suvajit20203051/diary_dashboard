import api from '../api/axios';

export const getEntries = async () => {
  const res = await api.get('/entries');
  return res.data;
};

export const addEntry = async (data) => {
  const res = await api.post('/entries', data);
  return res.data;
};

export const updateEntry = async (id, data) => {
  const res = await api.put(`/entries/${id}`, data);
  return res.data;
};

export const deleteEntry = async (id) => {
  await api.delete(`/entries/${id}`);
};