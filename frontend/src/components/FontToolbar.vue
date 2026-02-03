<template>
  <div class="font-toolbar bg-white border-b border-gray-200 p-3">
    <div class="flex flex-wrap gap-2">
      <button
        v-for="(name, key) in fonts"
        :key="key"
        @click="$emit('apply-font', key)"
        class="px-3 py-2 text-sm border border-gray-300 rounded hover:bg-blue-50 hover:border-blue-500 transition-colors"
        :title="name"
      >
        {{ name }}
      </button>
    </div>
  </div>
</template>

<script>
import { getAvailableFonts } from '../utils/unicode.js';

export default {
  name: 'FontToolbar',
  emits: ['apply-font'],
  data() {
    return {
      fonts: getAvailableFonts()
    };
  }
};
</script>
