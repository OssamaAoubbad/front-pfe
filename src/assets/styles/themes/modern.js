// src/styles/themes/modern.js
const modernTheme = {
  id: 'modern',
  name: 'Moderne',
  description: 'Un design contemporain avec des éléments arrondis et des ombres subtiles',
  preview: '/images/themes/modern.jpg',
  defaultColors: {
    primary: '#3f51b5',
    secondary: '#f50057',
    background: '#f5f5f5',
    text: '#424242',
    headerBg: '#ffffff'
  },
  defaultFonts: {
    heading: 'Poppins, sans-serif',
    body: 'Open Sans, sans-serif',
  },
  defaultSizes: {
    headingSize: 28,
    bodySize: 15
  },
  cssVariables: `
    .modern-card {
      border-radius: 12px;
      box-shadow: 0 6px 20px rgba(0,0,0,0.08);
      overflow: hidden;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .modern-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 30px rgba(0,0,0,0.12);
    }
    .modern-button {
      border-radius: 30px;
      padding: 8px 24px;
      text-transform: none;
      font-weight: 500;
    }
  `
};

export default modernTheme;