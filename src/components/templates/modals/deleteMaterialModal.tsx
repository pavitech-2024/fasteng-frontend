import { Dialog, DialogActions, DialogTitle, DialogContent, DialogContentText, Button } from '@mui/material';
import { t } from 'i18next';
import { toast } from 'react-toastify';
import { DataToFilter } from '../materials';

interface DeleteMaterialModalProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  rowToDelete: DataToFilter;
  tableData: any[];
  deleteMaterial: (id: string, searchBy: string, essayType?: string) => void;
  searchBy: string;
}

const DeleteMaterialModal = ({
  isOpen,
  setIsOpen,
  rowToDelete,
  tableData,
  deleteMaterial,
  searchBy,
}: DeleteMaterialModalProps) => {
  const handleClose = () => setIsOpen(false);

  const handleConfirm = () => {
    const selectedType = tableData.find((material) => material._id === rowToDelete?._id)?.type;

    toast
      .promise(async () => await deleteMaterial(rowToDelete?._id, searchBy, selectedType), {
        pending: t('materials.template.toast.delete.pending') + rowToDelete?.name + '...',
        success: `${rowToDelete?.name}: ${t('materials.template.toast.delete.sucess')}`,
        error: t('materials.template.toast.delete.error') + rowToDelete?.name + '.',
      })
      // A falha já foi comunicada pelo toast.
      .catch(() => undefined);

    handleClose();
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth={false}
      fullWidth
      aria-labelledby="delete-material-title"
      aria-describedby="delete-material-description"
      PaperProps={{ sx: { maxWidth: 440, m: 2 } }}
    >
      <DialogTitle id="delete-material-title">{t('materials.template.deleteConfirmTitle')}</DialogTitle>
      <DialogContent>
        <DialogContentText id="delete-material-description" sx={{ overflowWrap: 'anywhere' }}>
          {t('materials.template.deleteText')} <strong>{rowToDelete?.name}</strong>?{' '}
          {t('materials.template.deleteIrreversible')}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button autoFocus color="inherit" onClick={handleClose}>
          {t('materials.template.cancel')}
        </Button>
        <Button
          variant="contained"
          color="error"
          data-testid={rowToDelete ? `confirm-delete-${rowToDelete._id}` : undefined}
          onClick={handleConfirm}
        >
          {t('materials.template.delete')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteMaterialModal;
