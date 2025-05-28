// src/utils/tailwind-theme-utils.js
/**
 * Utilitaires pour la gestion des thèmes avec Tailwind CSS
 */

// Convertir les valeurs CSS en classes Tailwind

/**
 * Obtient la classe Tailwind la plus proche pour une couleur hexadécimale
 * @param {string} hexColor - Couleur au format hexadécimal (#RRGGBB)
 * @returns {string} Classe Tailwind correspondante
 */
export const getColorClass = (hexColor) => {
  // Tailwind a un ensemble de couleurs prédéfinies que nous allons comparer
  // Cette fonction est simplifiée, une vraie implémentation comparerait la distance entre les couleurs
  const tailwindColors = {
    // Blues
    '#3B82F6': 'blue-500',
    '#2563EB': 'blue-600',
    '#1D4ED8': 'blue-700',
    // Greens
    '#10B981': 'emerald-500',
    '#059669': 'emerald-600',
    '#047857': 'emerald-700',
    // Reds
    '#EF4444': 'red-500',
    '#DC2626': 'red-600',
    '#B91C1C': 'red-700',
    // Grays
    '#F9FAFB': 'gray-50',
    '#F3F4F6': 'gray-100',
    '#E5E7EB': 'gray-200',
    '#374151': 'gray-700',
    '#1F2937': 'gray-800',
    '#111827': 'gray-900',
    // Default
    '#FFFFFF': 'white',
    '#000000': 'black',
  };

  // Vérifier si la couleur existe exactement dans notre mapping
  if (tailwindColors[hexColor.toUpperCase()]) {
    return tailwindColors[hexColor.toUpperCase()];
  }

  // Sinon, retourner la valeur par défaut
  return null;
};

/**
 * Génère un ensemble de classes Tailwind à partir des paramètres du site
 * @param {object} settings - Paramètres du site
 * @returns {object} Objets avec classes Tailwind pour différentes parties
 */
export const generateTailwindClasses = (settings) => {
  const { colors, typography, layout } = settings;

  // Convertir les couleurs en classes Tailwind
  const colorClasses = {
    primary: getColorClass(colors.primary) || colors.primary,
    secondary: getColorClass(colors.secondary) || colors.secondary,
    background: getColorClass(colors.background) || colors.background,
    text: getColorClass(colors.text) || colors.text,
    accent: getColorClass(colors.accent) || colors.accent,
  };

  // Générer les classes pour les polices et tailles
  const typographyClasses = {
    headingFont: typography.headingFont,
    bodyFont: typography.bodyFont,
    headingWeight: typography.headingWeight,
    headingSize: `text-${Math.floor(parseInt(typography.fontSizes?.headingSize || 28) / 4)}xl`,
    bodySize: `text-${Math.floor(parseInt(typography.fontSizes?.bodySize || 16) / 4)}xl`,
  };

  // Générer les classes pour la mise en page
  const layoutClasses = {
    containerWidth: layout.containerWidth,
    headerStyle: layout.headerStyle,
    footerStyle: layout.footerStyle,
    navigationPosition: layout.navigationPosition,
  };

  return {
    colors: colorClasses,
    typography: typographyClasses,
    layout: layoutClasses,
  };
};

/**
 * Compile les styles CSS en ligne basés sur les paramètres du site
 * @param {object} settings - Paramètres du site
 * @returns {object} Styles CSS en ligne pour différentes parties
 */
export const generateInlineStyles = (settings) => {
  const { colors } = settings;

  return {
    primary: { color: colors.primary },
    secondary: { color: colors.secondary },
    background: { backgroundColor: colors.background },
    text: { color: colors.text },
    accent: { color: colors.accent },
    primaryBg: { backgroundColor: colors.primary },
    secondaryBg: { backgroundColor: colors.secondary },
    accentBg: { backgroundColor: colors.accent },
    primaryBorder: { borderColor: colors.primary },
    secondaryBorder: { borderColor: colors.secondary },
  };
};

/**
 * Génère un objet de configuration CSS pour le site
 * @param {object} settings - Paramètres du site
 * @returns {string} Code CSS pour le site
 */
export const generateSiteCSS = (settings) => {
  const { colors, typography, layout } = settings;

  return `
    :root {
      --primary-color: ${colors.primary};
      --secondary-color: ${colors.secondary};
      --background-color: ${colors.background};
      --text-color: ${colors.text};
      --accent-color: ${colors.accent};
      --heading-font: ${typography.headingFont.replace('font-', '')};
      --body-font: ${typography.bodyFont.replace('font-', '')};
      --heading-weight: ${typography.headingWeight.replace('font-', '')};
      --heading-size: ${typography.fontSizes?.headingSize || 28}px;
      --body-size: ${typography.fontSizes?.bodySize || 16}px;
      --container-width: ${layout.containerWidth.replace('max-w-', '')};
    }
    
    /* Base styles */
    body {
      font-family: var(--body-font, sans-serif);
      font-size: var(--body-size, 16px);
      background-color: var(--background-color);
      color: var(--text-color);
      line-height: 1.5;
    }
    
    h1, h2, h3, h4, h5, h6 {
      font-family: var(--heading-font, serif);
      font-weight: var(--heading-weight, bold);
      color: var(--primary-color);
      line-height: 1.2;
    }
    
    h1 { font-size: calc(var(--heading-size) * 1.5); }
    h2 { font-size: calc(var(--heading-size) * 1.25); }
    h3 { font-size: var(--heading-size); }
    
    a {
      color: var(--primary-color);
      text-decoration: none;
      transition: color 0.2s ease-in-out;
    }
    
    a:hover {
      color: var(--secondary-color);
      text-decoration: underline;
    }
    
    /* Layout */
    .container {
      width: 100%;
      max-width: 80rem;
      margin-left: auto;
      margin-right: auto;
      padding-left: 1rem;
      padding-right: 1rem;
    }
    
    /* Header styles */
    header.sticky {
      position: sticky;
      top: 0;
      z-index: 100;
    }
    
    /* Section styles */
    section {
      padding: 2rem 0;
    }
    
    /* Custom theme adjustments */
    ${settings.customCss || ''}
  `;
};

export default {
  getColorClass,
  generateTailwindClasses,
  generateInlineStyles,
  generateSiteCSS
};