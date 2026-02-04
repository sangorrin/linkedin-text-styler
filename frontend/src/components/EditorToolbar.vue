<template>
  <div class="editor-toolbar bg-white border-2 border-gray-300 rounded-lg p-3 mb-4 shadow-sm">
    <div class="flex flex-wrap gap-2 items-center">

      <!-- Font Family Dropdown -->
      <Menu as="div" class="relative">
        <MenuButton class="toolbar-button px-3 py-2 text-sm font-medium flex items-center gap-1">
          <span>{{ selectedFont }}</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </MenuButton>
        <MenuItems class="absolute left-0 mt-1 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-96 overflow-y-auto">
          <MenuItem v-for="(name, key) in fonts" :key="key" v-slot="{ active }">
            <button
              @click="applyFont(key)"
              :class="[
                'w-full text-left px-4 py-2 text-sm',
                active ? 'bg-blue-50' : ''
              ]"
            >
              {{ name }}
            </button>
          </MenuItem>
        </MenuItems>
      </Menu>

      <!-- Font Size Dropdown -->
      <Menu as="div" class="relative">
        <MenuButton class="toolbar-button px-3 py-2 text-sm font-medium flex items-center gap-1">
          <span>{{ fontSize }}px</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </MenuButton>
        <MenuItems class="absolute left-0 mt-1 w-24 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
          <MenuItem v-for="size in fontSizes" :key="size" v-slot="{ active }">
            <button
              @click="fontSize = size"
              :class="[
                'w-full text-left px-4 py-2 text-sm',
                active ? 'bg-blue-50' : '',
                fontSize === size ? 'bg-blue-100 font-semibold' : ''
              ]"
            >
              {{ size }}
            </button>
          </MenuItem>
        </MenuItems>
      </Menu>

      <div class="w-px h-6 bg-gray-300"></div>

      <!-- Bold, Italic, Underline -->
      <button
        @click="toggleFormat('bold')"
        :class="['toolbar-icon-button', isFormatActive('bold') ? 'active' : '']"
        title="Bold"
      >
        <strong>B</strong>
      </button>
      <button
        @click="toggleFormat('italic')"
        :class="['toolbar-icon-button', isFormatActive('italic') ? 'active' : '']"
        title="Italic"
      >
        <em>I</em>
      </button>
      <button
        @click="toggleFormat('underline')"
        :class="['toolbar-icon-button', isFormatActive('underline') ? 'active' : '']"
        title="Underline"
      >
        <u>U</u>
      </button>

      <div class="w-px h-6 bg-gray-300"></div>

      <!-- Text Alignment -->
      <button
        @click="setAlignment('left')"
        :class="['toolbar-icon-button', alignment === 'left' ? 'active' : '']"
        title="Align Left"
      >
        ☰
      </button>
      <button
        @click="setAlignment('center')"
        :class="['toolbar-icon-button', alignment === 'center' ? 'active' : '']"
        title="Align Center"
      >
        ☷
      </button>
      <button
        @click="setAlignment('right')"
        :class="['toolbar-icon-button', alignment === 'right' ? 'active' : '']"
        title="Align Right"
      >
        ☰
      </button>

      <div class="w-px h-6 bg-gray-300"></div>

      <!-- Emoji/Icon Picker -->
      <Menu as="div" class="relative">
        <MenuButton class="toolbar-icon-button" title="Insert Emoji">
          😀
        </MenuButton>
        <MenuItems class="absolute left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10 p-3 max-h-80 overflow-y-auto w-80">
          <MenuItem v-for="emoji in commonEmojis" :key="emoji" v-slot="{ close }">
            <button
              @click="insertEmoji(emoji); close()"
              class="text-2xl hover:bg-gray-100 rounded p-1 transition-colors inline-block"
              type="button"
            >
              {{ emoji }}
            </button>
          </MenuItem>
        </MenuItems>
      </Menu>

      <div class="w-px h-6 bg-gray-300"></div>

      <!-- Text Color -->
      <div class="relative">
        <input
          type="color"
          v-model="textColor"
          class="w-8 h-8 cursor-pointer"
          title="Text Color"
        />
      </div>

      <!-- Background Color -->
      <div class="relative">
        <input
          type="color"
          v-model="backgroundColor"
          class="w-8 h-8 cursor-pointer"
          title="Background Color"
        />
      </div>

      <div class="w-px h-6 bg-gray-300"></div>

      <!-- Lists -->
      <button
        @click="insertList('numbered')"
        class="toolbar-icon-button"
        title="Numbered List"
      >
        1.
      </button>
      <button
        @click="insertList('bulleted')"
        class="toolbar-icon-button"
        title="Bulleted List"
      >
        •
      </button>
      <button
        @click="insertList('checkbox')"
        class="toolbar-icon-button"
        title="Checkbox List"
      >
        ☑
      </button>

      <div class="w-px h-6 bg-gray-300"></div>

      <!-- Clear Formatting -->
      <button
        @click="clearFormatting"
        class="toolbar-button px-3 py-2 text-sm text-red-600 hover:bg-red-50"
        title="Clear Formatting"
      >
        Clear
      </button>
    </div>
  </div>
