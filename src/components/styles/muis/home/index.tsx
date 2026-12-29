import { Box, Card, CardActionArea } from '@mui/material';
import { NextPage } from 'next';

interface Props {
  element: {
    name: string;
    icon: JSX.Element;
    path: string;
  };
  onClick: () => Promise<boolean>;
}

export const CardApp: NextPage<Props> = ({ element, onClick }) => (
  <Card variant="outlined" sx={{ ':hover': { borderColor: 'primary.main' } }}>
    <CardActionArea
      onClick={onClick}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: { mobile: 'row', notebook: 'column' },
        alignItems: 'stretch',
      }}
    >
      {/* As ilustrações têm traços claros e dependem do fundo escuro. */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          width: { mobile: '96px', notebook: '100%' },
          height: { mobile: '88px', notebook: '176px' },
          bgcolor: 'primaryTons.mainGray',
          '& svg': { height: { mobile: '52px', notebook: '112px' }, width: 'auto' },
        }}
      >
        {element.icon}
      </Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          px: 2.5,
          py: 2,
          flexGrow: 1,
          fontSize: '1.125rem',
          fontWeight: 500,
        }}
      >
        {element.name}
      </Box>
    </CardActionArea>
  </Card>
);
