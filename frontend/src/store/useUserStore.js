import { create } from 'zustand';
import axios from 'axios';
import useAuthStore from './useAuthStore';

const API_URL = 'http://localhost:5000/api/users/';

const getAuthHeaders = () => {
  const user = useAuthStore.getState().user;
  return {
    headers: {
      Authorization: `Bearer ${user?.token}`
    }
  };
};

const useUserStore = create((set) => ({
  profile: null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',

  completeOnboarding: async (onboardingData) => {
    set({ isLoading: true });
    try {
      const response = await axios.post(API_URL + 'onboard', onboardingData, getAuthHeaders());
      
      // Update the user state in auth store to reflect onboarding is complete
      const authStore = useAuthStore.getState();
      if (authStore.user) {
        const updatedUser = { ...authStore.user, isOnboardingComplete: true };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        useAuthStore.setState({ user: updatedUser });
      }

      set({ profile: response.data.user, isLoading: false, isSuccess: true });
      return true;
    } catch (error) {
      const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
      set({ isError: true, message, isLoading: false });
      return false;
    }
  },

  getProfile: async () => {
    set({ isLoading: true });
    try {
      const response = await axios.get(API_URL + 'profile', getAuthHeaders());
      set({ profile: response.data, isLoading: false, isSuccess: true });
    } catch (error) {
      const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
      set({ isError: true, message, isLoading: false });
    }
  },

  reset: () => set({ isError: false, isSuccess: false, isLoading: false, message: '' }),
}));

export default useUserStore;
