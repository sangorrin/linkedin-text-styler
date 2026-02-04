<template>
  <div class="style-buttons flex gap-1 p-2 bg-white border-b border-gray-200">
    <button
      @click="$emit('toggle-bold')"
      :class="['px-3 py-2 text-sm font-bold border rounded transition-colors',
        isBold ? 'bg-blue-500 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100']"
      title="Bold (Ctrl+B)"
    >
      B
    </button>
    <button
      @click="$emit('toggle-italic')"
      :class="['px-3 py-2 text-sm italic border rounded transition-colors',
        isItalic ? 'bg-blue-500 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100']"
      title="Italic (Ctrl+I)"
    >
      I
    </button>
    <button
      @click="$emit('toggle-underline')"
      :class="['px-3 py-2 text-sm underline border rounded transition-colors',
        isUnderline ? 'bg-blue-500 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100']"
      title="Underline (Ctrl+U)"
    >
      U
    </button>
    <button
      @click="$emit('toggle-strikethrough')"
      :class="['px-3 py-2 text-sm line-through border rounded transition-colors',
        isStrikethrough ? 'bg-blue-500 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100']"
      title="Strikethrough"
    >
      S
    </button>
  </div>
</template>

<script>
export default {
  name: 'StyleButtons',
  props: {
    isBold: {
      type: Boolean,
      default: false
    },
    isItalic: {
      type: Boolean,
      default: false
    },
    isUnderline: {
      type: Boolean,
      default: false
    },
    isStrikethrough: {
      type: Boolean,
      default: false
    }
  },
  emits: ['toggle-bold', 'toggle-italic', 'toggle-underline', 'toggle-strikethrough']
};
</script>
