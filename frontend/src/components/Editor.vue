<template>
  <div class="editor-container">
    <!-- Main Editor -->
    <div class="editor-wrapper bg-white border-2 border-gray-300 rounded-lg p-4 min-h-[300px] shadow-sm hover:border-blue-400 transition-colors">
      <div
        ref="editor"
        contenteditable="true"
        @input="updateContent"
        @mouseup="saveSelection"
        @keyup="saveSelection"
        :class="['editor-content outline-none min-h-[280px] text-lg leading-relaxed focus:ring-0', alignmentClass]"
        placeholder="Type your text here..."
      ></div>
    </div>

    <!-- Preview Pane -->
    <div class="preview-wrapper mt-4 bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-300 rounded-lg p-4 min-h-[200px] shadow-sm">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-semibold text-gray-700 flex items-center">
          <span class="mr-2">👁️</span> Preview
        </h3>
        <span class="text-xs text-gray-500">{{ content.length }} characters</span>
      </div>
      <div class="preview-content text-lg leading-relaxed whitespace-pre-wrap break-words">
        <span v-if="!content" class="text-gray-400 italic">Your styled text will appear here...</span>
        <span v-else>{{ content }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { transformText } from '../utils/unicode.js';

export default {
  name: 'Editor',
  data() {
    return {
      content: '',
      savedSelection: null,
      alignment: 'left'
    };
  },
  computed: {
    alignmentClass() {
      return {
        'text-left': this.alignment === 'left',
        'text-center': this.alignment === 'center',
        'text-right': this.alignment === 'right',
        'text-justify': this.alignment === 'justify'
      };
    }
  },
  methods: {
    updateContent() {
      this.content = this.$refs.editor.innerText;
    },

    saveSelection() {
      const selection = window.getSelection();
      if (selection.rangeCount > 0) {
        this.savedSelection = selection.getRangeAt(0);
      }
    },

    restoreSelection() {
      if (this.savedSelection) {
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(this.savedSelection);
      }
    },

    applyFont(fontKey) {
      this.restoreSelection();
      const selection = window.getSelection();

      if (!selection.rangeCount || selection.isCollapsed) {
        alert('Please select some text first');
        return;
      }

      const range = selection.getRangeAt(0);
      const selectedText = range.toString();

      if (selectedText) {
        const transformedText = transformText(selectedText, fontKey);

        // Delete selected text and insert transformed text
        range.deleteContents();
        const textNode = document.createTextNode(transformedText);
        range.insertNode(textNode);

        // Move cursor to end of inserted text
        range.setStartAfter(textNode);
        range.setEndAfter(textNode);
        selection.removeAllRanges();
        selection.addRange(range);

        // Update content
        this.updateContent();
        this.saveSelection();
      }
    },

    insertIcon(icon) {
      this.$refs.editor.focus();
      this.restoreSelection();

      const selection = window.getSelection();
      const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

      if (range) {
        const iconNode = document.createTextNode(icon);
        range.insertNode(iconNode);

        // Move cursor after the icon
        range.setStartAfter(iconNode);
        range.setEndAfter(iconNode);
        selection.removeAllRanges();
        selection.addRange(range);

        this.updateContent();
        this.saveSelection();
      }
    },

    setAlignment(align) {
      this.alignment = align;
    },

    insertList(type) {
      this.$refs.editor.focus();
      this.restoreSelection();

      const selection = window.getSelection();
      const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

      if (range) {
        let listText = '';
        if (type === 'numbered') {
          listText = '\n1. ';
        } else if (type === 'bulleted') {
          listText = '\n• ';
        } else if (type === 'checkbox') {
          listText = '\n☐ ';
        }

        const textNode = document.createTextNode(listText);
        range.insertNode(textNode);

        // Move cursor after the list marker
        range.setStartAfter(textNode);
        range.setEndAfter(textNode);
        selection.removeAllRanges();
        selection.addRange(range);

        this.updateContent();
        this.saveSelection();
      }
    },

    getContent() {
      return this.content;
    },

    setContent(text) {
      this.$refs.editor.innerText = text;
      this.content = text;
    },

    clear() {
      this.$refs.editor.innerText = '';
      this.content = '';
    }
  },
  mounted() {
    // Set initial selection at the end of content
    this.$refs.editor.focus();
    this.saveSelection();
  }
};
</script>

<style scoped>
.editor-content:empty:before {
  content: attr(placeholder);
  color: #9ca3af;
}
</style>
