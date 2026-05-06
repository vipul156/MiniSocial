import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', () => {
  const token = useCookie('auth_token', { maxAge: 60 * 60 * 24 * 7, path: '/' });
  const user = useCookie('auth_user', { maxAge: 60 * 60 * 24 * 7, path: '/' });
  
  const isAuthenticated = computed(() => !!token.value);

  const setUser = (userData, userToken) => {
    user.value = userData;
    token.value = userToken;
  };

  const logout = () => {
    user.value = null;
    token.value = null;
    // Clear localStorage just in case of migration
    if (import.meta.client) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
    }
  };

  return {
    user,
    token,
    isAuthenticated,
    setUser,
    logout
  };
});
