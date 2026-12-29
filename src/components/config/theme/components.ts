import type { Components, Theme } from '@mui/material/styles';
import { colors, control, layout, radius, shadows } from './tokens';

const focusRing = { outline: `2px solid ${colors.semantic.info}`, outlineOffset: '2px' };

/** Aparência padrão dos componentes MUI. Ajustes comuns a mais de uma tela pertencem a este arquivo. */
export const components: Components<Theme> = {
  MuiCssBaseline: {
    styleOverrides: {
      body: {
        margin: 0,
        padding: 0,
        boxSizing: 'border-box',
        overflowX: 'hidden',
      },
      a: { textDecoration: 'none' },
      'a:focus-visible': focusRing,
      '.Toastify': {
        '--toastify-color-success': colors.semantic.success,
        '--toastify-color-error': colors.semantic.error,
        '--toastify-color-warning': colors.semantic.warning,
        '--toastify-color-info': colors.semantic.info,
        '--toastify-font-family': 'inherit',
      },
      '.Toastify .Toastify__toast-container--top-right': { top: layout.topbarHeight + 8 },
      '.Toastify .Toastify__toast': { borderRadius: radius.control },
      '@media (prefers-reduced-motion: reduce)': {
        '*, *::before, *::after': {
          animationDuration: '0.01ms !important',
          animationIterationCount: '1 !important',
          transitionDuration: '0.01ms !important',
          scrollBehavior: 'auto !important',
        },
      },
    },
  },
  MuiContainer: { styleOverrides: { root: { margin: 0, padding: 0 } } },
  MuiButtonBase: { styleOverrides: { root: { '&.Mui-focusVisible': focusRing } } },
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: { borderRadius: radius.control, minHeight: control.minHeight, textTransform: 'none', fontWeight: 500 },
      containedPrimary: { '&:hover': { backgroundColor: colors.brand.hover } },
      // O laranja da marca não tem contraste para texto sobre fundo claro.
      outlinedPrimary: { color: colors.brand.text, borderColor: colors.brand.text },
      textPrimary: { color: colors.brand.text },
    },
  },
  MuiPaper: { styleOverrides: { rounded: { borderRadius: radius.surface } } },
  MuiMenu: { styleOverrides: { paper: { borderRadius: radius.control, boxShadow: shadows.overlay } } },
  MuiDialog: { styleOverrides: { paper: { borderRadius: radius.surface, boxShadow: shadows.overlay } } },
  MuiDialogTitle: { styleOverrides: { root: { fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.3 } } },
  MuiDialogActions: { styleOverrides: { root: { padding: '16px 24px', gap: 8 } } },
  MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem', backgroundColor: colors.shell.base } } },
  MuiChip: { styleOverrides: { root: { borderRadius: 6, fontWeight: 500 } } },
  MuiOutlinedInput: {
    styleOverrides: {
      root: { borderRadius: radius.control, backgroundColor: colors.neutral.surface },
      notchedOutline: { borderColor: colors.neutral.controlBorder },
    },
  },
  // Campos "standard" são o padrão dos formulários: rótulo fixo acima e caixa visível.
  MuiInputLabel: {
    styleOverrides: {
      root: { '&.Mui-focused': { color: colors.neutral.text } },
      standard: {
        transform: 'none',
        fontSize: '0.875rem',
        fontWeight: 500,
        lineHeight: '20px',
        maxWidth: '100%',
        color: colors.neutral.text,
      },
    },
  },
  // Campos com rótulo acima precisam de respiro para não encostar no campo anterior.
  MuiFormControl: { styleOverrides: { root: { '&:has(> .MuiInputLabel-standard)': { paddingBottom: 8 } } } },
  MuiInput: {
    styleOverrides: {
      root: {
        minHeight: control.minHeight,
        padding: '0 10px',
        border: `1px solid ${colors.neutral.controlBorder}`,
        borderRadius: radius.control,
        backgroundColor: colors.neutral.surface,
        '&.MuiInputBase-multiline': { padding: '8px 10px' },
        '&::before, &::after': { display: 'none' },
        '&:hover:not(.Mui-disabled, .Mui-error)': { borderColor: colors.neutral.text },
        '&.Mui-focused': { borderColor: colors.brand.text, boxShadow: `0 0 0 1px ${colors.brand.text}` },
        '&.Mui-error': { borderColor: colors.semantic.error },
        '&.Mui-disabled': { backgroundColor: colors.neutral.background, borderColor: colors.neutral.border },
        'label + &': { marginTop: 24 },
      },
    },
  },
  MuiFormHelperText: { styleOverrides: { root: { marginLeft: 0 } } },
  MuiTableCell: {
    styleOverrides: {
      root: { borderColor: colors.neutral.border },
      head: { color: colors.neutral.textSecondary, backgroundColor: colors.neutral.subtle, fontWeight: 500 },
    },
  },
  MuiDataGrid: {
    styleOverrides: {
      root: { borderColor: colors.neutral.border, borderRadius: radius.control },
      columnHeaders: { color: colors.neutral.textSecondary, backgroundColor: colors.neutral.subtle },
    },
  },
};
