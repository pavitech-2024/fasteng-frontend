import { Box, Button } from '@mui/material';
import React from 'react';

export interface FilterOption {
  key: string;
  title: string;
  isSelected: boolean;
}

interface FilterProps {
  options: FilterOption[];
  callback: (key: string) => void;
}

const Filter = ({ options, callback }: FilterProps) => {
  return (
    <Box
      role="group"
      sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: { mobile: 'flex-start', notebook: 'flex-end' } }}
    >
      {options.map((option) => (
        <Button
          key={option.key}
          variant={option.isSelected ? 'contained' : 'outlined'}
          color={option.isSelected ? 'primary' : 'inherit'}
          aria-pressed={option.isSelected}
          onClick={() => callback(option.key)}
          sx={{ border: '1px solid', borderColor: option.isSelected ? 'primary.main' : 'divider', px: 1.5 }}
        >
          {option.title}
        </Button>
      ))}
    </Box>
  );
};

export default Filter;
