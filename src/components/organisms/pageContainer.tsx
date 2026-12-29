import { Container } from '@mui/material';
import { layout } from '@/components/config/theme/tokens';

interface PageProps {
  children?: React.ReactNode | JSX.Element;
}

export const PageGenericContainer = ({ children }: PageProps) => (
  <Container
    sx={{
      mt: `${layout.topbarHeight}px`,
      ml: { mobile: 0, notebook: `${layout.navbarWidth}px` },
      width: { mobile: '100%', notebook: `calc(100% - ${layout.navbarWidth}px)` },
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}
  >
    {children}
  </Container>
);

export const PageWelcomeContainer = ({ children }: PageProps) => (
  <Container
    sx={{
      mt: `${layout.topbarHeight}px`,
      width: '100%',
    }}
  >
    {children}
  </Container>
);
