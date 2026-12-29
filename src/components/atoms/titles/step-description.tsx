import { Alert, Collapse } from '@mui/material';
import React from 'react';

interface StepDescriptionProps {
  text: string;
  warning?: boolean;
}

const StepDescription = ({ text, warning = false }: StepDescriptionProps) => {
  const [open, setOpen] = React.useState(true);

  return (
    <Collapse in={open} unmountOnExit>
      <Alert severity={warning ? 'warning' : 'info'} onClose={() => setOpen(false)} sx={{ mb: 4 }}>
        {text}
      </Alert>
    </Collapse>
  );
};

export default StepDescription;
