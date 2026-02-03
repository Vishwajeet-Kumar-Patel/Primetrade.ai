import api from '@/lib/axios';

export interface UpdateProfileData {
  name?: string;
  bio?: string;
  avatar?: string;
}

export const userService = {
  async getProfile() {
    const response = await api.get('/users/me');
    return response.data;
  },

  async updateProfile(data: UpdateProfileData) {
    const response = await api.put('/users/me', data);
    return response.data;
  },

  async deleteAccount() {
    const response = await api.delete('/users/me');
    return response.data;
  },
};
