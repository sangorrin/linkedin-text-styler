<template>
  <div class="editor-toolbar bg-white border-2 border-surface-200 rounded-xl p-4 mb-6 shadow-lg">
    <div class="flex flex-wrap gap-2 items-center">

      <!-- Saved Drafts Dropdown -->
      <Menu as="div" class="relative">
        <MenuButton class="toolbar-button px-3 py-2 text-sm font-medium flex items-center gap-1 hover:bg-surface-50 rounded-lg transition-colors">
          <span>Saved drafts</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </MenuButton>
        <MenuItems class="absolute left-0 mt-1 w-64 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-96 overflow-y-auto">
          <div v-if="draftsLoading" class="px-4 py-3 text-sm text-gray-500">Loading drafts...</div>
          <div v-else-if="drafts.length === 0" class="px-4 py-3 text-sm text-surface-500">
            No saved drafts yet
          </div>
          <template v-else>
            <MenuItem v-for="draft in drafts" :key="draft.id" v-slot="{ active, close }">
              <button
                @click="selectDraft(draft); close()"
                :class="[
                  'w-full text-left px-4 py-2 text-sm flex items-center justify-between gap-2 transition-colors',
                  active ? 'bg-primary-50' : ''
                ]"
                :title="draft.name"
              >
                <span class="truncate">{{ truncateDraftTitle(draft.name) }}</span>
                <span class="text-xs text-surface-400">Load</span>
              </button>
            </MenuItem>
          </template>
        </MenuItems>
      </Menu>

      <!-- Font Family Dropdown -->
      <Menu as="div" class="relative">
        <MenuButton class="toolbar-button px-3 py-2 text-sm font-medium flex items-center gap-1 hover:bg-surface-50 rounded-lg transition-colors">
          <span>{{ selectedFont }}</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </MenuButton>
        <MenuItems class="absolute left-0 mt-1 w-48 bg-white border border-surface-200 rounded-xl shadow-lg z-10 max-h-96 overflow-y-auto">
          <MenuItem v-for="(name, key) in fonts" :key="key" v-slot="{ active }">
            <button
              @click="applyFont(key)"
              :class="[
                'w-full text-left px-4 py-2 text-sm transition-colors',
                active ? 'bg-primary-50' : ''
              ]"
            >
              {{ fontLabel(name, key) }}
            </button>
          </MenuItem>
        </MenuItems>
      </Menu>

      <div class="w-px h-6 bg-gray-300"></div>

      <!-- Style Buttons (Bold, Italic, Underline, Strikethrough) -->
      <div class="flex gap-1">
        <button
          @click="$emit('toggle-bold')"
          :class="['px-3 py-2 text-sm font-bold border rounded-lg transition-all',
            isBold ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white border-primary-600 shadow-md' : 'bg-white text-surface-700 border-surface-300 hover:bg-surface-50']"
          title="Bold"
        >
          B
        </button>
        <button
          @click="$emit('toggle-italic')"
          :class="['px-3 py-2 text-sm italic border rounded-lg transition-all',
            isItalic ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white border-primary-600 shadow-md' : 'bg-white text-surface-700 border-surface-300 hover:bg-surface-50']"
          title="Italic"
        >
          I
        </button>
        <button
          @click="$emit('toggle-underline')"
          :class="['px-3 py-2 text-sm underline border rounded-lg transition-all',
            isUnderline ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white border-primary-600 shadow-md' : 'bg-white text-surface-700 border-surface-300 hover:bg-surface-50']"
          title="Underline"
        >
          U
        </button>
        <button
          @click="$emit('toggle-strikethrough')"
          :class="['px-3 py-2 text-sm line-through border rounded-lg transition-all',
            isStrikethrough ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white border-primary-600 shadow-md' : 'bg-white text-surface-700 border-surface-300 hover:bg-surface-50']"
          title="Strikethrough"
        >
          S
        </button>
      </div>

      <div class="w-px h-6 bg-surface-300"></div>

      <!-- Text Alignment -->
      <button
        @click="setAlignment('left')"
        :class="['toolbar-icon-button', alignment === 'left' ? 'active' : '']"
        title="Align Left"
      >
        <svg
          class="w-4 h-4"
          width="16"
          height="16"
          style="min-width: 16px; min-height: 16px;"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#111827"
          stroke-width="2"
          stroke-linecap="round"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="14" y2="12" />
          <line x1="4" y1="18" x2="18" y2="18" />
        </svg>
      </button>
      <button
        @click="setAlignment('right')"
        :class="['toolbar-icon-button', alignment === 'right' ? 'active' : '']"
        title="Align Right"
      >
        <svg
          class="w-4 h-4"
          width="16"
          height="16"
          style="min-width: 16px; min-height: 16px;"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#111827"
          stroke-width="2"
          stroke-linecap="round"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="10" y1="12" x2="20" y2="12" />
          <line x1="6" y1="18" x2="20" y2="18" />
        </svg>
      </button>

      <div class="w-px h-6 bg-gray-300"></div>

      <!-- Emoji/Icon Picker -->
      <div class="relative">
        <button
          @click="showEmojiPicker = !showEmojiPicker"
          class="toolbar-icon-button"
          title="Insert Icon"
        >
          💼
        </button>
        <div
          v-if="showEmojiPicker"
          class="absolute right-0 mt-1 z-50"
          @click.stop
        >
          <div class="bg-white border border-gray-300 rounded-lg shadow-xl max-w-sm">
            <!-- LinkedIn Professional Icons Section -->
            <div class="p-3 border-b border-gray-200">
              <h3 class="text-xs font-semibold text-gray-600 mb-2 uppercase">LinkedIn Icons</h3>
              <div class="grid grid-cols-8 gap-1">
                <button
                  v-for="icon in linkedInIcons"
                  :key="icon.emoji"
                  @click="insertIcon(icon.emoji)"
                  class="text-2xl hover:bg-primary-50 rounded p-1 transition-colors"
                  :title="icon.name"
                >
                  {{ icon.emoji }}
                </button>
              </div>
            </div>
            <!-- Standard Emoji Picker -->
            <emoji-picker
              ref="emojiPicker"
              @emoji-click="handleEmojiClick"
            ></emoji-picker>
          </div>
        </div>
      </div>

      <div class="w-px h-6 bg-surface-300"></div>

      <!-- List Items Dropdown -->
      <Menu as="div" class="relative">
        <MenuButton class="toolbar-icon-button" title="Insert List Item">
          {{ listItems[0].char }}
        </MenuButton>
        <MenuItems class="absolute left-0 mt-1 bg-white border border-surface-200 rounded-xl shadow-lg z-10 p-2 max-h-80 overflow-y-auto">
          <MenuItem v-for="item in listItems" :key="item.char" v-slot="{ close }">
            <button
              @click="insertListItem(item.char); close()"
              class="flex items-center gap-3 w-full text-left px-3 py-2 bg-white hover:bg-primary-50 rounded-lg transition-colors"
              type="button"
            >
              <span class="text-xl w-6 text-center">{{ item.char }}</span>
              <span class="text-sm text-surface-700">{{ item.name }}</span>
            </button>
          </MenuItem>
        </MenuItems>
      </Menu>

      <div class="w-px h-6 bg-surface-300"></div>

      <!-- AI Assistant -->
      <button
        type="button"
        class="toolbar-icon-button"
        title="AI Assistant"
        @click="showAIModal = true"
      >
        ✨
      </button>

      <div class="w-px h-6 bg-surface-300"></div>

      <!-- Image Upload -->
      <button
        type="button"
        class="toolbar-icon-button"
        title="Attach Image"
        @click="triggerImageUpload"
      >
        📎
      </button>
      <input
        ref="imageInput"
        type="file"
        accept="image/*"
        @change="handleImageUpload"
        class="sr-only"
      />
    </div>

    <!-- AI Assistant Modal -->
    <AIAssistantModal
      :is-open="showAIModal"
      @close="showAIModal = false"
      @generate="handleAIGenerate"
    />
  </div>
