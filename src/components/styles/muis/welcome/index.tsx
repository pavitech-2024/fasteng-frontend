import { WelcomeData } from '@/components/templates/welcome';
import { Card, CardActionArea, Box } from '@mui/material';
import Link from 'next/link';

export const CardMenuOptions = ({ path, icon, name }: WelcomeData) => (
  <Card variant="outlined" sx={{ width: '100%', maxWidth: '325px', ':hover': { borderColor: 'primary.main' } }}>
    <CardActionArea
      component={Link}
      href={path}
      sx={{ display: 'flex', justifyContent: 'flex-start', gap: 2, p: 1.5, fontWeight: 500 }}
    >
      {/* Os ícones são brancos e dependem do fundo escuro. */}
      <Box
        sx={{
          width: '48px',
          height: '48px',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 1,
          bgcolor: 'primaryTons.mainGray',
        }}
      >
        {icon}
      </Box>
      {name}
    </CardActionArea>
  </Card>
);
