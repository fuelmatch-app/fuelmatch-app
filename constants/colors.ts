// constants/colors.ts
// FuelMatch Design System — Paleta completa

export const colors = {
  // Brand principal
  brand: {
    50:  '#E1F5EE',
    100: '#9FE1CB',
    200: '#5DCAA5',
    500: '#1D9E75',  // brand principal
    700: '#085041',
    900: '#04342C',
  },

  // Accent — amarelo/laranja para destaques e CTAs secundários
  accent: {
    100: '#FAEEDA',
    400: '#EF9F27',
    700: '#BA7517',
  },

  // Neutros
  neutral: {
    0:   '#FFFFFF',
    50:  '#F9F9F7',
    100: '#F1EFE8',
    200: '#E5E3DC',
    300: '#C8C6BE',
    500: '#888780',
    700: '#444441',
    900: '#1C1C1A',
  },

  // Semânticas
  success: '#1D9E75',
  warning: '#BA7517',
  error:   '#E24B4A',
  info:    '#185FA5',

  // Macros (cores consistentes para P/C/G)
  macro: {
    protein: '#185FA5',   // azul
    carbs:   '#EF9F27',   // âmbar
    fat:     '#E24B4A',   // coral
    calories:'#1D9E75',   // brand
  },

  // Transparências
  overlay: 'rgba(4, 52, 44, 0.6)',
} as const;

export type Colors = typeof colors;
