import { Box, Button, Paper, Skeleton } from '@mui/material';
import CloudOffIcon from '@mui/icons-material/CloudOff';
import { t } from 'i18next';
import StateMessage from '@/components/molecules/feedback/state-message';
import { layout } from '@/components/config/theme/tokens';

const containerStyles = {
  width: '100%',
  maxWidth: `${layout.contentMaxWidth}px`,
  px: { mobile: 2, notebook: 4 },
  py: 3,
};

/** Reproduz a estrutura da listagem para que o conteúdo não salte ao carregar. */
export const MaterialsLoading = () => (
  <Box role="status" aria-label={t('materials.template.loading')} sx={containerStyles}>
    <Skeleton variant="text" width={240} height={36} />
    <Skeleton variant="text" width={96} />
    <Skeleton variant="rounded" height={40} sx={{ mt: 3, maxWidth: 560 }} />
    <Paper variant="outlined" sx={{ mt: 2, px: 2, py: 1 }}>
      {Array.from({ length: 8 }, (_, index) => (
        <Skeleton key={index} variant="text" height={48} />
      ))}
    </Paper>
  </Box>
);

export const MaterialsError = ({ onRetry }: { onRetry: () => void }) => (
  <Box sx={containerStyles}>
    <Paper variant="outlined">
      <StateMessage
        isError
        icon={<CloudOffIcon />}
        title={t('materials.template.error.title')}
        description={t('materials.template.error.description')}
        action={
          <Button variant="contained" onClick={onRetry}>
            {t('materials.template.error.retry')}
          </Button>
        }
      />
    </Paper>
  </Box>
);
