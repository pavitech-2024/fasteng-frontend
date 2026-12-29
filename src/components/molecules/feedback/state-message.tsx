import { Box, Typography } from '@mui/material';

interface StateMessageProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  /** Use em falhas, para que leitores de tela anunciem a mensagem imediatamente. */
  isError?: boolean;
}

/** Mensagem para áreas sem conteúdo: lista vazia, busca sem resultado ou falha de carregamento. */
const StateMessage = ({ icon, title, description, action, isError = false }: StateMessageProps) => (
  <Box
    role={isError ? 'alert' : 'status'}
    sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 1, px: 2, py: 8 }}
  >
    <Box sx={{ display: 'flex', color: isError ? 'error.main' : 'text.secondary', '& svg': { fontSize: '2.5rem' } }}>
      {icon}
    </Box>
    <Typography sx={{ fontSize: '1rem', fontWeight: 500 }}>{title}</Typography>
    {description && (
      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: '44ch' }}>
        {description}
      </Typography>
    )}
    {action && <Box sx={{ mt: 1 }}>{action}</Box>}
  </Box>
);

export default StateMessage;
