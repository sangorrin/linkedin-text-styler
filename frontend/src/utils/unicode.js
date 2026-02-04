// Unicode font mappings for text transformation
// Clean rewrite with robust styling support

// Combining characters for decorations
const COMBINING_UNDERLINE = '\u0332';
const COMBINING_STRIKETHROUGH = '\u0336';

// Unicode ranges for each font variant
// Format: { upper: startCodePoint, lower: startCodePoint, digit: startCodePoint (optional) }
const fontMappings = {
  // Sans-Serif variants
  sansSerif: {
    name: 'Sans-Serif',
    normal: { upper: 0x1D5A0, lower: 0x1D5BA, digit: 0x1D7E2 },
    bold: { upper: 0x1D5D4, lower: 0x1D5EE, digit: 0x1D7EC },
    italic: { upper: 0x1D608, lower: 0x1D622 },
    boldItalic: { upper: 0x1D63C, lower: 0x1D656 }
  },
  // Serif variants
  serif: {
    name: 'Serif',
    normal: null, // Plain ASCII
    bold: { upper: 0x1D400, lower: 0x1D41A, digit: 0x1D7CE },
    italic: { upper: 0x1D434, lower: 0x1D44E },
    boldItalic: { upper: 0x1D468, lower: 0x1D482 }
  },
  // Script variants
  script: {
    name: 'Script',
    normal: { upper: 0x1D49C, lower: 0x1D4B6 },
    bold: { upper: 0x1D4D0, lower: 0x1D4EA }
  },
  // Fraktur variants
  fraktur: {
    name: 'Fraktur',
    normal: { upper: 0x1D504, lower: 0x1D51E },
    bold: { upper: 0x1D56C, lower: 0x1D586 }
  },
  // Double-struck (only normal)
  doubleStruck: {
    name: 'Double-Struck',
    normal: { upper: 0x1D538, lower: 0x1D552, digit: 0x1D7D8 }
  },
  // Monospace (only normal)
  monospace: {
    name: 'Monospace',
    normal: { upper: 0x1D670, lower: 0x1D68A, digit: 0x1D7F6 }
  },
  // Circled
  circled: {
    name: 'Circled',
    normal: { upper: 0x24B6, lower: 0x24D0, digitMap: ['⓪','①','②','③','④','⑤','⑥','⑦','⑧','⑨'] }
  },
  // Circled Negative
  circledNegative: {
    name: 'Circled Negative',
    normal: { upper: 0x1F150, lower: 0x1F150, digitMap: ['⓿','❶','❷','❸','❹','❺','❻','❼','❽','❾'] }
  },
  // Squared
  squared: {
    name: 'Squared',
    normal: { upper: 0x1F130, lower: 0x1F130 }
  },
  // Squared Negative
  squaredNegative: {
    name: 'Squared Negative',
    normal: { upper: 0x1F170, lower: 0x1F170 }
  },
  // Fullwidth
  fullwidth: {
    name: 'Fullwidth',
    normal: { upper: 0xFF21, lower: 0xFF41, digit: 0xFF10 }
  }
};

// Complete character maps for fonts with gaps
// Script uppercase has many gaps, so we use a complete map
const SCRIPT_UPPER_MAP = {
  'A': 0x1D49C, 'B': 0x212C, 'C': 0x1D49E, 'D': 0x1D49F,
  'E': 0x2130, 'F': 0x2131, 'G': 0x1D4A2, 'H': 0x210B,
  'I': 0x2110, 'J': 0x1D4A5, 'K': 0x1D4A6, 'L': 0x2112,
  'M': 0x2133, 'N': 0x1D4A9, 'O': 0x1D4AA, 'P': 0x1D4AB,
  'Q': 0x1D4AC, 'R': 0x211B, 'S': 0x1D4AE, 'T': 0x1D4AF,
  'U': 0x1D4B0, 'V': 0x1D4B1, 'W': 0x1D4B2, 'X': 0x1D4B3,
  'Y': 0x1D4B4, 'Z': 0x1D4B5
};

// Script lowercase also has gaps
const SCRIPT_LOWER_MAP = {
  'a': 0x1D4B6, 'b': 0x1D4B7, 'c': 0x1D4B8, 'd': 0x1D4B9,
  'e': 0x212F, 'f': 0x1D4BB, 'g': 0x210A, 'h': 0x1D4BD,
  'i': 0x1D4BE, 'j': 0x1D4BF, 'k': 0x1D4C0, 'l': 0x1D4C1,
  'm': 0x1D4C2, 'n': 0x1D4C3, 'o': 0x2134, 'p': 0x1D4C5,
  'q': 0x1D4C6, 'r': 0x1D4C7, 's': 0x1D4C8, 't': 0x1D4C9,
  'u': 0x1D4CA, 'v': 0x1D4CB, 'w': 0x1D4CC, 'x': 0x1D4CD,
  'y': 0x1D4CE, 'z': 0x1D4CF
};

