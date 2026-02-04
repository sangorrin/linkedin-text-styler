// Unicode font mappings for text transformation

// Base fonts (font families)
const baseFonts = {
  sansSerif: {
    name: 'Sans-Serif',
    normal: { A: 0x1D5A0, a: 0x1D5BA, digit: 0x1D7E2 },
    bold: { A: 0x1D5D4, a: 0x1D5EE, digit: 0x1D7EC },
    italic: { A: 0x1D608, a: 0x1D622 },
    boldItalic: { A: 0x1D63C, a: 0x1D656 }
  },
  serif: {
    name: 'Serif',
    normal: null, // Regular text
    bold: { A: 0x1D400, a: 0x1D41A, digit: 0x1D7CE },
    italic: { A: 0x1D434, a: 0x1D44E, specialChars: { h: 0x210E } },
    boldItalic: { A: 0x1D468, a: 0x1D482 }
  },
  script: {
    name: 'Script',
    normal: {
      A: 0x1D49C, a: 0x1D4B6,
      specialChars: {
        B: 0x212C, E: 0x2130, F: 0x2131, H: 0x210B, I: 0x2110, L: 0x2112, M: 0x2133, R: 0x211B,
        e: 0x212F, g: 0x210A, o: 0x2134
      }
    },
    bold: { A: 0x1D4D0, a: 0x1D4EA }
  },
  fraktur: {
    name: 'Fraktur',
    normal: { A: 0x1D504, a: 0x1D51E },
    bold: { A: 0x1D56C, a: 0x1D586 }
  },
  doubleStruck: {
    name: 'Double-Struck',
    normal: { A: 0x1D538, a: 0x1D552, digit: 0x1D7D8 }
  },
  monospace: {
    name: 'Monospace',
    normal: { A: 0x1D670, a: 0x1D68A, digit: 0x1D7F6 }
  },
  circled: {
    name: 'Circled',
    normal: {
      A: 0x24B6, a: 0x24D0,
      specialDigits: { 0: '⓪', 1: 0x2460, 2: 0x2461, 3: 0x2462, 4: 0x2463, 5: 0x2464, 6: 0x2465, 7: 0x2466, 8: 0x2467, 9: 0x2468 }
    }
  },
  circledNegative: {
    name: 'Circled Negative',
    normal: {
      A: 0x1F150, a: 0x1F150,
      specialDigits: { 0: '⓿', 1: 0x2776, 2: 0x2777, 3: 0x2778, 4: 0x2779, 5: 0x277A, 6: 0x277B, 7: 0x277C, 8: 0x277D, 9: 0x277E }
    }
  },
  squared: {
    name: 'Squared',
    normal: { A: 0x1F130, a: 0x1F130 }
  },
  squaredNegative: {
    name: 'Squared Negative',
    normal: { A: 0x1F170, a: 0x1F170 }
  },
  fullwidth: {
    name: 'Fullwidth',
    normal: { A: 0xFF21, a: 0xFF41, digit: 0xFF10 }
  }
};

// Text decorations
const decorations = {
  underline: (char) => char + '\u0332', // Combining low line
  strikethrough: (char) => char + '\u0336' // Combining long stroke overlay
};

/**
 * Transform text with font and styles
 * @param {string} text - The text to transform
 * @param {string} fontKey - The base font key
 * @param {Object} styles - Style modifiers { bold, italic, underline, strikethrough }
 * @returns {string} - The transformed text
 */
export function transformText(text, fontKey = 'sansSerif', styles = {}) {
  const font = baseFonts[fontKey];
  if (!font) return text;

  // Determine which variant to use based on bold/italic combination
  let variant = 'normal';
  if (styles.bold && styles.italic && font.boldItalic) {
    variant = 'boldItalic';
  } else if (styles.bold && font.bold) {
    variant = 'bold';
  } else if (styles.italic && font.italic) {
    variant = 'italic';
  }

  const variantData = font[variant];

  let result = Array.from(text).map(char => {
    // Skip combining characters (they'll be handled separately)
    const code = char.codePointAt(0);
    if (code === 0x0332 || code === 0x0336) {
      return '';
    }

    // If no variant or variant doesn't exist, return original char
    if (!variantData) return char;

    // Check for special characters first
    if (variantData.specialChars && variantData.specialChars[char]) {
      return String.fromCodePoint(variantData.specialChars[char]);
    }

    // Check for special digits
    if (variantData.specialDigits && char >= '0' && char <= '9') {
      const digitValue = variantData.specialDigits[char];
      return typeof digitValue === 'string' ? digitValue : String.fromCodePoint(digitValue);
    }

    // Uppercase letters A-Z
    if (code >= 65 && code <= 90 && variantData.A) {
      return String.fromCodePoint(code - 65 + variantData.A);
    }

    // Lowercase letters a-z
    if (code >= 97 && code <= 122 && variantData.a) {
      return String.fromCodePoint(code - 97 + variantData.a);
    }

    // Digits 0-9
    if (code >= 48 && code <= 57 && variantData.digit) {
      return String.fromCodePoint(code - 48 + variantData.digit);
    }

    return char;
  }).join('');

  // Apply decorations
  if (styles.underline) {
    result = Array.from(result).map(char => decorations.underline(char)).join('');
  }
  if (styles.strikethrough) {
    result = Array.from(result).map(char => decorations.strikethrough(char)).join('');
  }

  return result;
}

/**
 * Detect styles applied to text
 * @param {string} text - The text to analyze
 * @returns {Object} - Detected styles { bold, italic, underline, strikethrough }
 */
export function detectStyles(text) {
  if (!text || text.length === 0) {
    return { bold: false, italic: false, underline: false, strikethrough: false };
  }

  const chars = Array.from(text);
  let hasBold = false;
  let hasItalic = false;
  let hasUnderline = false;
  let hasStrikethrough = false;

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const code = char.codePointAt(0);

    // Check for combining characters
    if (char === '\u0332') hasUnderline = true;
    if (char === '\u0336') hasStrikethrough = true;

    // Check for bold ranges (using codePointAt for proper Unicode handling)
    if ((code >= 0x1D400 && code <= 0x1D433) || // Serif bold (A-Z, a-z)
        (code >= 0x1D5D4 && code <= 0x1D607) || // Sans-serif bold (A-Z, a-z)
        (code >= 0x1D4D0 && code <= 0x1D503) || // Script bold
        (code >= 0x1D56C && code <= 0x1D59F)) { // Fraktur bold
      hasBold = true;
    }

    // Check for italic ranges
    if ((code >= 0x1D434 && code <= 0x1D467) || // Serif italic
        (code >= 0x1D608 && code <= 0x1D63B)) { // Sans-serif italic
      hasItalic = true;
    }

    // Check for bold italic ranges
    if ((code >= 0x1D468 && code <= 0x1D49B) || // Serif bold italic
        (code >= 0x1D63C && code <= 0x1D66F)) { // Sans-serif bold italic
      hasBold = true;
      hasItalic = true;
    }
  }

  return {
    bold: hasBold,
    italic: hasItalic,
    underline: hasUnderline,
    strikethrough: hasStrikethrough
  };
}

/**
 * Get all available base fonts (for dropdown)
 * @returns {Object} - Object with font keys and names
 */
export function getAvailableFonts() {
  return Object.keys(baseFonts).reduce((acc, key) => {
    acc[key] = baseFonts[key].name;
    return acc;
  }, {});
}

export default baseFonts;
