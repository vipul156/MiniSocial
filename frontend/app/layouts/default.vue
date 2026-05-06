<script setup lang="ts">
import { useAuthStore } from '../stores/auth';
const authStore = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<template>
  <div class="min-h-screen bg-[#09090b] text-white selection:bg-primary/30">
    <!-- Navbar -->
    <header class="sticky top-0 z-50 w-full border-b border-white/5 bg-black/60 backdrop-blur-xl">
      <nav class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-8">
          <NuxtLink to="/" class="group flex items-center gap-2">
            <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 transition-colors group-hover:bg-primary/30">
              <UIcon name="i-lucide-layers" class="h-5 w-5 text-primary" />
            </div>
            <span class="text-xl font-bold tracking-tight">MiniSocial</span>
          </NuxtLink>

          <div v-if="authStore.isAuthenticated" class="hidden md:flex md:items-center md:gap-4">
            <NuxtLink to="/posts" class="text-sm font-medium text-gray-400 transition-colors hover:text-white" active-class="!text-white">
              Feed
            </NuxtLink>
            <NuxtLink to="/posts/create" class="text-sm font-medium text-gray-400 transition-colors hover:text-white" active-class="!text-white">
              Create Post
            </NuxtLink>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <template v-if="authStore.isAuthenticated">
            <span class="hidden text-sm text-gray-400 lg:inline-block">
              Welcome, <span class="font-medium text-white">{{ authStore.user?.name }}</span>
            </span>
            <UButton
              color="gray"
              variant="ghost"
              icon="i-lucide-log-out"
              @click="handleLogout"
            >
              Logout
            </UButton>
          </template>
          <template v-else>
            <UButton to="/login" variant="ghost" color="gray">
              Login
            </UButton>
            <UButton to="/signup" color="primary">
              Sign Up
            </UButton>
          </template>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="mx-auto">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="mt-auto border-t border-white/5 py-12">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p class="text-center text-sm text-gray-500">
          &copy; {{ new Date().getFullYear() }} MiniSocial. Built with Nuxt 3 and Express.
        </p>
      </div>
    </footer>
    
    <UNotifications />
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.2s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
