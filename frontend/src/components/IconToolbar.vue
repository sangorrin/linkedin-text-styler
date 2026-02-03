<template>
  <div class="icon-toolbar bg-white border-b border-gray-200 p-3">
    <div class="flex flex-wrap gap-2">
      <button
        v-for="icon in icons"
        :key="icon"
        @click="$emit('insert-icon', icon)"
        class="px-3 py-2 text-2xl border border-gray-300 rounded hover:bg-blue-50 hover:border-blue-500 transition-colors"
        :title="`Insert ${icon}`"
      >
        {{ icon }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IconToolbar',
  emits: ['insert-icon'],
  data() {
    return {
      icons: ['🚀', '🎯', '🔥', '✨', '💡', '⚡', '🎨', '📌', '👉', '💎', '⭐', '🏆', '✅', '⚙️', '💻', '📱']
    };
  }
};
</script>
