import React, { useState } from 'react';
import { Box } from '@mui/material';
import { Search } from '@mui/icons-material';
import Button from '../../atoms/Button';
import Input from '../../atoms/Input';

const SearchBox = ({ onSearch, placeholder = "Search...", buttonText = "Search" }) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchValue);
    }
  };

  return (
    <Box 
      component="form" 
      onSubmit={handleSubmit}
      sx={{ 
        display: 'flex', 
        gap: 1, 
        alignItems: 'center',
        maxWidth: 400 
      }}
    >
      <Input
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder={placeholder}
        size="small"
        sx={{ flexGrow: 1 }}
      />
      <Button
        type="submit"
        variant="contained"
        size="small"
        startIcon={<Search />}
      >
        {buttonText}
      </Button>
    </Box>
  );
};

export default SearchBox;
