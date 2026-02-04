<template>
  <div class="editor-view min-h-screen bg-gradient-to-br from-surface-50 via-primary-50/30 to-accent-50/20">
    <div class="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div class="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 class="text-4xl font-bold text-surface-900 mb-2">LinkedIn Text Styler</h1>
          <p class="text-surface-600">Create professional, styled content for LinkedIn</p>
        </div>
        <button
          @click="logout"
          class="px-5 py-2.5 text-sm font-medium bg-white text-surface-700 rounded-lg hover:bg-surface-50 border border-surface-200 transition-all shadow-sm hover:shadow"
        >
          Logout
        </button>
      </div>

      <!-- Unified Toolbar -->
      <EditorToolbar
        :drafts="histories"
        :drafts-loading="historyLoading"
        :draft-title-limit="32"
        :is-bold="editorStyles.bold"
        :is-italic="editorStyles.italic"
        :is-underline="editorStyles.underline"
        :is-strikethrough="editorStyles.strikethrough"
        @apply-font="handleApplyFont"
        @toggle-bold="handleToggleBold"
        @toggle-italic="handleToggleItalic"
        @toggle-underline="handleToggleUnderline"
        @toggle-strikethrough="handleToggleStrikethrough"
        @insert-icon="handleInsertIcon"
        @insert-itemizer="handleInsertItemizer"
        @set-alignment="handleSetAlignment"
        @insert-list="handleInsertList"
        @attach-image="handleAttachImage"
        @clear-formatting="handleClearFormatting"
        @load-draft="loadHistory"
        @insert-ai-text="handleInsertAIText"
      />

      <!-- Editor -->
      <Editor
        ref="editor"
        @selection-styles-changed="handleSelectionStylesChanged"
      />

      <!-- Actions -->
      <div class="mt-6 flex flex-wrap gap-3">
        <button
          @click="showSaveModal = true"
          :disabled="!editorHasContent"
          class="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all shadow-md hover:shadow-lg disabled:from-surface-300 disabled:to-surface-300 disabled:cursor-not-allowed font-medium"
        >
          💾 Save Draft
        </button>
        <CopyButton
          :content="editorContent"
          @copy-success="handleCopySuccess"
          @copy-error="handleCopyError"
        />
        <button
          @click="showClearModal = true"
          :disabled="!editorHasContent"
          class="px-6 py-3 bg-white text-surface-700 rounded-lg hover:bg-surface-50 transition-all border border-surface-300 shadow-sm hover:shadow disabled:bg-surface-100 disabled:cursor-not-allowed font-medium"
        >
          🗑️ Clear
        </button>
      </div>

      <!-- Feedback Message -->
      <div v-if="message" class="mt-4 p-3 rounded-lg" :class="messageClass">
        {{ message }}
      </div>
    </div>

    <!-- Save Modal -->
    <div v-if="showSaveModal" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        <h3 class="text-2xl font-bold mb-6 text-surface-900">Save Draft</h3>
        <input
          v-model="draftName"
          type="text"
          placeholder="Enter draft name (e.g., 'Job Post 1')"
          class="w-full px-4 py-3 border border-surface-300 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          @keyup.enter="saveDraft"
        />
        <div class="flex gap-3">
          <button
            @click="saveDraft"
            :disabled="!draftName || saving"
            class="flex-1 px-5 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all shadow-md hover:shadow-lg disabled:from-surface-300 disabled:to-surface-300 font-medium"
          >
            {{ saving ? 'Saving...' : 'Save' }}
          </button>
          <button
            @click="showSaveModal = false"
            class="flex-1 px-5 py-3 bg-white text-surface-700 border border-surface-300 rounded-lg hover:bg-surface-50 transition-all font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>

    <!-- Clear Modal -->
    <div v-if="showClearModal" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        <h3 class="text-2xl font-bold mb-3 text-surface-900">Clear content?</h3>
        <p class="text-surface-600 mb-6">This will remove all text from the editor.</p>
        <div class="flex gap-3">
          <button
            @click="confirmClear"
            class="flex-1 px-5 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg font-medium"
          >
            Clear
          </button>
          <button
            @click="showClearModal = false"
            class="flex-1 px-5 py-3 bg-white text-surface-700 border border-surface-300 rounded-lg hover:bg-surface-50 transition-all font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import EditorToolbar from '../components/EditorToolbar.vue';
