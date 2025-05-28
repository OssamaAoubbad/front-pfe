// src/styles/themes/minimal.js
const minimalTheme = {
  id: 'minimal',
  name: 'Minimaliste',
  description: 'Un design épuré et moderne avec beaucoup d\'espace blanc',
  preview: '/images/themes/minimal.jpg',
  defaultColors: {
    primary: '#212121',
    secondary: '#757575',
    background: '#fafafa',
    text: '#212121',
    headerBg: '#ffffff'
  },
  defaultFonts: {
    heading: 'Montserrat, sans-serif',
    body: 'Roboto, sans-serif',
  },
  defaultSizes: {
    headingSize: 24,
    bodySize: 16
  },
  cssVariables: `
    .minimal-container {
      max-width: 900px;
      margin: 0 auto;
    }
    .minimal-header {
      letter-spacing: 1px;
      font-weight: 300;
    }
    .minimal-card {
      box-shadow: none;
      border: 1px solid #eee;
      border-radius: 4px;
    }
    .minimal-nav {
      text-transform: none;
      letter-spacing: 0.5px;
    }
  `
};

export default minimalTheme;