</template>

<script>
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue';
import { getAvailableFonts, transformText } from '../utils/unicode.js';
import 'emoji-picker-element';
import AIAssistantModal from './AIAssistantModal.vue';

export default {
  name: 'EditorToolbar',
  components: {
    Menu,
    MenuButton,
    MenuItems,
    MenuItem,
    AIAssistantModal
  },
  props: {
    drafts: {
      type: Array,
      default: () => []
    },
    draftsLoading: {
      type: Boolean,
      default: false
    },
    draftTitleLimit: {
      type: Number,
      default: 32
    },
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
  data() {
    return {
      fonts: getAvailableFonts(),
      selectedFont: 'Sans-Serif',
      alignment: 'left',
      showEmojiPicker: false,
      showAIModal: false,
      listItems: [
        { char: '1.', name: 'Numbered List', isNumbered: true },
        { char: '•', name: 'Bullet' },
        { char: '◦', name: 'Circle' },
        { char: '▪', name: 'Square' },
        { char: '▫', name: 'White Square' },
        { char: '‣', name: 'Triangle' },
        { char: '⁃', name: 'Hyphen Bullet' },
        { char: '✓', name: 'Check' },
        { char: '✔', name: 'Bold Check' },
        { char: '☑', name: 'Check Box' },
        { char: '☐', name: 'Empty Box' },
        { char: '☒', name: 'X Box' },
        { char: '✗', name: 'X Mark' },
        { char: '✘', name: 'Bold X' },
        { char: '→', name: 'Right Arrow' },
        { char: '⇒', name: 'Double Arrow' },
        { char: '➔', name: 'Bold Arrow' },
        { char: '➜', name: 'Right Pointer' },
        { char: '➤', name: 'Black Arrow' },
        { char: '⦿', name: 'Circle Dot' },
        { char: '◉', name: 'Fish Eye' },
        { char: '○', name: 'White Circle' },
        { char: '●', name: 'Black Circle' },
        { char: '◆', name: 'Black Diamond' },
        { char: '◇', name: 'White Diamond' },
        { char: '★', name: 'Star' },
        { char: '☆', name: 'White Star' },
      ],
      linkedInIcons: [
        { emoji: '💼', name: 'Briefcase' },
        { emoji: '📊', name: 'Chart' },
        { emoji: '📈', name: 'Trending Up' },
        { emoji: '📉', name: 'Trending Down' },
        { emoji: '💡', name: 'Idea' },
        { emoji: '🎯', name: 'Target' },
        { emoji: '🚀', name: 'Rocket' },
        { emoji: '✅', name: 'Check Mark' },
        { emoji: '⚠️', name: 'Warning' },
        { emoji: '📌', name: 'Pushpin' },
        { emoji: '🔔', name: 'Bell' },
        { emoji: '📢', name: 'Announcement' },
        { emoji: '💻', name: 'Laptop' },
        { emoji: '📱', name: 'Mobile' },
        { emoji: '🏆', name: 'Trophy' },
        { emoji: '⭐', name: 'Star' },
        { emoji: '🔥', name: 'Fire' },
        { emoji: '✨', name: 'Sparkles' },
        { emoji: '💪', name: 'Strength' },
        { emoji: '🤝', name: 'Handshake' },
        { emoji: '👏', name: 'Applause' },
        { emoji: '🎓', name: 'Education' },
        { emoji: '⚙️', name: 'Settings' },
        { emoji: '🔗', name: 'Link' },
        { emoji: '📝', name: 'Memo' },
        { emoji: '📅', name: 'Calendar' },
        { emoji: '⏰', name: 'Time' },
        { emoji: '💰', name: 'Money' },
        { emoji: '🌍', name: 'Globe' },
        { emoji: '🎨', name: 'Art' },
        { emoji: '📣', name: 'Megaphone' },
        { emoji: '🔑', name: 'Key' },
      ]
    };
  },
  methods: {
    applyFont(fontKey) {
      this.selectedFont = this.fonts[fontKey];
      if (fontKey === 'normal') {
        this.$emit('clear-formatting');
      } else {
        this.$emit('apply-font', fontKey);
      }
    },

    fontLabel(name, key) {
      if (key === 'normal') return name;
      return transformText(name, key);
    },

    triggerImageUpload() {
      if (this.$refs.imageInput) {
        this.$refs.imageInput.click();
      }
    },

    handleImageUpload(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.$emit('attach-image', e.target.result);
        };
        reader.readAsDataURL(file);
      }
      // Reset input
      event.target.value = '';
    },

    setAlignment(align) {
      this.alignment = align;
      this.$emit('set-alignment', align);
    },

    insertList(type) {
      this.$emit('insert-list', type);
    },

    insertListItem(char) {
      // Move the used item to the front of the array
      const index = this.listItems.findIndex(item => item.char === char);
      const itemData = this.listItems[index];
      if (index > 0) {
        const item = this.listItems.splice(index, 1)[0];
        this.listItems.unshift(item);
      }
      // Emit with itemizer metadata
      this.$emit('insert-itemizer', { char, isNumbered: itemData.isNumbered || false });
    },

    insertEmoji(emoji) {
      this.$emit('insert-icon', emoji);
      this.showEmojiPicker = false;
    },

    selectDraft(draft) {
      this.$emit('load-draft', draft);
    },

    truncateDraftTitle(title) {
      if (!title) return '';
      if (title.length <= this.draftTitleLimit) return title;
      return `${title.slice(0, this.draftTitleLimit)}...`;
    },

    handleEmojiClick(event) {
      this.insertEmoji(event.detail.unicode);
    },

    insertIcon(icon) {
      this.insertEmoji(icon);
      this.showEmojiPicker = false;
    },

    handleAIGenerate(generatedText) {
      this.showAIModal = false;
      this.$emit('insert-ai-text', generatedText);
    },

    clearFormatting() {
      this.alignment = 'left';
      this.$emit('clear-formatting');
    }
  },
  mounted() {
    // Close emoji picker when clicking outside
    document.addEventListener('click', (e) => {
      if (this.showEmojiPicker && !this.$el.contains(e.target)) {
        this.showEmojiPicker = false;
      }
    });
  }
};
</script>

<style scoped>
.toolbar-button {
  @apply border border-surface-300 rounded-lg bg-white hover:bg-surface-50 transition-all;
}

.toolbar-icon-button {
  @apply w-8 h-8 flex items-center justify-center border border-surface-300 rounded-lg bg-white hover:bg-surface-50 transition-all text-sm font-medium shadow-sm hover:shadow-md;
}

.toolbar-icon-button.active {
  @apply bg-gradient-to-r from-primary-100 to-primary-50 border-primary-400 shadow-md;
}
</style>
