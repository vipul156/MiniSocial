<script setup lang="ts">
import { useAuthStore } from '../stores/auth';
const authStore = useAuthStore();
</script>

<template>
  <div class="relative overflow-hidden py-12 sm:py-24">
    <!-- Gradient Blobs -->
    <div class="absolute -top-[10%] -left-[10%] h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
    <div class="absolute -bottom-[10%] -right-[10%] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[120px]" />

    <div class="relative z-10 flex flex-col items-center text-center">
      <div class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md">
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
          <span class="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        New features arriving daily
      </div>

      <h1 class="mt-8 max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl">
        Share your thoughts with the <span class="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">World.</span>
      </h1>
      
      <p class="mt-6 max-w-2xl text-lg text-gray-400">
        A premium social experience built with speed and simplicity in mind. 
        Join thousands of creators sharing their journey today.
      </p>

      <div class="mt-10 flex items-center gap-4">
        <UButton
          v-if="!authStore.isAuthenticated"
          to="/signup"
          size="xl"
          class="px-8 shadow-lg shadow-primary/20 transition-transform hover:-translate-y-1"
        >
          Get Started
        </UButton>
        <UButton
          v-else
          to="/posts"
          size="xl"
          class="px-8 transition-transform hover:-translate-y-1"
        >
          View Feed
        </UButton>
        
        <UButton
          to="/login"
          variant="ghost"
          color="gray"
          size="xl"
          v-if="!authStore.isAuthenticated"
        >
          Sign In
        </UButton>
      </div>

      <!-- Feature Grid -->
      <div class="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-3 px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-white/5 bg-white/5 p-8 backdrop-blur-sm transition-colors hover:bg-white/10">
          <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
            <UIcon name="i-lucide-zap" class="h-6 w-6" />
          </div>
          <h3 class="text-xl font-semibold">Lightning Fast</h3>
          <p class="mt-2 text-gray-400 text-sm">Optimized with Nuxt 3 and Express for sub-second page loads.</p>
        </div>

        <div class="rounded-2xl border border-white/5 bg-white/5 p-8 backdrop-blur-sm transition-colors hover:bg-white/10">
          <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-500">
            <UIcon name="i-lucide-shield" class="h-6 w-6" />
          </div>
          <h3 class="text-xl font-semibold">Secure by Default</h3>
          <p class="mt-2 text-gray-400 text-sm">JWT authentication and robust validation with Zod schemas.</p>
        </div>

        <div class="rounded-2xl border border-white/5 bg-white/5 p-8 backdrop-blur-sm transition-colors hover:bg-white/10">
          <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 text-purple-500">
            <UIcon name="i-lucide-palette" class="h-6 w-6" />
          </div>
          <h3 class="text-xl font-semibold">Stunning UI</h3>
          <p class="mt-2 text-gray-400 text-sm">Awwwards-inspired design with dark mode and smooth animations.</p>
        </div>
      </div>
    </div>
  </div>
</template>
