<template>
  <div class="history-list bg-white rounded-lg shadow-lg p-4">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-bold text-gray-900">My Drafts</h2>
      <button
        @click="logout"
        class="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
      >
        Logout
      </button>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="text-center py-4">
      <p class="text-gray-500">Loading...</p>
    </div>

    <!-- Empty state -->
    <div v-else-if="histories.length === 0" class="text-center py-8">
      <p class="text-gray-500">No saved drafts yet</p>
      <p class="text-sm text-gray-400 mt-2">Create and save your first draft!</p>
    </div>

    <!-- History list -->
    <div v-else class="space-y-2">
      <div
        v-for="history in histories"
        :key="history.id"
        class="border border-gray-200 rounded-lg p-3 hover:border-blue-500 transition-colors"
      >
        <div class="flex justify-between items-start">
          <div class="flex-1">
            <h3 class="font-semibold text-gray-900">{{ history.name }}</h3>
            <p class="text-xs text-gray-500 mt-1">
              {{ formatDate(history.created_at) }}
            </p>
            <p class="text-sm text-gray-600 mt-2 truncate">
              {{ history.content.substring(0, 100) }}{{ history.content.length > 100 ? '...' : '' }}
            </p>
          </div>
          <div class="flex gap-2 ml-4">
            <button
              @click="$emit('load', history)"
              class="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Load
            </button>
            <button
              @click="deleteHistory(history.id)"
              class="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
            >
              Delete
            </button>
          </div>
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
      error: ''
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

    async deleteHistory(id) {
      if (!confirm('Delete this draft?')) return;

      try {
        await apiClient.delete(`/api/history/${id}/`);
        this.histories = this.histories.filter(h => h.id !== id);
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
