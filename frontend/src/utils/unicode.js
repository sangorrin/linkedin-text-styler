// Unicode font mappings for text transformation

const unicodeFonts = {
  bold: {
    name: 'Bold',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D400); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D41A); // a-z
      if (offset >= 48 && offset <= 57) return String.fromCodePoint(offset - 48 + 0x1D7CE); // 0-9
      return char;
    }
  },
  italic: {
    name: 'Italic',
    map: (char) => {
      if (char === 'h') return String.fromCodePoint(0x210E);
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D434); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D44E); // a-z
      return char;
    }
  },
  boldItalic: {
    name: 'Bold Italic',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D468); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D482); // a-z
      return char;
    }
  },
  script: {
    name: 'Script',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D49C); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D4B6); // a-z
      return char;
    }
  },
  boldScript: {
    name: 'Bold Script',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D4D0); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D4EA); // a-z
      return char;
    }
  },
  fraktur: {
    name: 'Fraktur',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D504); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D51E); // a-z
      return char;
    }
  },
  boldFraktur: {
    name: 'Bold Fraktur',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D56C); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D586); // a-z
      return char;
    }
  },
  doubleStruck: {
    name: 'Double-Struck',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D538); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D552); // a-z
      if (offset >= 48 && offset <= 57) return String.fromCodePoint(offset - 48 + 0x1D7D8); // 0-9
      return char;
    }
  },
  sansSerif: {
    name: 'Sans-Serif',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D5A0); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D5BA); // a-z
      if (offset >= 48 && offset <= 57) return String.fromCodePoint(offset - 48 + 0x1D7E2); // 0-9
      return char;
    }
  },
  sansSerifBold: {
    name: 'Sans-Serif Bold',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D5D4); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D5EE); // a-z
      if (offset >= 48 && offset <= 57) return String.fromCodePoint(offset - 48 + 0x1D7EC); // 0-9
      return char;
    }
  },
  sansSerifItalic: {
    name: 'Sans-Serif Italic',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D608); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D622); // a-z
      return char;
    }
  },
  sansSerifBoldItalic: {
    name: 'Sans-Serif Bold Italic',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D63C); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D656); // a-z
      return char;
    }
  },
  monospace: {
    name: 'Monospace',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1D670); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1D68A); // a-z
      if (offset >= 48 && offset <= 57) return String.fromCodePoint(offset - 48 + 0x1D7F6); // 0-9
      return char;
    }
  },
  circled: {
    name: 'Circled',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x24B6); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x24D0); // a-z
      if (offset >= 48 && offset <= 57) {
        if (offset === 48) return '⓪';
        return String.fromCodePoint(offset - 49 + 0x2460); // 1-9
      }
      return char;
    }
  },
  circledNegative: {
    name: 'Circled Negative',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1F150); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1F150); // a-z -> A-Z
      if (offset >= 48 && offset <= 57) {
        if (offset === 48) return '⓿';
        return String.fromCodePoint(offset - 49 + 0x2776); // 1-9
      }
      return char;
    }
  },
  squared: {
    name: 'Squared',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1F130); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1F130); // a-z -> A-Z
      return char;
    }
  },
  squaredNegative: {
    name: 'Squared Negative',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0x1F170); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0x1F170); // a-z -> A-Z
      return char;
    }
  },
  fullwidth: {
    name: 'Fullwidth',
    map: (char) => {
      const offset = char.charCodeAt(0);
      if (offset >= 65 && offset <= 90) return String.fromCodePoint(offset - 65 + 0xFF21); // A-Z
      if (offset >= 97 && offset <= 122) return String.fromCodePoint(offset - 97 + 0xFF41); // a-z
      if (offset >= 48 && offset <= 57) return String.fromCodePoint(offset - 48 + 0xFF10); // 0-9
      return char;
    }
  }
};

/**
 * Transform text using a specific Unicode font
 * @param {string} text - The text to transform
 * @param {string} fontKey - The font key from unicodeFonts
 * @returns {string} - The transformed text
 */
export function transformText(text, fontKey) {
  const font = unicodeFonts[fontKey];
  if (!font) return text;

  return Array.from(text).map(char => font.map(char)).join('');
}

/**
 * Get all available fonts
 * @returns {Object} - Object with font keys and names
 */
export function getAvailableFonts() {
  return Object.keys(unicodeFonts).reduce((acc, key) => {
    acc[key] = unicodeFonts[key].name;
    return acc;
  }, {});
}

export default unicodeFonts;
