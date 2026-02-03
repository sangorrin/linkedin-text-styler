<template>
  <div class="editor-view min-h-screen bg-gray-100">
    <div class="max-w-6xl mx-auto py-8 px-4">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">LinkedIn Text Styler</h1>

      <!-- Font Toolbar -->
      <div class="mb-4">
        <h2 class="text-sm font-semibold text-gray-700 mb-2">Fonts (select text first):</h2>
        <FontToolbar @apply-font="handleApplyFont" />
      </div>

      <!-- Icon Toolbar -->
      <div class="mb-4">
        <h2 class="text-sm font-semibold text-gray-700 mb-2">Icons:</h2>
        <IconToolbar @insert-icon="handleInsertIcon" />
      </div>

      <!-- Editor -->
      <Editor ref="editor" />

      <!-- Actions -->
      <div class="mt-4 flex gap-3">
        <button
          @click="copyToClipboard"
          class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          📋 Copy to Clipboard
        </button>
        <button
          @click="clearEditor"
          class="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          🗑️ Clear
        </button>
      </div>

      <!-- Feedback Message -->
      <div v-if="message" class="mt-4 p-3 rounded-lg" :class="messageClass">
        {{ message }}
      </div>
    </div>
  </div>
</template>

<script>
import FontToolbar from '../components/FontToolbar.vue';
import IconToolbar from '../components/IconToolbar.vue';
import Editor from '../components/Editor.vue';

export default {
  name: 'EditorView',
  components: {
    FontToolbar,
    IconToolbar,
    Editor
  },
  data() {
    return {
      message: '',
      messageClass: ''
    };
  },
  methods: {
    handleApplyFont(fontKey) {
      this.$refs.editor.applyFont(fontKey);
    },

    handleInsertIcon(icon) {
      this.$refs.editor.insertIcon(icon);
    },

    async copyToClipboard() {
      const content = this.$refs.editor.getContent();

      if (!content) {
        this.showMessage('Nothing to copy!', 'warning');
        return;
      }

      try {
        await navigator.clipboard.writeText(content);
        this.showMessage('✅ Copied to clipboard!', 'success');
      } catch (err) {
        this.showMessage('❌ Failed to copy', 'error');
      }
    },

    clearEditor() {
      if (confirm('Clear all content?')) {
        this.$refs.editor.clear();
        this.showMessage('Content cleared', 'success');
      }
    },

    showMessage(text, type) {
      this.message = text;
      this.messageClass = {
        'bg-green-100 text-green-800': type === 'success',
        'bg-yellow-100 text-yellow-800': type === 'warning',
        'bg-red-100 text-red-800': type === 'error'
      };

      setTimeout(() => {
        this.message = '';
      }, 3000);
    }
  }
};
</script>
