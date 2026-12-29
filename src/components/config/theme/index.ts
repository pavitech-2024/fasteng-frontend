import { createTheme } from '@mui/material/styles';
import type {} from '@mui/x-data-grid/themeAugmentation';
import { components } from './components';
import { colors, radius } from './tokens';

export const theme = createTheme({
  breakpoints: {
    values: {
      mobile: 0,
      tablet: 360,
      notebook: 768,
      desktop: 1025,
      ultrawide: 1920,
      containerMargin: 2016,
    },
  },

  palette: {
    primary: {
      light: colors.brand.light,
      main: colors.brand.main,
      dark: colors.brand.text,
      contrastText: colors.neutral.text,
    },
    secondary: { main: colors.semantic.info },
    error: { main: colors.semantic.error },
    success: { main: colors.semantic.success },
    warning: { main: colors.semantic.warning },
    info: { main: colors.semantic.info },
    text: { primary: colors.neutral.text, secondary: colors.neutral.textSecondary },
    background: { default: colors.neutral.background, paper: colors.neutral.surface },
    divider: colors.neutral.border,
    primaryTons: {
      white: colors.neutral.surface,
      background: colors.neutral.background,
      border: colors.neutral.border,
      lightGray: colors.shell.raised,
      mainGray: colors.shell.base,
      darkGray: colors.shell.darker,
    },
    secondaryTons: {
      blue: colors.semantic.info,
      blueClick: '#085081',
      blueDisabled: '#7CD0FF',
      red: '#F23434',
      green: colors.semantic.success,
      greenPM: '#07B811',
      yellowWarning: '#f0cb67',
    },
  },

  shape: { borderRadius: radius.control },

  typography: {
    fontFamily: "'Roboto', sans-serif",
    h1: { fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.3 },
    h2: { fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.35 },
    body2: { lineHeight: 1.5 },
  },

  components,
});
