import { Container, Box, Typography } from '@mui/material';
import { Essay, Library, Standard } from '@/interfaces/common';
import Image from 'next/image';
import Link from 'next/link';
import { PDFIcon } from '@/assets';
import { radius } from '@/components/config/theme/tokens';

interface CardContainerProps {
  children: JSX.Element | React.ReactNode;
}

export const CardContainer = ({ children }: CardContainerProps) => {
  return (
    <Container
      maxWidth={false}
      sx={{
        display: 'grid',
        gridTemplateColumns: { mobile: 'repeat(auto-fill, minmax(140px, 1fr))', notebook: 'repeat(auto-fill, 172px)' },
        gridAutoRows: { mobile: '188px', notebook: '204px' },
        gap: 1.5,
        width: '100%',
        px: { mobile: 2, notebook: 4 },
        pb: 4,
      }}
    >
      {children}
    </Container>
  );
};
interface CardProps {
  data: Essay | Standard | Library;
  type: 'essay' | 'standard' | 'library';
  hrefLink: string;
  target?: string;
}

export const Card = ({ data, type, hrefLink, target }: CardProps) => {
  return (
    <Box
      component={Link}
      href={hrefLink}
      target={target ? target : ''}
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        color: 'text.primary',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: `${radius.surface}px`,
        position: 'relative',
        transition: 'border-color 0.15s ease',
        ':hover': { borderColor: 'primary.main' },
      }}
    >
      <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', pt: 1.5 }}>
        <Image src={data.icon} alt="" width={88} height={88} />
      </Box>

      <Typography
        component="span"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '64px',
          px: 1.5,
          pb: 1,
          textAlign: 'center',
          fontWeight: 500,
          fontSize: '.8125rem',
          lineHeight: 1.3,
        }}
      >
        {data.title}
      </Typography>
      {type === 'library' && (
        <>
          <PDFIcon sx={{ fontSize: 20, color: 'error.main', position: 'absolute', right: 10, top: 10 }} />
          {'standard' in data && data.standard && (
            <Typography
              component="span"
              sx={{
                position: 'absolute',
                left: 10,
                top: 10,
                px: 0.75,
                borderRadius: '4px',
                fontSize: '.75rem',
                bgcolor: 'background.default',
              }}
            >
              {data.standard}
            </Typography>
          )}
        </>
      )}
    </Box>
  );
};