import Editor from '../components/Editor.vue';
import CopyButton from '../components/CopyButton.vue';
import apiClient from '../api/client.js';

export default {
  name: 'EditorView',
  components: {
    EditorToolbar,
    Editor,
    CopyButton
  },
  data() {
    return {
      message: '',
      messageClass: '',
      showSaveModal: false,
      showClearModal: false,
      draftName: '',
      saving: false,
      editorContent: '',
      histories: [],
      historyLoading: false,
      editorStyles: {
        bold: false,
        italic: false,
        underline: false,
        strikethrough: false
      }
    };
  },
  computed: {
    editorHasContent() {
      return this.editorContent && this.editorContent.trim().length > 0;
    }
  },
  methods: {
    handleSelectionStylesChanged(styles) {
      this.editorStyles = { ...styles };
    },

    handleApplyFont(fontKey) {
      this.$refs.editor.applyFont(fontKey);
      this.updateEditorContent();
    },

    handleToggleBold() {
      this.$refs.editor.toggleBold();
      this.updateEditorContent();
    },

    handleToggleItalic() {
      this.$refs.editor.toggleItalic();
      this.updateEditorContent();
    },

    handleToggleUnderline() {
      this.$refs.editor.toggleUnderline();
      this.updateEditorContent();
    },

    handleToggleStrikethrough() {
      this.$refs.editor.toggleStrikethrough();
      this.updateEditorContent();
    },

    handleInsertIcon(icon) {
      this.$refs.editor.insertIcon(icon);
      this.updateEditorContent();
    },

    handleInsertAIText(text) {
      this.$refs.editor.insertText(text);
      this.updateEditorContent();
    },

    handleInsertItemizer(itemData) {
      this.$refs.editor.insertItemizer(itemData);
      this.updateEditorContent();
    },

    handleToggleFormat(format) {
      // Format handling can be extended in the future
      console.log('Toggle format:', format);
    },

    handleSetAlignment(alignment) {
      this.$refs.editor.setAlignment(alignment);
    },

    handleInsertList(type) {
      this.$refs.editor.insertList(type);
      this.updateEditorContent();
    },

    handleAttachImage(imageData) {
      this.$refs.editor.attachImage(imageData);
    },

    handleClearFormatting() {
      this.$refs.editor.clearFormatting();
      this.updateEditorContent();
    },

    updateEditorContent() {
      this.editorContent = this.$refs.editor.getContent();
    },

    handleCopySuccess() {
      this.showMessage('✅ Copied to clipboard! Ready to paste in LinkedIn', 'success');
    },

    handleCopyError() {
      this.showMessage('❌ Failed to copy. Please try again', 'error');
    },

    confirmClear() {
      this.$refs.editor.clear();
      this.editorContent = '';
      this.showClearModal = false;
      this.showMessage('Content cleared', 'success');
    },

    async saveDraft() {
      const content = this.$refs.editor.getContent();

      if (!content) {
        this.showMessage('Nothing to save!', 'warning');
        return;
      }

      if (!this.draftName) {
        this.showMessage('Please enter a draft name', 'warning');
        return;
      }

      this.saving = true;

      try {
        await apiClient.post('/api/history/', {
          name: this.draftName,
          content: content
        });

        this.showMessage('✅ Draft saved!', 'success');
        this.showSaveModal = false;
        this.draftName = '';

        // Refresh history list
        await this.fetchHistories();
      } catch (err) {
        this.showMessage('❌ Failed to save draft', 'error');
      } finally {
        this.saving = false;
      }
    },

    async fetchHistories() {
      this.historyLoading = true;

      try {
        const response = await apiClient.get('/api/history/');
        this.histories = response.data;
      } catch (err) {
        this.showMessage('❌ Failed to load drafts', 'error');
      } finally {
        this.historyLoading = false;
      }
    },

    loadHistory(history) {
      this.$refs.editor.setContent(history.content);
      this.editorContent = history.content;
      this.showMessage(`Loaded: ${history.name}`, 'success');
    },

    logout() {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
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
  },
  mounted() {
    this.fetchHistories();
    // Watch for editor content changes
    setInterval(() => {
      this.updateEditorContent();
    }, 500);
  }
};

</script>
