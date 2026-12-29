import { ArchiveOutlined } from '@mui/icons-material';
import { Button, CircularProgress } from '@mui/material';
import { t } from 'i18next';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { createPromedinaPdfArchive } from '@/utils/promedina-pdf-export';
import type { BuildPromedinaPdfArchive } from '@/utils/promedina-pdf-export';

interface DownloadPdfsZipButtonProps {
  buildArchive: BuildPromedinaPdfArchive;
  zipFileName: string;
  disabled?: boolean;
}

const DownloadPdfsZipButton = ({ buildArchive, zipFileName, disabled = false }: DownloadPdfsZipButtonProps) => {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState({ completed: 0, total: 0 });

  const handleDownload = async () => {
    setLoading(true);
    setProgress({ completed: 0, total: 0 });

    try {
      const fileCount = await createPromedinaPdfArchive(
        buildArchive,
        zipFileName,
        (completed, total) => setProgress({ completed, total })
      );
      toast.success(t('pm.download-all-pdfs-success', { count: fileCount }));
    } catch (error) {
      console.error('Failed to create the PDF archive:', error);
      toast.error(t('pm.download-all-pdfs-error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="contained"
      startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <ArchiveOutlined />}
      onClick={handleDownload}
      disabled={loading || disabled}
      sx={{ whiteSpace: 'nowrap' }}
    >
      {loading
        ? `${t('pm.download-all-pdfs-progress')} ${progress.completed}${progress.total ? `/${progress.total}` : ''}`
        : t('pm.download-all-pdfs')}
    </Button>
  );
};

export default DownloadPdfsZipButton;
