<template>
  <div class="history-list bg-white rounded-xl shadow-lg p-4 border border-surface-200">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-bold text-surface-900">My Drafts</h2>
      <button
        @click="logout"
        class="px-4 py-2 text-sm bg-surface-100 text-surface-700 rounded-lg hover:bg-surface-200 transition-colors border border-surface-300"
      >
        Logout
      </button>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="text-center py-4">
      <p class="text-surface-500">Loading...</p>
    </div>

    <!-- Empty state -->
    <div v-else-if="histories.length === 0" class="text-center py-8">
      <p class="text-surface-500">No saved drafts yet</p>
      <p class="text-sm text-surface-400 mt-2">Create and save your first draft!</p>
    </div>

    <!-- History list -->
    <div v-else class="space-y-2">
      <div
        v-for="history in histories"
        :key="history.id"
        class="border border-surface-200 rounded-lg p-3 hover:border-primary-500 hover:shadow-md transition-all"
      >
        <div class="flex justify-between items-start">
          <div class="flex-1">
            <h3 class="font-semibold text-surface-900">{{ history.name }}</h3>
            <p class="text-xs text-surface-500 mt-1">
              {{ formatDate(history.created_at) }}
            </p>
            <p class="text-sm text-surface-600 mt-2 truncate">
              {{ history.content.substring(0, 100) }}{{ history.content.length > 100 ? '...' : '' }}
            </p>
          </div>
          <div class="flex gap-2 ml-4">
            <button
              @click="$emit('load', history)"
              class="px-3 py-1 text-sm bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:shadow-md transition-all"
            >
              Load
            </button>
            <button
              @click="promptDelete(history.id)"
              class="px-3 py-1 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 hover:shadow-md transition-all"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Delete Modal -->
    <div v-if="showDeleteModal" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl border border-surface-200">
        <h3 class="text-xl font-bold mb-2 text-surface-900">Delete draft?</h3>
        <p class="text-sm text-surface-600 mb-4">This action cannot be undone.</p>
        <div class="flex gap-3">
          <button
            @click="confirmDelete"
            class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 hover:shadow-lg transition-all"
          >
            Delete
          </button>
          <button
            @click="showDeleteModal = false"
            class="flex-1 px-4 py-2 bg-surface-200 text-surface-700 rounded-lg hover:bg-surface-300 transition-colors border border-surface-300"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>

    <!-- Error message -->
    <div v-if="error" class="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
      {{ error }}
    </div>
  </div>
</template>

<script>
import apiClient from '../api/client.js';

export default {
  name: 'HistoryList',
  emits: ['load'],
  data() {
    return {
      histories: [],
      loading: false,
      error: '',
      showDeleteModal: false,
      deleteTargetId: null
    };
  },
  methods: {
    async fetchHistories() {
      this.loading = true;
      this.error = '';

      try {
        const response = await apiClient.get('/api/history/');
        this.histories = response.data;
      } catch (err) {
        this.error = 'Failed to load drafts';
      } finally {
        this.loading = false;
      }
    },

    promptDelete(id) {
      this.deleteTargetId = id;
      this.showDeleteModal = true;
    },

    async confirmDelete() {
      if (!this.deleteTargetId) return;
      try {
        await apiClient.delete(`/api/history/${this.deleteTargetId}/`);
        this.histories = this.histories.filter(h => h.id !== this.deleteTargetId);
        this.showDeleteModal = false;
        this.deleteTargetId = null;
      } catch (err) {
        this.error = 'Failed to delete draft';
      }
    },

    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    },

    logout() {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
  },
  mounted() {
    this.fetchHistories();
  }
};
</script>
