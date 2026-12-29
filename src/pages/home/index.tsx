import { NextPage } from 'next';
import { useRouter } from 'next/router';

import { t } from 'i18next';

//SVGs
import { LogoBlack, AsphaltIcon, SoilsIcon, ConcreteIcon } from '@/assets';

//MUIs
import { Container, Box, Typography } from '@mui/material';
import { CardApp } from '@/components/styles/muis/home';
import { JbrAnchor, LepAnchor } from '@/components/atoms/anchor/loginAnchors';

//Styleds
import { LoginImage } from '@/components/styles/styleds/login';
import { layout } from '@/components/config/theme/tokens';

const Home: NextPage = () => {
  const Router = useRouter();

  const Applications = [
    {
      name: t('home.asphalt'),
      icon: <AsphaltIcon width="100%" height="100%" />,
      path: '/asphalt',
    },
    {
      name: t('home.soils'),
      icon: <SoilsIcon width="100%" height="100%" />,
      path: '/soils',
    },
    {
      name: t('home.concrete'),
      icon: <ConcreteIcon width="100%" height="100%" />,
      path: '/concrete',
    },
  ];

  return (
    <Container
      maxWidth={false}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: `calc(100vh - ${layout.topbarHeight}px)`,
        mt: `${layout.topbarHeight}px`,
        px: 2,
        pt: { mobile: 4, notebook: 8 },
        pb: 12,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {t('home.welcome to')}
      </Typography>
      <LoginImage alt="Fasteng" src={LogoBlack} style={{ margin: '8px 0' }} />
      <Typography sx={{ fontWeight: 500, textAlign: 'center' }}>{t('home.fast way to')}</Typography>

      <Typography color="text.secondary" sx={{ maxWidth: '68ch', mt: 4, textAlign: 'center' }}>
        {t('home.description')}
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { mobile: '1fr', notebook: 'repeat(3, 1fr)' },
          gap: 2,
          width: '100%',
          maxWidth: { mobile: '420px', notebook: '960px' },
          mt: 4,
        }}
      >
        {Applications.map((app) => (
          <CardApp key={app.name} element={app} onClick={() => Router.push(app.path)} />
        ))}
      </Box>

      <Box sx={{ display: 'flex' }}>
        <LepAnchor />
        <JbrAnchor />
      </Box>
    </Container>
  );
};

export default Home;
