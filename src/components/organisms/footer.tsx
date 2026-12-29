import { Box, Button } from '@mui/material';
import { PreviousIcon, NextIcon, SaveIcon } from '@/assets';
import { t } from 'i18next';

interface FooterProps {
  previousText: string;
  previousDisabled: boolean;
  handlePreviousClick: () => void;
  nextText: string;
  nextDisabled: boolean;
  handleNextClick: () => void;
}

export const Footer = ({
  previousText,
  previousDisabled,
  handlePreviousClick,
  nextText,
  nextDisabled,
  handleNextClick,
}: FooterProps) => {
  const isDosage = window.location.pathname.includes('dosages/');
  const newRecordText = isDosage ? t('footer.newDosage') : t('footer.newEssay');

  const getNextIcon = () => {
    if (nextText === t('footer.next')) return <NextIcon />;
    if (nextText === newRecordText) return undefined;
    return <SaveIcon />;
  };

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        px: { mobile: 2, notebook: 4 },
        py: 3,
      }}
    >
      <Button
        startIcon={<PreviousIcon />}
        variant="outlined"
        color="inherit"
        disabled={previousDisabled}
        onClick={handlePreviousClick}
        sx={{ minWidth: '128px', height: '40px' }}
      >
        {previousText}
      </Button>

      <Button
        endIcon={getNextIcon()}
        variant="contained"
        disabled={nextDisabled}
        onClick={handleNextClick}
        sx={{ minWidth: '128px', height: '40px' }}
      >
        {nextText}
      </Button>
    </Box>
  );
};

export default Footer;
