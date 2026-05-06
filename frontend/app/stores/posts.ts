import { defineStore } from 'pinia';

export const usePostStore = defineStore('posts', () => {
  const posts = ref([]);
  const loading = ref(false);
  const totalPosts = ref(0);
  const currentPage = ref(1);
  const totalPages = ref(1);
  const api = useApi();

  const fetchPosts = async (pageNumber = 1) => {
    loading.value = true;
    try {
      // $fetch uses 'query' (not 'params') for URL query string parameters
      const response = await api('/posts', {
        query: { page: pageNumber, limit: 10 }
      });
      posts.value = response.data.posts;
      totalPosts.value = response.total;
      totalPages.value = response.pages;
      // Set page from what we requested, not from response, to avoid watcher loop
      currentPage.value = pageNumber;
    } catch (error) {
      console.error('[Store] Failed to fetch posts:', error);
    } finally {
      loading.value = false;
    }
  };

  const createPost = async (postData) => {
    try {
      const response = await api('/posts', {
        method: 'POST',
        body: postData
      });
      posts.value.unshift(response.data.post);
      return response.data.post;
    } catch (error) {
      throw error;
    }
  };

  return {
    posts,
    loading,
    totalPosts,
    currentPage,
    totalPages,
    fetchPosts,
    createPost
  };
});
