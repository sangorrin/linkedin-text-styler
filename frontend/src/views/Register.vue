<template>
  <div class="min-h-screen bg-gradient-to-br from-surface-50 via-primary-50/30 to-accent-50/20 flex items-center justify-center px-4">
    <div class="max-w-md w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-surface-200">
      <h1 class="text-3xl font-bold text-surface-900 mb-6 text-center">Register</h1>

      <form @submit.prevent="handleRegister">
        <div class="mb-4">
          <label for="username" class="block text-sm font-medium text-surface-700 mb-2">
            Username
          </label>
          <input
            id="username"
            v-model="username"
            type="text"
            required
            class="w-full px-3 py-2 border border-surface-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div class="mb-4">
          <label for="email" class="block text-sm font-medium text-surface-700 mb-2">
            Email
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            class="w-full px-3 py-2 border border-surface-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div class="mb-4">
          <label for="password" class="block text-sm font-medium text-surface-700 mb-2">
            Password
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            class="w-full px-3 py-2 border border-surface-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div class="mb-6">
          <label for="password_confirm" class="block text-sm font-medium text-surface-700 mb-2">
            Confirm Password
          </label>
          <input
            id="password_confirm"
            v-model="passwordConfirm"
            type="password"
            required
            class="w-full px-3 py-2 border border-surface-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div v-if="error" class="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
          {{ error }}
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-2 px-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:shadow-lg hover:from-primary-700 hover:to-primary-800 transition-all disabled:bg-surface-400"
        >
          {{ loading ? 'Creating account...' : 'Register' }}
        </button>
      </form>

      <p class="mt-4 text-center text-sm text-surface-600">
        Already have an account?
        <a href="/login" class="text-primary-600 hover:underline font-medium">Login</a>
      </p>
    </div>
  </div>
</template>

<script>
import apiClient from '../api/client.js';

export default {
  name: 'Register',
  data() {
    return {
      username: '',
      email: '',
      password: '',
      passwordConfirm: '',
      error: '',
      loading: false
    };
  },
  methods: {
    async handleRegister() {
      this.error = '';

      if (this.password !== this.passwordConfirm) {
        this.error = 'Passwords do not match';
        return;
      }

      this.loading = true;

      try {
        // Register user
        await apiClient.post('/api/auth/register/', {
          username: this.username,
          email: this.email,
          password: this.password
        });

        // Auto-login after registration
        const response = await apiClient.post('/api/auth/token/', {
          username: this.username,
          password: this.password
        });

        const { access, refresh } = response.data;
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);

        // Redirect to editor
        window.location.href = '/';
      } catch (err) {
        this.error = err.response?.data?.message || 'Registration failed';
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>
