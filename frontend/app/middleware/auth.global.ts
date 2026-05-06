import { useAuthStore } from '../stores/auth';

export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore();

  const publicRoutes = ['/login', '/signup', '/'];
  const isPublicRoute = publicRoutes.includes(to.path);

  if (!authStore.isAuthenticated && !isPublicRoute) {
    return navigateTo('/login');
  }

  if (authStore.isAuthenticated && (to.path === '/login' || to.path === '/signup')) {
    return navigateTo('/posts');
  }
});
