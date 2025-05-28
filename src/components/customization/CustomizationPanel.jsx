// src/styles/themes/classic.js
const classicTheme = {
  id: 'classic',
  name: 'Classique',
  description: 'Un design sobre et intemporel inspiré des publications académiques',
  preview: '/images/themes/classic.jpg',
  defaultColors: {
    primary: '#8b0000',
    secondary: '#4b6584',
    background: '#f9f7f2',
    text: '#333333',
    headerBg: '#f9f7f2'
  },
  defaultFonts: {
    heading: 'Merriweather, serif',
    body: 'Georgia, serif',
  },
  defaultSizes: {
    headingSize: 26,
    bodySize: 17
  },
  cssVariables: `
    .classic-section {
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 24px;
      margin-bottom: 32px;
    }
    .classic-heading {
      font-weight: 700;
    }
    .classic-quote {
      font-style: italic;
      border-left: 4px solid #8b0000;
      padding-left: 16px;
      margin-left: 0;
    }
    .classic-paper {
      margin-bottom: 16px;
    }
  `
};

export default classicTheme;