</template>

<script>
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue';
import { getAvailableFonts } from '../utils/unicode.js';

export default {
  name: 'EditorToolbar',
  components: {
    Menu,
    MenuButton,
    MenuItems,
    MenuItem
  },
  data() {
    return {
      fonts: getAvailableFonts(),
      selectedFont: 'Normal',
      fontSizes: [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48],
      fontSize: 16,
      formats: {
        bold: false,
        italic: false,
        underline: false
      },
      alignment: 'left',
      textColor: '#000000',
      backgroundColor: '#ffffff',
      commonEmojis: [
        '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂',
        '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩',
        '😘', '😗', '😚', '😙', '😋', '😛', '😜', '🤪',
        '😎', '🤓', '🧐', '🤨', '😐', '😑', '😶', '🤔',
        '🤗', '🤭', '🤫', '🤥', '😌', '😔', '😪', '🤤',
        '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🤧', '🥵',
        '🚀', '⭐', '✨', '💡', '🔥', '⚡', '💎', '🎯',
        '🎨', '🎭', '🎪', '🎬', '🎤', '🎧', '🎼', '🎹',
        '🏆', '🥇', '🥈', '🥉', '🏅', '🎖️', '👑', '💰',
        '💻', '⌨️', '🖥️', '🖱️', '🖨️', '💾', '💿', '📱',
        '📞', '📟', '📠', '📡', '🔋', '🔌', '💡', '🔦',
        '✅', '❌', '❓', '❗', '⭕', '✔️', '☑️', '🔘',
        '👉', '👈', '👆', '👇', '☝️', '✋', '🤚', '🖐️',
        '💪', '🦾', '🦿', '🦵', '🦶', '👣', '👁️', '👀',
        '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍',
        '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘'
      ]
    };
  },
  methods: {
    applyFont(fontKey) {
      this.selectedFont = this.fonts[fontKey];
      this.$emit('apply-font', fontKey);
    },

    toggleFormat(format) {
      this.formats[format] = !this.formats[format];
      this.$emit('toggle-format', format);
    },

    isFormatActive(format) {
      return this.formats[format];
    },

    setAlignment(align) {
      this.alignment = align;
      this.$emit('set-alignment', align);
    },

    insertList(type) {
      this.$emit('insert-list', type);
    },

    insertEmoji(emoji) {
      this.$emit('insert-icon', emoji);
    },

    clearFormatting() {
      this.formats = { bold: false, italic: false, underline: false };
      this.alignment = 'left';
      this.textColor = '#000000';
      this.backgroundColor = '#ffffff';
      this.$emit('clear-formatting');
    }
  }
};
</script>

<style scoped>
.toolbar-button {
  @apply border border-gray-300 rounded bg-white hover:bg-gray-50 transition-colors;
}

.toolbar-icon-button {
  @apply w-8 h-8 flex items-center justify-center border border-gray-300 rounded bg-white hover:bg-gray-50 transition-colors text-sm font-medium;
}

.toolbar-icon-button.active {
  @apply bg-blue-100 border-blue-400;
}
</style>
