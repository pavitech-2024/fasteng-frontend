import * as React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

type modalSize = 'small' | 'medium' | 'large' | 'larger';
interface IModalBase {
  title: string;
  children: JSX.Element | React.ReactNode;
  leftButtonTitle: string;
  rightButtonTitle: string;
  rightButtonProps?: { 'data-testid': string };
  singleButtonTitle?: string;
  onCancel?: (event?: any, reason?: string) => void;
  open: boolean;
  size: modalSize;
  onSubmit?: (e?: any) => void;
  disableSubmit?: boolean;
  oneButton?: boolean;
  buttonSize?: 'small' | 'medium' | 'large';
}

const modalWidths: Record<modalSize, number> = { small: 480, medium: 640, large: 960, larger: 1280 };

const ModalBase = ({
  open,
  title,
  children,
  leftButtonTitle,
  rightButtonTitle,
  rightButtonProps,
  onCancel,
  size,
  onSubmit,
  disableSubmit,
  oneButton = false,
  singleButtonTitle,
  buttonSize,
}: IModalBase) => {
  const titleId = React.useId();

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      aria-labelledby={titleId}
      maxWidth={false}
      fullWidth
      PaperProps={{ sx: { maxWidth: modalWidths[size], m: 2, maxHeight: 'calc(100% - 32px)' } }}
    >
      <DialogTitle id={titleId}>{title}</DialogTitle>
      <DialogContent sx={{ pb: 1 }}>{children}</DialogContent>
      <DialogActions>
        {oneButton ? (
          <Button size={buttonSize} onClick={onSubmit} variant="outlined">
            {singleButtonTitle}
          </Button>
        ) : (
          <>
            <Button onClick={onCancel} color="inherit">
              {leftButtonTitle}
            </Button>
            <Button
              size={buttonSize}
              onClick={onSubmit}
              data-testid={rightButtonProps?.['data-testid']}
              variant="contained"
              disabled={disableSubmit}
            >
              {rightButtonTitle}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ModalBase;
