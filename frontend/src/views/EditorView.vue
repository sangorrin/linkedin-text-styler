<template>
  <div class="editor-view min-h-screen bg-gray-100">
    <div class="max-w-7xl mx-auto py-8 px-4">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <!-- Left Column: Editor -->
        <div class="lg:col-span-2">
          <h1 class="text-3xl font-bold text-gray-900 mb-6">LinkedIn Text Styler</h1>

          <!-- Unified Toolbar -->
          <EditorToolbar
            @apply-font="handleApplyFont"
            @insert-icon="handleInsertIcon"
            @insert-itemizer="handleInsertItemizer"
            @set-alignment="handleSetAlignment"
            @insert-list="handleInsertList"
            @attach-image="handleAttachImage"
            @clear-formatting="handleClearFormatting"
          />

          <!-- Editor -->
          <Editor ref="editor" />

          <!-- Actions -->
          <div class="mt-4 flex flex-wrap gap-3">
            <button
              @click="showSaveModal = true"
              :disabled="!editorHasContent"
              class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              💾 Save Draft
            </button>
            <CopyButton
              :content="editorContent"
              @copy-success="handleCopySuccess"
              @copy-error="handleCopyError"
            />
            <button
              @click="clearEditor"
              :disabled="!editorHasContent"
              class="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              🗑️ Clear
            </button>
          </div>

          <!-- Feedback Message -->
          <div v-if="message" class="mt-4 p-3 rounded-lg" :class="messageClass">
            {{ message }}
          </div>
        </div>

        <!-- Right Column: History -->
        <div class="lg:col-span-1">
          <HistoryList ref="historyList" @load="loadHistory" />
        </div>

      </div>
    </div>

    <!-- Save Modal -->
    <div v-if="showSaveModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 class="text-xl font-bold mb-4">Save Draft</h3>
        <input
          v-model="draftName"
          type="text"
          placeholder="Enter draft name (e.g., 'Job Post 1')"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          @keyup.enter="saveDraft"
        />
        <div class="flex gap-3">
          <button
            @click="saveDraft"
            :disabled="!draftName || saving"
            class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            {{ saving ? 'Saving...' : 'Save' }}
          </button>
          <button
            @click="showSaveModal = false"
            class="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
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
import HistoryList from '../components/HistoryList.vue';
import CopyButton from '../components/CopyButton.vue';
import apiClient from '../api/client.js';

export default {
  name: 'EditorView',
  components: {
    EditorToolbar,
    Editor,
    HistoryList,
    CopyButton
  },
  data() {
    return {
      message: '',
      messageClass: '',
      showSaveModal: false,
      draftName: '',
      saving: false,
      editorContent: ''
    };
  },
  computed: {
    editorHasContent() {
      return this.editorContent && this.editorContent.trim().length > 0;
    }
  },
  methods: {
    handleApplyFont(fontKey) {
      this.$refs.editor.applyFont(fontKey);
      this.updateEditorContent();
    },

    handleInsertIcon(icon) {
      this.$refs.editor.insertIcon(icon);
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

    clearEditor() {
      if (confirm('Clear all content?')) {
        this.$refs.editor.clear();
        this.editorContent = '';
        this.showMessage('Content cleared', 'success');
      }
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
        this.$refs.historyList.fetchHistories();
      } catch (err) {
        this.showMessage('❌ Failed to save draft', 'error');
      } finally {
        this.saving = false;
      }
    },

    loadHistory(history) {
      this.$refs.editor.setContent(history.content);
      this.editorContent = history.content;
      this.showMessage(`Loaded: ${history.name}`, 'success');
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
    // Watch for editor content changes
    setInterval(() => {
      this.updateEditorContent();
    }, 500);
  }
};

</script>
