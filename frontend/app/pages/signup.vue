<script setup lang="ts">
import { useAuthStore } from '../stores/auth';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { signupSchema } from '../utils/validations';

const authStore = useAuthStore();
const toast = useToast();
const router = useRouter();
const loading = ref(false);

const { handleSubmit, errors, defineField } = useForm({
  validationSchema: toTypedSchema(signupSchema)
});

const [name, nameProps] = defineField('name');
const [email, emailProps] = defineField('email');
const [password, passwordProps] = defineField('password');

const onSubmit = handleSubmit(async (values) => {
  loading.value = true;
  try {
    const api = useApi();
    const response = await api('/auth/signup', {
      method: 'POST',
      body: values
    });

    authStore.setUser(response.data.user, response.token);
    toast.add({
      title: 'Welcome!',
      description: 'Account created successfully',
      color: 'green'
    });
    router.push('/posts');
  } catch (err: any) {
    toast.add({
      title: 'Signup failed',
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
    <div class="absolute -bottom-24 -left-24 w-[600px] h-[600px] bg-indigo-500/10 blur-[120px] rounded-full" />
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 blur-[100px] rounded-full" />

    <div class="relative z-10 w-full max-w-md">
      <!-- Header Section -->
      <div class="mb-10 text-center">
        <h1 class="text-4xl font-extrabold tracking-tight text-white mb-2">Create Account</h1>
        <p class="text-gray-400 font-medium">Join our community of creative minds</p>
      </div>

      <!-- Auth Card with Glow Aura -->
      <div class="group relative">
        <div class="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        
        <UCard class="relative border-white/5 bg-[#09090b]/80 backdrop-blur-2xl ring-1 ring-white/10 rounded-3xl p-4">
          <form @submit.prevent="onSubmit" class="space-y-6">
            <UFormGroup label="Full Name" :error="!!errors.name" class="space-y-2">
              <UInput
                v-model="name"
                v-bind="nameProps"
                type="text"
                placeholder="John Doe"
                icon="i-lucide-user"
                size="xl"
                variant="none"
                :loading="loading"
                :class="[
                  'relative bg-white/[0.03] border rounded-2xl transition-all duration-300 ring-offset-0 mb-2 w-full',
                  errors.name ? 'border-red-500/50 ring-4 ring-red-500/10' : 'border-white/10 focus-within:border-indigo-500/50 focus-within:ring-4 focus-within:ring-indigo-500/10'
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
                <p v-if="errors.name" class="text-xs text-red-400 font-medium flex items-center gap-1 px-1">
                  <UIcon name="i-lucide-alert-circle" class="h-3 w-3" />
                  {{ errors.name }}
                </p>
              </Transition>
            </UFormGroup>

            <UFormGroup label="Email Address" :error="!!errors.email" class="space-y-2">
              <UInput
                v-model="email"
                v-bind="emailProps"
                type="email"
                placeholder="name@example.com"
                icon="i-lucide-mail"
                size="xl"
                variant="none"
                :loading="loading"
                :class="[
                  'relative bg-white/[0.03] border rounded-2xl transition-all duration-300 ring-offset-0 mb-2 w-full',
                  errors.email ? 'border-red-500/50 ring-4 ring-red-500/10' : 'border-white/10 focus-within:border-indigo-500/50 focus-within:ring-4 focus-within:ring-indigo-500/10'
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
                <p v-if="errors.email" class="text-xs text-red-400 font-medium flex items-center gap-1 px-1">
                  <UIcon name="i-lucide-alert-circle" class="h-3 w-3" />
                  {{ errors.email }}
                </p>
              </Transition>
            </UFormGroup>

            <UFormGroup label="Password" :error="!!errors.password" class="space-y-2">
              <UInput
                v-model="password"
                v-bind="passwordProps"
                type="password"
                placeholder="••••••••"
                icon="i-lucide-lock"
                size="xl"
                variant="none"
                :loading="loading"
                :class="[
                  'relative bg-white/[0.03] border rounded-2xl transition-all duration-300 ring-offset-0 w-full',
                  errors.password ? 'border-red-500/50 ring-4 ring-red-500/10' : 'border-white/10 focus-within:border-indigo-500/50 focus-within:ring-4 focus-within:ring-indigo-500/10'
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
                <p v-if="errors.password" class="text-xs text-red-400 font-medium flex items-center gap-1 px-1">
                  <UIcon name="i-lucide-alert-circle" class="h-3 w-3" />
                  {{ errors.password }}
                </p>
              </Transition>
            </UFormGroup>

            <UButton
              type="submit"
              block
              size="xl"
              :loading="loading"
              class="h-14 mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-500/25 active:scale-[0.98] transition-all duration-200"
            >
              Create Account
            </UButton>
          </form>

          <!-- Footer Links -->
          <div class="mt-8 text-center">
            <p class="text-gray-400 text-sm">
              Already have an account?
              <NuxtLink to="/login" class="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors">
                Sign in instead
              </NuxtLink>
            </p>
          </div>
        </UCard>
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep(.u-card-body) {
  padding: 2rem !important;
}
</style>
