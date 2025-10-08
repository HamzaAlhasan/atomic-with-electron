import React from 'react';
import { ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import Typography from '../../atoms/Typography';

const NavItem = ({ 
  text, 
  icon, 
  onClick, 
  selected = false,
  href 
}) => {
  return (
    <ListItem disablePadding>
      <ListItemButton 
        selected={selected}
        onClick={onClick}
        href={href}
        sx={{
          '&.Mui-selected': {
            backgroundColor: 'primary.light',
            '&:hover': {
              backgroundColor: 'primary.main',
            },
          },
        }}
      >
        {icon && (
          <ListItemIcon sx={{ color: selected ? 'primary.contrastText' : 'inherit' }}>
            {icon}
          </ListItemIcon>
        )}
        <ListItemText 
          primary={
            <Typography 
              variant="body1" 
              color={selected ? 'primary.contrastText' : 'inherit'}
            >
              {text}
            </Typography>
          } 
        />
      </ListItemButton>
    </ListItem>
  );
};

export default NavItem;
