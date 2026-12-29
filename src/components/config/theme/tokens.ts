/**
 * Fonte única dos valores visuais da aplicação.
 * Componentes devem consumir estes valores pelo tema (sx, palette, spacing), não por literais.
 */
export const colors = {
  brand: { light: '#F7B26D', main: '#F29134', hover: '#E07F1F', text: '#A84F00', subtle: '#FEF3E7' },
  shell: { darker: '#121212', base: '#212121', raised: '#383838', text: '#FCFCFC' },
  neutral: {
    surface: '#FFFFFF',
    background: '#F6F5F3',
    subtle: '#FAF9F7',
    border: '#E4E1DC',
    controlBorder: '#8C867F',
    textSecondary: '#5C5853',
    text: '#1F1D1B',
  },
  semantic: { error: '#C62828', success: '#2E7D32', warning: '#8A5300', info: '#0B6BAA' },
};

export const radius = { control: 8, surface: 12 };

export const control = { minHeight: 36, touch: 40, cellHeight: 28 };

export const layout = {
  topbarHeight: 56,
  navbarWidth: 56,
  navbarExpandedWidth: 248,
  contentMaxWidth: 1280,
};

export const shadows = {
  overlay: '0 8px 24px rgba(31, 29, 27, 0.16)',
};
