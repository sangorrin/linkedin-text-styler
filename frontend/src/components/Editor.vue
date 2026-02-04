<template>
  <div class="editor-container">
    <!-- Main Editor -->
    <div class="editor-wrapper bg-white border-2 border-surface-200 rounded-xl p-6 min-h-[300px] shadow-lg hover:border-primary-400 transition-all hover:shadow-xl">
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

    <!-- Preview Pane - LinkedIn Post Style -->
    <div class="preview-wrapper mt-6 bg-white border border-surface-200 rounded-xl shadow-lg overflow-hidden">
      <div class="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-surface-50 to-primary-50/30 border-b border-surface-200">
        <h3 class="text-sm font-semibold text-surface-800 flex items-center">
          <span class="mr-2">👁️</span> Preview
        </h3>
        <span class="text-xs text-surface-600 font-medium">{{ content.length }} characters</span>
      </div>

      <!-- LinkedIn Post Mock -->
      <div class="p-6">
        <!-- Profile Header -->
        <div class="flex items-start gap-3 mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-md">
            {{ companyInitials }}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-sm text-surface-900">{{ companyName }}</div>
            <div class="text-xs text-surface-600">{{ followerCount }} followers</div>
            <div class="flex items-center gap-1 text-xs text-surface-500">
              <span>1h</span>
              <span>•</span>
              <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0ZM4.5 7.5a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1h-7Z"/>
                <circle cx="8" cy="8" r="6" stroke="currentColor" fill="none"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- Post Content -->
        <div class="preview-content text-sm leading-relaxed whitespace-pre-wrap break-words mb-3" v-html="previewHtml"></div>

        <!-- Attached Image -->
        <div v-if="attachedImage" class="mb-3">
          <img :src="attachedImage" class="w-full rounded border border-gray-200" alt="Attached image" />
        </div>

        <!-- Post Stats -->
        <div class="flex items-center justify-between py-2 text-xs text-gray-600 border-t border-b border-gray-200">
          <div class="flex items-center gap-1">
            <span class="inline-flex items-center justify-center w-4 h-4 bg-blue-600 rounded-full text-white" style="font-size: 10px">👍</span>
            <span>{{ likeCount }}</span>
          </div>
          <div class="flex items-center gap-3">
            <span>{{ commentCount }} comments</span>
            <span>{{ shareCount }} shares</span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex items-center justify-around pt-2">
          <button class="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded text-sm font-semibold">
            <span>👍</span>
            <span>Like</span>
          </button>
          <button class="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded text-sm font-semibold">
            <span>💬</span>
            <span>Comment</span>
          </button>
          <button class="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded text-sm font-semibold">
            <span>🔄</span>
            <span>Share</span>
          </button>
          <button class="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded text-sm font-semibold">
            <span>📨</span>
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Selection Required Modal -->
    <div v-if="showSelectionModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 class="text-xl font-bold mb-2">Select text first</h3>
        <p class="text-sm text-gray-600 mb-4">Highlight some text in the editor before applying a font style.</p>
        <button
          @click="showSelectionModal = false"
          class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          OK
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { transformText, detectStyles, toggleStyle, applyFont, toPlainText } from '../utils/unicode.js';