// Special character exceptions for Fraktur font (gaps in Unicode)
const FRAKTUR_EXCEPTIONS = {
  // Uppercase exceptions
  'C': 0x212D, // ℭ
  'H': 0x210C, // ℌ
  'I': 0x2111, // ℑ
  'R': 0x211C, // ℜ
  'Z': 0x2128  // ℨ
};

// Build reverse lookup tables for detecting what font/style a character belongs to
const charToInfo = new Map();

function buildReverseLookup() {
  for (const [fontKey, font] of Object.entries(fontMappings)) {
    for (const [variant, mapping] of Object.entries(font)) {
      if (variant === 'name' || !mapping) continue;

      // Map uppercase letters
      if (mapping.upper) {
        for (let i = 0; i < 26; i++) {
          const code = mapping.upper + i;
          charToInfo.set(code, { font: fontKey, variant, baseChar: String.fromCharCode(65 + i) });
        }
      }

      // Map lowercase letters
      if (mapping.lower) {
        for (let i = 0; i < 26; i++) {
          const code = mapping.lower + i;
          charToInfo.set(code, { font: fontKey, variant, baseChar: String.fromCharCode(97 + i) });
        }
      }

      // Map digits
      if (mapping.digit) {
        for (let i = 0; i < 10; i++) {
          const code = mapping.digit + i;
          charToInfo.set(code, { font: fontKey, variant, baseChar: String.fromCharCode(48 + i) });
        }
      }

      // Map special digit arrays
      if (mapping.digitMap) {
        for (let i = 0; i < mapping.digitMap.length; i++) {
          const code = mapping.digitMap[i].codePointAt(0);
          charToInfo.set(code, { font: fontKey, variant, baseChar: String.fromCharCode(48 + i) });
        }
      }
    }
  }

  // Add Script complete character maps
  for (const [char, code] of Object.entries(SCRIPT_UPPER_MAP)) {
    charToInfo.set(code, { font: 'script', variant: 'normal', baseChar: char });
  }
  for (const [char, code] of Object.entries(SCRIPT_LOWER_MAP)) {
    charToInfo.set(code, { font: 'script', variant: 'normal', baseChar: char });
  }

  // Add Fraktur exceptions
  for (const [char, code] of Object.entries(FRAKTUR_EXCEPTIONS)) {
    charToInfo.set(code, { font: 'fraktur', variant: 'normal', baseChar: char });
  }
}

buildReverseLookup();

/**
 * Strip all decorations (underline, strikethrough) from text
 */
function stripDecorations(text) {
  return Array.from(text).filter(char => {
    const code = char.codePointAt(0);
    return code !== 0x0332 && code !== 0x0336;
  }).join('');
}

/**
 * Convert styled Unicode text back to plain ASCII
 */
export function toPlainText(text) {
  const stripped = stripDecorations(text);
  const result = [];

  for (const char of stripped) {
    const code = char.codePointAt(0);
    const info = charToInfo.get(code);

    if (info) {
      result.push(info.baseChar);
    } else {
      // Not a styled character, keep as-is
      result.push(char);
    }
  }

  return result.join('');
}

/**
 * Detect what styles are applied to text
 */
export function detectStyles(text) {
  if (!text || text.length === 0) {
    return { bold: false, italic: false, underline: false, strikethrough: false, font: null };
  }

  let hasUnderline = false;
  let hasStrikethrough = false;
  let detectedVariants = new Set();
  let detectedFont = null;

  for (const char of text) {
    const code = char.codePointAt(0);

    // Check combining characters
    if (code === 0x0332) {
      hasUnderline = true;
      continue;
    }
    if (code === 0x0336) {
      hasStrikethrough = true;
      continue;
    }

    // Check if it's a styled character
    const info = charToInfo.get(code);
    if (info) {
      detectedVariants.add(info.variant);
      if (!detectedFont) detectedFont = info.font;
    }
  }

  // Determine bold/italic from variants
  const hasBold = detectedVariants.has('bold') || detectedVariants.has('boldItalic');
  const hasItalic = detectedVariants.has('italic') || detectedVariants.has('boldItalic');

  return {
    bold: hasBold,
    italic: hasItalic,
    underline: hasUnderline,
    strikethrough: hasStrikethrough,
    font: detectedFont
  };
}

