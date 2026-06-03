import api from './api';

export const getWeddingDetails = async () => {
  const { data } = await api.get('/wedding');
  return data;
};

export const updateWeddingDetails = async (weddingData) => {
  const { data } = await api.post('/wedding', weddingData);
  return data;
};

export const uploadPhoto = async (file, type) => {
  const formData = new FormData();
  formData.append('photo', file);
  const { data } = await api.post(`/wedding/${type}-photo`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};