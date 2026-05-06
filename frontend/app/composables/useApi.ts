import { useAuthStore } from '../stores/auth';

export const useApi = () => {
  const config = useRuntimeConfig();
  const authStore = useAuthStore();
  
  // Use a hardcoded base URL for now or from runtime config
  const baseURL = 'http://localhost:5000/api';

  const fetcher = $fetch.create({
    baseURL,
    onRequest({ options }) {
      if (authStore.token) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${authStore.token}`
        };
      }
    },
    onResponseError({ response }) {
      if (response.status === 401) {
        authStore.logout();
        navigateTo('/login');
      }
    }
  });

  return fetcher;
};