export default {
  name: 'Editor',
  data() {
    return {
      content: '',
      savedSelection: null,
      savedSelectionText: '',
      alignment: 'left',
      attachedImage: null,
      companyName: 'Your Company',
      companyInitials: 'YC',
      followerCount: '1,234',
      likeCount: 0,
      commentCount: 0,
      shareCount: 0,
      showSelectionModal: false,
      selectionStart: 0,
      selectionEnd: 0,
      currentFont: 'sansSerif'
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
    },
    previewHtml() {
      if (!this.content) {
        return '<span class="text-gray-400 italic">Your styled text will appear here...</span>';
      }
      return this.$refs.editor ? this.$refs.editor.innerHTML : this.content;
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
        this.savedSelectionText = selection.toString();
        const indices = this.getSelectionIndices();
        if (indices) {
          this.selectionStart = indices.start;
          this.selectionEnd = indices.end;
        }
        // Detect and emit styles of selected text
        this.detectSelectionStyles();
      }
    },

    detectSelectionStyles() {
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) {
        this.$emit('selection-styles-changed', {
          bold: false,
          italic: false,
          underline: false,
          strikethrough: false
        });
        return;
      }

      const selectedText = selection.toString();
      if (!selectedText) {
        this.$emit('selection-styles-changed', {
          bold: false,
          italic: false,
          underline: false,
          strikethrough: false
        });
        return;
      }

      const styles = detectStyles(selectedText);
      this.$emit('selection-styles-changed', styles);
    },

    restoreSelection() {
      if (this.savedSelection) {
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(this.savedSelection);
      }
    },

    applyFont(fontKey) {
      this.currentFont = fontKey;

      const indices = this.getSelectionIndices() || {
        start: this.selectionStart,
        end: this.selectionEnd
      };

      if (!indices || indices.start === indices.end) {
        this.showSelectionModal = true;
        return;
      }

      const fullText = this.$refs.editor.innerText;
      const selectedText = fullText.slice(indices.start, indices.end);

      if (!selectedText) {
        this.showSelectionModal = true;
        return;
      }

      // Use the applyFont helper which preserves existing styles
      const transformedText = applyFont(selectedText, fontKey);

      this.$refs.editor.innerText =
        fullText.slice(0, indices.start) +
        transformedText +
        fullText.slice(indices.end);

      this.updateContent();

      // Store the new selection range for the next operation
      const newStart = indices.start;
      const newEnd = indices.start + transformedText.length;
      this.selectionStart = newStart;
      this.selectionEnd = newEnd;

      this.$nextTick(() => {
        setTimeout(() => {
          this.setSelectionByIndices(newStart, newEnd);
          this.saveSelection();
        }, 0);
      });
    },

    toggleBold() {
      this.applyStyleToggle('bold');
    },

    toggleItalic() {
      this.applyStyleToggle('italic');
    },

    toggleUnderline() {
      this.applyStyleToggle('underline');
    },

    toggleStrikethrough() {
      this.applyStyleToggle('strikethrough');
    },

    applyStyleToggle(style) {
      const indices = this.getSelectionIndices() || {
        start: this.selectionStart,
        end: this.selectionEnd
      };

      if (!indices || indices.start === indices.end) {
        this.showSelectionModal = true;
        return;
      }

      const fullText = this.$refs.editor.innerText;
      const selectedText = fullText.slice(indices.start, indices.end);

      if (!selectedText) {
        this.showSelectionModal = true;
        return;
      }

      // Use the toggleStyle helper
      const transformedText = toggleStyle(selectedText, style, this.currentFont);

      this.$refs.editor.innerText =
        fullText.slice(0, indices.start) +
        transformedText +
        fullText.slice(indices.end);

      this.updateContent();

      // Store the new selection range for the next operation
      const newStart = indices.start;
      const newEnd = indices.start + transformedText.length;
      this.selectionStart = newStart;
      this.selectionEnd = newEnd;

      this.$nextTick(() => {
        // Use setTimeout to ensure DOM is fully updated
        setTimeout(() => {
          this.setSelectionByIndices(newStart, newEnd);
          this.saveSelection();
        }, 0);
      });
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

    insertText(text) {
      this.$refs.editor.focus();
      this.restoreSelection();

      const selection = window.getSelection();
      const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

      if (range) {
        const textNode = document.createTextNode(text);
        range.insertNode(textNode);

        // Move cursor after the text
        range.setStartAfter(textNode);
        range.setEndAfter(textNode);
        selection.removeAllRanges();
        selection.addRange(range);

        this.updateContent();
        this.saveSelection();
      }
    },

    insertItemizer(itemData) {
      this.$refs.editor.focus();

      const indices = this.getSelectionIndices() || {
        start: this.selectionStart,
        end: this.selectionEnd
      };

      // List of common itemizer patterns to detect
      const itemizers = ['•', '◦', '▪', '▫', '‣', '⁃', '✓', '✔', '☑', '☐', '☒', '✗', '✘',
                         '→', '⇒', '➔', '➜', '➤', '⦿', '◉', '○', '●', '◆', '◇', '★', '☆'];
      const numberedPattern = /^\d+\.\s/;

      // Function to remove existing itemizer from a line
      const removeExistingItemizer = (line) => {
        const trimmed = line.trimStart();
        // Check for numbered list
        if (numberedPattern.test(trimmed)) {
          return line.replace(/^\s*\d+\.\s/, '');
        }
        // Check for character itemizers
        for (const itemizer of itemizers) {
          if (trimmed.startsWith(itemizer + ' ')) {
            return line.replace(new RegExp(`^\\s*${itemizer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s`), '');
          }
        }
        return line;
      };

      const fullContent = this.$refs.editor.innerText;

      if (!indices || indices.start === indices.end) {
        const prefix = itemData.isNumbered ? '1. ' : `${itemData.char} `;
        const insertAt = indices ? indices.start : fullContent.length;
        const updated = `${fullContent.slice(0, insertAt)}\n${prefix}${fullContent.slice(insertAt)}`;
        this.$refs.editor.innerText = updated;
        this.selectionStart = insertAt + prefix.length + 1;
        this.selectionEnd = this.selectionStart;
        this.savedSelectionText = '';
        this.updateContent();
        this.saveSelection();
        return;
      }

      const allLines = fullContent.split('\n');
      const lineStartOffsets = [];
      let cursor = 0;
      for (const line of allLines) {
        lineStartOffsets.push(cursor);
        cursor += line.length + 1;
      }

      let startLineIndex = 0;
      let endLineIndex = allLines.length - 1;

      for (let i = 0; i < allLines.length; i++) {
        const lineStart = lineStartOffsets[i];
        const lineEnd = lineStart + allLines[i].length;
        const intersects = indices.start <= lineEnd && indices.end > lineStart;
        if (intersects) {
          startLineIndex = i;
          break;
        }
      }

      for (let i = startLineIndex; i < allLines.length; i++) {
        const lineStart = lineStartOffsets[i];
        if (indices.end <= lineStart) {
          endLineIndex = i - 1;
          break;
        }
        endLineIndex = i;
      }

      this.applyItemizerToLines(
        allLines,
        startLineIndex,
        endLineIndex - startLineIndex + 1,
        itemData,
        removeExistingItemizer
      );
    },

    applyItemizerToLines(allLines, startIndex, count, itemData, removeExistingItemizer) {
      // Apply itemizer only to selected lines
      for (let i = 0; i < count; i++) {
        const lineIndex = startIndex + i;
        if (lineIndex < allLines.length) {
          let line = allLines[lineIndex];

          // Remove existing itemizer if present
          line = removeExistingItemizer(line);

          // Add new itemizer
          if (itemData.isNumbered) {
            allLines[lineIndex] = `${i + 1}. ${line}`;
          } else {
            allLines[lineIndex] = `${itemData.char} ${line}`;
          }
        }
      }

      // Update editor with modified content
      this.$refs.editor.innerText = allLines.join('\n');
      this.savedSelectionText = '';
      this.updateContent();
      this.saveSelection();
    },

    getSelectionIndices() {
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) return null;

      const range = selection.getRangeAt(0);
      const editor = this.$refs.editor;
      if (!editor.contains(range.startContainer) || !editor.contains(range.endContainer)) {
        return null;
      }

      // Function to get the text offset of a position in the contenteditable
      // by walking through all text nodes and counting characters
      const getOffsetInEditor = (container, offset) => {
        let charCount = 0;
        const walker = document.createTreeWalker(
          editor,
          NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
          null
        );

        let node;
        while (node = walker.nextNode()) {
          if (node.nodeType === Node.TEXT_NODE) {
            if (node === container) {
              return charCount + offset;
            }
            charCount += node.textContent.length;
          } else if (node.nodeName === 'BR') {
            charCount += 1;
          } else if (node.nodeName === 'DIV' && node !== editor) {
            // DIV elements create line breaks (except the editor itself)
            // Only count if it's not the first child
            const parent = node.parentNode;
            const index = Array.from(parent.childNodes).indexOf(node);
            if (index > 0) {
              charCount += 1;
            }
          }
        }

        return charCount;
      };

      const start = getOffsetInEditor(range.startContainer, range.startOffset);
      const end = getOffsetInEditor(range.endContainer, range.endOffset);

      return {
        start: Math.min(start, end),
        end: Math.max(start, end)
      };
    },

    setSelectionByIndices(startIndex, endIndex) {
      const editor = this.$refs.editor;
      if (!editor) return;

      const range = document.createRange();
      const selection = window.getSelection();

      let charCount = 0;
      let startNode = null, startOffset = 0;
      let endNode = null, endOffset = 0;
      let found = { start: false, end: false };

      const walker = document.createTreeWalker(
        editor,
        NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
        null
      );

      let node;
      while (node = walker.nextNode()) {
        if (node.nodeType === Node.TEXT_NODE) {
          const textLength = node.textContent.length;

          // Check for start position
          if (!found.start && charCount + textLength >= startIndex) {
            startNode = node;
            startOffset = startIndex - charCount;
            found.start = true;
          }

          // Check for end position
          if (!found.end && charCount + textLength >= endIndex) {
            endNode = node;
            endOffset = endIndex - charCount;
            found.end = true;
            break;
          }

          charCount += textLength;
        } else if (node.nodeName === 'BR') {
          if (!found.start && charCount + 1 >= startIndex) {
            startNode = node.parentNode;
            startOffset = Array.from(node.parentNode.childNodes).indexOf(node) + 1;
            found.start = true;
          }
          if (!found.end && charCount + 1 >= endIndex) {
            endNode = node.parentNode;
            endOffset = Array.from(node.parentNode.childNodes).indexOf(node) + 1;
            found.end = true;
            break;
          }
          charCount += 1;
        } else if (node.nodeName === 'DIV' && node !== editor) {
          const parent = node.parentNode;
          const index = Array.from(parent.childNodes).indexOf(node);
          if (index > 0) {
            if (!found.start && charCount + 1 >= startIndex) {
              startNode = node;
              startOffset = 0;
              found.start = true;
            }
            if (!found.end && charCount + 1 >= endIndex) {
              endNode = node;
              endOffset = 0;
              found.end = true;
              break;
            }
            charCount += 1;
          }
        }
      }

      if (startNode && endNode) {
        range.setStart(startNode, startOffset);
        range.setEnd(endNode, endOffset);
        selection.removeAllRanges();
        selection.addRange(range);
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
    },

    attachImage(imageData) {
      this.attachedImage = imageData;
      // Random stats for realism
      this.likeCount = Math.floor(Math.random() * 50) + 1;
      this.commentCount = Math.floor(Math.random() * 10);
      this.shareCount = Math.floor(Math.random() * 5);
    },

    clearFormatting() {
      // Get all the content as plain text
      const styledText = this.$refs.editor.innerText;
      // Convert to plain ASCII, removing all Unicode formatting
      const plainText = toPlainText(styledText);
      this.$refs.editor.innerText = plainText;
      this.content = plainText;
      this.alignment = 'left';
      this.attachedImage = null;
    },

    convertToPlainText(text) {
      // Use the toPlainText function from unicode.js
      return toPlainText(text);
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
