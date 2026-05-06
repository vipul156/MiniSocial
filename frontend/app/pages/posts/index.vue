<script setup lang="ts">
import { usePostStore } from '../../stores/posts';
import { storeToRefs } from 'pinia';
const postStore = usePostStore();
const { currentPage, totalPosts, totalPages, loading, posts } = storeToRefs(postStore);

onMounted(() => {
  postStore.fetchPosts();
});

// Feed logic - Rebuild triggered
watch(currentPage, (newPage) => {
  console.log('[Feed] Page change detected:', newPage);
  postStore.fetchPosts(newPage);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}, { immediate: false });
</script>

<template>
  <div class="relative min-h-screen">
    <!-- Subtle Background Accents -->
    <div class="fixed top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
    <div class="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

    <div class="relative z-10 max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <!-- Feed Header -->
      <header class="sticky top-[65px] z-30 -mx-4 px-4 py-4 mb-10 bg-[#09090b]/60 backdrop-blur-md border-b border-white/5 sm:rounded-2xl sm:mx-0">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold tracking-tight text-white">Community Feed</h1>
            <p class="text-sm text-gray-400">Discover thoughts from the collective</p>
          </div>
          <UButton
            to="/posts/create"
            icon="i-lucide-plus"
            size="md"
            class="rounded-xl shadow-lg shadow-indigo-500/20 active:scale-95 transition-transform"
          >
            New Post
          </UButton>
        </div>
      </header>

      <!-- Loading State / Skeletons -->
      <div v-if="postStore.loading" class="space-y-6">
        <UCard v-for="i in 3" :key="i" class="border-white/5 bg-white/5 rounded-3xl overflow-hidden">
          <div class="p-6 space-y-4">
            <div class="flex items-center gap-3">
              <USkeleton class="h-12 w-12 rounded-2xl" />
              <div class="space-y-2">
                <USkeleton class="h-4 w-32" />
                <USkeleton class="h-3 w-24" />
              </div>
            </div>
            <USkeleton class="h-8 w-3/4 rounded-lg" />
            <div class="space-y-2">
              <USkeleton class="h-4 w-full" />
              <USkeleton class="h-4 w-5/6" />
            </div>
          </div>
        </UCard>
      </div>

      <!-- Empty State -->
      <div v-else-if="postStore.posts.length === 0" class="flex flex-col items-center justify-center py-32 text-center">
        <div class="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-white/5 ring-1 ring-white/10">
          <UIcon name="i-lucide-message-square" class="h-12 w-12 text-gray-600" />
        </div>
        <h2 class="text-2xl font-bold text-white">Quiet in here...</h2>
        <p class="mt-2 text-gray-400 max-w-xs">Be the one to spark the conversation. Share your first post today.</p>
        <UButton to="/posts/create" class="mt-8 px-8" variant="outline" size="lg">
          Create first post
        </UButton>
      </div>

      <!-- Feed Content -->
      <div v-else :class="{ 'opacity-50 pointer-events-none transition-opacity': loading }" class="space-y-6">
        <UCard
          v-for="post in posts"
          :key="post._id"
          class="group border-white/5 bg-white/5 hover:bg-white/[0.08] hover:border-white/10 hover:-translate-y-1 transition-all duration-300 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-indigo-500/5"
        >
          <div class="p-2">
            <!-- Card Header -->
            <div class="flex items-start justify-between mb-6">
              <div class="flex items-center gap-4">
                <div class="relative">
                  <UAvatar
                    :alt="post.author.name"
                    size="md"
                    class="rounded-2xl ring-2 ring-white/5"
                  />
                </div>
                <div>
                  <p class="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">{{ post.author.name }}</p>
                  <p class="text-xs font-medium text-gray-500">{{ new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) }}</p>
                </div>
              </div>
            </div>

            <!-- Content -->
            <div class="mb-6">
              <h2 class="text-xl font-extrabold text-white mb-3 tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                {{ post.title }}
              </h2>
              <p class="text-gray-400 leading-relaxed line-clamp-4">
                {{ post.description }}
              </p>
            </div>

          </div>
        </UCard>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex justify-center pt-12 pb-20">
        <UPagination
          v-model="currentPage"
          :page-count="10"
          :total="totalPosts"
          :ui="{ 
            wrapper: 'gap-2', 
            rounded: 'rounded-xl', 
            base: 'bg-white/5 border-white/5 hover:bg-white/10 text-white',
            activeButton: { variant: 'solid', color: 'primary' }
          }"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep(.u-card-body) {
  padding: 0 !important;
}
</style>
