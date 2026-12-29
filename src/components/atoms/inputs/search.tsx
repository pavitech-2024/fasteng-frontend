import { IconButton, InputAdornment, OutlinedInput, SxProps, Theme } from '@mui/material';
import { SearchIcon } from '@/assets';
import { t } from 'i18next';

interface SearchProps {
  sx?: SxProps<Theme>;
  placeholder?: string;
  value: string;
  setValue: (value: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  handleSubmit?: () => void;
}

const Search = ({ sx, placeholder, value, setValue, onKeyDown, handleSubmit }: SearchProps) => {
  const label = placeholder || t('materials.template.search.label');

  return (
    <OutlinedInput
      size="small"
      sx={sx}
      placeholder={label}
      inputProps={{ 'aria-label': label }}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={onKeyDown}
      endAdornment={
        <InputAdornment position="end">
          <IconButton edge="end" size="small" aria-label={label} onClick={handleSubmit}>
            <SearchIcon />
          </IconButton>
        </InputAdornment>
      }
    />
  );
};

export default Search;
