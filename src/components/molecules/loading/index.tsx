import { Box, CircularProgress } from '@mui/material';

interface ILoading {
  size?: number;
  color?: 'secondary' | 'inherit' | 'info' | 'success' | 'warning' | 'error' | 'primary';
}

const Loading = ({ size = 40, color = 'primary' }: ILoading) => {
  return (
    <Box
      role="status"
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
        minHeight: '50vh',
      }}
    >
      <CircularProgress size={size} color={color} />
    </Box>
  );
};

export default Loading;
