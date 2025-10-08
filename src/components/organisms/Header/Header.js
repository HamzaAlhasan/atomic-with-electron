import React from 'react';
import { AppBar, Toolbar, Box } from '@mui/material';
import { Home, Info, ContactMail } from '@mui/icons-material';
import Typography from '../../atoms/Typography';
import SearchBox from '../../molecules/SearchBox';
import NavItem from '../../molecules/NavItem';

const Header = ({ onSearch, selectedPage = 'home' }) => {
  const handleSearch = (searchTerm) => {
    console.log('Searching for:', searchTerm);
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  return (
    <AppBar position="static" elevation={2}>
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        {/* Logo/Brand */}
        <Typography variant="h6" component="div" color="inherit">
          Atomic Design Demo
        </Typography>
        
        {/* Navigation */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <NavItem
            text="Home"
            icon={<Home />}
            selected={selectedPage === 'home'}
            onClick={() => console.log('Navigate to Home')}
          />
          <NavItem
            text="About"
            icon={<Info />}
            selected={selectedPage === 'about'}
            onClick={() => console.log('Navigate to About')}
          />
          <NavItem
            text="Contact"
            icon={<ContactMail />}
            selected={selectedPage === 'contact'}
            onClick={() => console.log('Navigate to Contact')}
          />
        </Box>

        {/* Search */}
        <SearchBox onSearch={handleSearch} />
      </Toolbar>
    </AppBar>
  );
};

export default Header;
