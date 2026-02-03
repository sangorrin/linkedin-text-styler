<template>
  <button
    @click="handleCopy"
    :disabled="!hasContent"
    class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed relative overflow-hidden"
    :class="{ 'scale-95': copying }"
  >
    <span v-if="!copied">📋 Copy to Clipboard</span>
    <span v-else class="text-green-300">✅ Copied!</span>

    <!-- Success animation -->
    <span
      v-if="copied"
      class="absolute inset-0 bg-green-500 opacity-20 animate-ping"
    ></span>
  </button>
</template>

<script>
import { copyToClipboard } from '../utils/clipboard.js';

export default {
  name: 'CopyButton',
  props: {
    content: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      copied: false,
      copying: false
    };
  },
  computed: {
    hasContent() {
      return this.content && this.content.trim().length > 0;
    }
  },
  methods: {
    async handleCopy() {
      if (!this.hasContent) return;

      this.copying = true;
      const success = await copyToClipboard(this.content);

      if (success) {
        this.copied = true;
        this.$emit('copy-success');

        setTimeout(() => {
          this.copied = false;
        }, 2000);
      } else {
        this.$emit('copy-error');
      }

      this.copying = false;
    }
  }
};
</script>