/**
 * Apply a single character transformation for a given font variant
 */
function transformChar(char, mapping, fontKey, variant) {
  if (!mapping) return char;

  const code = char.codePointAt(0);

  // Handle Script font with complete character maps (due to Unicode gaps)
  if (fontKey === 'script' && variant === 'normal') {
    if (SCRIPT_UPPER_MAP[char]) {
      return String.fromCodePoint(SCRIPT_UPPER_MAP[char]);
    }
    if (SCRIPT_LOWER_MAP[char]) {
      return String.fromCodePoint(SCRIPT_LOWER_MAP[char]);
    }
  }

  // Handle Fraktur font exceptions
  if (fontKey === 'fraktur' && variant === 'normal' && FRAKTUR_EXCEPTIONS[char]) {
    return String.fromCodePoint(FRAKTUR_EXCEPTIONS[char]);
  }

  // Uppercase A-Z
  if (code >= 65 && code <= 90 && mapping.upper) {
    return String.fromCodePoint(mapping.upper + (code - 65));
  }

  // Lowercase a-z
  if (code >= 97 && code <= 122 && mapping.lower) {
    return String.fromCodePoint(mapping.lower + (code - 97));
  }

  // Digits 0-9
  if (code >= 48 && code <= 57) {
    if (mapping.digitMap) {
      return mapping.digitMap[code - 48];
    }
    if (mapping.digit) {
      return String.fromCodePoint(mapping.digit + (code - 48));
    }
  }

  return char;
}

/**
 * Transform text with the specified font and styles
 * @param {string} text - Text to transform (should be plain ASCII for best results)
 * @param {string} fontKey - Font family key
 * @param {Object} styles - { bold, italic, underline, strikethrough }
 */
export function transformText(text, fontKey = 'sansSerif', styles = {}) {
  // First, convert to plain text to remove any existing styling
  const plainText = toPlainText(text);

  const font = fontMappings[fontKey];
  if (!font) return plainText;

  // Determine which variant to use
  let variant = 'normal';
  if (styles.bold && styles.italic && font.boldItalic) {
    variant = 'boldItalic';
  } else if (styles.bold && font.bold) {
    variant = 'bold';
  } else if (styles.italic && font.italic) {
    variant = 'italic';
  }

  const mapping = font[variant];

  // Transform each character
  let result = '';
  for (const char of plainText) {
    let transformed = mapping ? transformChar(char, mapping, fontKey, variant) : char;

    // Apply decorations character by character
    // Only apply to non-whitespace characters
    if (char.trim()) {
      if (styles.underline) {
        transformed += COMBINING_UNDERLINE;
      }
      if (styles.strikethrough) {
        transformed += COMBINING_STRIKETHROUGH;
      }
    }

    result += transformed;
  }

  return result;
}

/**
 * Toggle a specific style on text
 * If the text already has this style, remove ONLY that style (keep others)
 * If not, add this style to existing styles
 * @param {string} text - The selected text
 * @param {string} style - 'bold', 'italic', 'underline', or 'strikethrough'
 * @param {string} fontKey - Current font to use
 */
export function toggleStyle(text, style, fontKey = 'sansSerif') {
  // Detect current styles
  const currentStyles = detectStyles(text);

  // Convert to plain text first
  const plainText = toPlainText(text);

  // Toggle the specific style while keeping others
  const newStyles = {
    bold: currentStyles.bold,
    italic: currentStyles.italic,
    underline: currentStyles.underline,
    strikethrough: currentStyles.strikethrough
  };

  // Toggle the requested style
  newStyles[style] = !currentStyles[style];

  // Use detected font if available, otherwise use provided fontKey
  const effectiveFont = currentStyles.font || fontKey;

  return transformText(plainText, effectiveFont, newStyles);
}

/**
 * Apply a font to text, stripping all existing styles
 * @param {string} text - The selected text
 * @param {string} fontKey - The new font to apply
 */
export function applyFont(text, fontKey) {
  // Start fresh: convert to plain text first, then apply only the font
  const plainText = toPlainText(text);
  return transformText(plainText, fontKey, {});
}

/**
 * Get all available fonts for the dropdown
 */
export function getAvailableFonts() {
  const fonts = {};
  for (const [key, font] of Object.entries(fontMappings)) {
    fonts[key] = font.name;
  }
  return fonts;
}

export default fontMappings;
