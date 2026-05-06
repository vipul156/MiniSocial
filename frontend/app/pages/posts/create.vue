<script setup lang="ts">
import { usePostStore } from '../../stores/posts';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { postSchema } from '../../utils/validations';

const postStore = usePostStore();
const toast = useToast();
const router = useRouter();
const loading = ref(false);

const { handleSubmit, errors, defineField } = useForm({
  validationSchema: toTypedSchema(postSchema)
});

const [title, titleProps] = defineField('title');
const [description, descriptionProps] = defineField('description');

const onSubmit = handleSubmit(async (values) => {
  loading.value = true;
  try {
    await postStore.createPost(values);
    toast.add({
      title: 'Post created!',
      description: 'Your thoughts are now live.',
      color: 'green'
    });
    router.push('/posts');
  } catch (err: any) {
    toast.add({
      title: 'Failed to create post',
      description: err.data?.message || 'Something went wrong',
      color: 'red'
    });
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="relative min-h-[calc(100vh-10rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
    <!-- Background Glow Effects -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
    <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

    <div class="relative z-10 w-full max-w-2xl">
      <!-- Back Navigation -->
      <div class="mb-8">
        <UButton
          to="/posts"
          variant="ghost"
          color="gray"
          icon="i-lucide-arrow-left"
          class="rounded-xl hover:bg-white/5 group"
        >
          <span class="group-hover:-translate-x-1 transition-transform">Back to Feed</span>
        </UButton>
      </div>

      <!-- Header Section -->
      <div class="mb-10">
        <h1 class="text-4xl font-extrabold tracking-tight text-white mb-2">Create New Post</h1>
        <p class="text-gray-400 font-medium text-lg">Share your latest thoughts with the community.</p>
      </div>

      <!-- Form Card with Glow Aura -->
      <div class="group relative">
        <div class="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
        
        <UCard class="relative border-white/5 bg-[#09090b]/80 backdrop-blur-2xl ring-1 ring-white/10 rounded-[2rem] p-4 overflow-hidden">
          <form @submit.prevent="onSubmit" class="space-y-8">
            <!-- Title Field -->
            <UFormGroup label="Title" :error="!!errors.title" class="space-y-2">
              <template #description>
                <span class="text-xs text-gray-500">Give your post a clear, engaging title</span>
              </template>
              <UInput
                v-model="title"
                v-bind="titleProps"
                placeholder="What's on your mind?"
                icon="i-lucide-heading"
                size="xl"
                variant="none"
                :loading="loading"
                :class="[
                  'relative bg-white/[0.03] border rounded-2xl transition-all duration-300 ring-offset-0 w-full mb-4',
                  errors.title ? 'border-red-500/50 ring-4 ring-red-500/10' : 'border-white/10 focus-within:border-indigo-500/50 focus-within:ring-4 focus-within:ring-indigo-500/10'
                ]"
                :ui="{ 
                  icon: { leading: { pointer: 'pointer-events-none', base: 'text-gray-500 ps-4' } },
                  base: 'ps-12 h-14 text-white placeholder:text-gray-600'
                }"
              />
              <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="transform -translate-y-2 opacity-0"
                enter-to-class="transform translate-y-0 opacity-100"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="transform translate-y-0 opacity-100"
                leave-to-class="transform -translate-y-2 opacity-0"
              >
                <p v-if="errors.title" class="text-xs text-red-400 font-medium flex items-center gap-1 px-1 mt-1">
                  <UIcon name="i-lucide-alert-circle" class="h-3 w-3" />
                  {{ errors.title }}
                </p>
              </Transition>
            </UFormGroup>

            <!-- Description Field -->
            <UFormGroup label="Description" :error="!!errors.description" class="space-y-2">
              <template #description>
                <span class="text-xs text-gray-500">Express your thoughts in detail (min 10 characters)</span>
              </template>
              <div class="relative group/textarea">
                <UTextarea
                  v-model="description"
                  v-bind="descriptionProps"
                  placeholder="Tell us more about it..."
                  :rows="8"
                  size="xl"
                  variant="none"
                  autoresize
                  :loading="loading"
                  :class="[
                    'bg-white/5 border rounded-2xl focus-within:ring-2 transition-all duration-300 min-h-[200px] w-full',
                    errors.description ? 'border-red-500/50 focus-within:ring-red-500/30' : 'border-white/10 focus-within:ring-indigo-500/50'
                  ]"
                />
              </div>
              <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="transform -translate-y-2 opacity-0"
                enter-to-class="transform translate-y-0 opacity-100"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="transform translate-y-0 opacity-100"
                leave-to-class="transform -translate-y-2 opacity-0"
              >
                <p v-if="errors.description" class="text-xs text-red-400 font-medium flex items-center gap-1 px-1 mt-1">
                  <UIcon name="i-lucide-alert-circle" class="h-3 w-3" />
                  {{ errors.description }}
                </p>
              </Transition>
            </UFormGroup>

            <!-- Action Buttons -->
            <div class="flex items-center justify-end gap-4 pt-4">
              <UButton
                to="/posts"
                variant="ghost"
                color="gray"
                size="lg"
                class="px-6 rounded-xl hover:bg-white/5"
              >
                Cancel
              </UButton>
              <UButton
                type="submit"
                size="xl"
                :loading="loading"
                class="px-10 h-14 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-500/25 active:scale-[0.98] transition-all duration-200"
              >
                Publish Post
              </UButton>
            </div>
          </form>
        </UCard>
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep(.u-card-body) {
  padding: 2.5rem !important;
}

:deep(textarea) {
  padding: 1.25rem !important;
  line-height: 1.6 !important;
}

:deep(input) {
  padding-left: 3rem !important;
}
</style>
