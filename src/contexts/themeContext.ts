import { createContext } from 'react';
import { useTheme, defaultThemeContext } from '@/hooks/useTheme';

export const ThemeContext = createContext(defaultThemeContext);