import { Platform } from 'react-native';

// Brand colours from specs/tech-stack.md
export const colors = {
  background: '#FBF5EC', // cream
  card: '#FFFFFF',
  accent: '#B84A14', // saffron: buttons, prices
  accentLight: '#FCEBDD',
  dark: '#1E3A5F', // lazurite blue: banners
  gold: '#E9B44C',
  text: '#2B1D14',
  muted: '#6E5A4B',
  border: '#EBDCC8',
  photo: '#F1E2CC',
  success: '#1C5530',
  successLight: '#E3F1E6',
  warning: '#7A4700',
  warningLight: '#FBEBD0',
  danger: '#9A2B1A',
  dangerLight: '#FBE4DE',
};

// Big text and big buttons for older guests (Aziza's parents)
export const sizes = {
  body: 16,
  small: 14,
  button: 18,
  buttonHeight: 56,
  title: 28,
  radius: 18,
};

// Serif font for titles, like the design
export const titleFont = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia, serif',
});

// 65000 -> "65 000 UZS"
export function formatUzs(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';
}
