<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" @click.self="$emit('close')">
    <div class="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-2xl mx-4 border border-surface-200">
      <h2 class="text-2xl font-bold mb-4 text-surface-900">AI Assistant</h2>

      <form @submit.prevent="handleGenerate" autocomplete="off" class="space-y-4">
        <!-- LLM Provider, Model, and API Key Row -->
        <div class="flex gap-3">
          <div class="w-1/4">
            <label class="block text-sm font-medium text-surface-700 mb-1">Provider</label>
            <select
              v-model="selectedProvider"
              @change="onProviderChange"
              class="w-full px-3 py-2 border border-surface-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic</option>
              <option value="perplexity">Perplexity</option>
              <option value="gemini">Google Gemini</option>
            </select>
          </div>

          <div class="w-1/4">
            <label class="block text-sm font-medium text-surface-700 mb-1">Model</label>
            <select
              v-model="selectedModel"
              class="w-full px-3 py-2 border border-surface-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option
                v-for="model in availableModels[selectedProvider]"
                :key="model.id"
                :value="model.id"
              >
                {{ model.name }}
              </option>
            </select>
          </div>

          <div class="flex-1">
            <label class="block text-sm font-medium text-surface-700 mb-1">API Key</label>
            <input
              v-model="apiKey"
              type="password"
              name="api-key"
              placeholder="Enter your API key"
              autocomplete="one-time-code"
              data-form-type="other"
              class="w-full px-3 py-2 border border-surface-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <!-- Prompt Text Area -->
        <div>
          <label class="block text-sm font-medium text-surface-700 mb-1">Prompt</label>
          <textarea
            v-model="prompt"
            placeholder="Describe what you want to write about on LinkedIn..."
            rows="6"
            class="w-full px-3 py-2 border border-surface-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
          ></textarea>
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg">
          {{ errorMessage }}
        </div>

        <!-- Loading State -->
        <div v-if="isLoading" class="flex items-center justify-center py-4">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
          <span class="ml-3 text-surface-600">Generating content...</span>
        </div>

        <!-- Buttons -->
        <div class="flex justify-end gap-3 mt-6">
          <button
            type="button"
            @click="$emit('close')"
            :disabled="isLoading"
            class="px-4 py-2 border border-surface-300 rounded-lg text-surface-700 hover:bg-surface-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="submit"
            :disabled="!canGenerate || isLoading"
            class="px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:shadow-lg hover:from-primary-700 hover:to-primary-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Generate
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AIAssistantModal',
  props: {
    isOpen: {
      type: Boolean,
      required: true
    }
  },
  emits: ['close', 'generate'],
  data() {
    return {
      selectedProvider: 'openai',
      selectedModel: 'gpt-5.2',
      apiKey: '',
      prompt: '',
      isLoading: false,
      errorMessage: '',
      availableModels: {
        openai: [
          { id: 'gpt-5.2', name: 'GPT-5.2' },
          { id: 'gpt-5.1', name: 'GPT-5.1' },
          { id: 'gpt-5-mini', name: 'GPT-5 Mini' },
          { id: 'gpt-5-nano', name: 'GPT-5 Nano' },
          { id: 'gpt-4.1', name: 'GPT-4.1' },
        ],
        anthropic: [
          { id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5' },
          { id: 'claude-opus-4-5', name: 'Claude Opus 4.5' },
          { id: 'claude-haiku-4-5', name: 'Claude Haiku 4.5' },
        ],
        perplexity: [
          { id: 'sonar-pro', name: 'Sonar Pro' },
          { id: 'sonar', name: 'Sonar' },
        ],
        gemini: [
          { id: 'gemini-3-pro', name: 'Gemini 3 Pro' },
          { id: 'gemini-3-flash', name: 'Gemini 3 Flash' },
          { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
          { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro' },
        ]
      }
    };
  },
  computed: {
    canGenerate() {
      return this.apiKey.trim() && this.prompt.trim();
    }
  },
  methods: {
    onProviderChange() {
      // Set default model for the selected provider
      this.selectedModel = this.availableModels[this.selectedProvider][0].id;
    },

    async handleGenerate() {
      if (!this.canGenerate) return;

      this.isLoading = true;
      this.errorMessage = '';

      try {
        const response = await this.callAIAPI();
        this.$emit('generate', response);
        this.resetForm();
      } catch (error) {
        this.errorMessage = error.message || 'Failed to generate content. Please check your API key and try again.';
      } finally {
        this.isLoading = false;
      }
    },

    async callAIAPI() {
      // Import the API client
      const { default: apiClient } = await import('../api/client.js');

      try {
        const response = await apiClient.post('/api/ai-generate/', {
          provider: this.selectedProvider,
          model: this.selectedModel,
          api_key: this.apiKey,
          prompt: this.prompt
        });

        return response.data.text;

      } catch (error) {
        if (error.response?.data?.error) {
          throw new Error(error.response.data.error);
        }
        if (error.message.includes('Network Error')) {
          throw new Error('Network error. Please check your internet connection.');
        }
        throw error;
      }
    },

    resetForm() {
      this.prompt = '';
      this.errorMessage = '';
    }
  },
  watch: {
    isOpen(newVal) {
      if (!newVal) {
        this.resetForm();
      }
    }
  }
};
</script>
