import React from 'react';
import { Drawer, List, ListItem, ListItemText } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    { text: 'Client Dashboard', path: '/' },
    { text: 'Admin Dashboard', path: '/admin' },
    { text: 'Onboarding Wizard', path: '/onboarding' },
    { text: 'Projects', path: '/projects' },
    { text: 'Orders', path: '/orders' },
    { text: 'Team', path: '/team' },
  ];

  return (
    <Drawer variant="permanent" anchor="left">
      <List>
        {menuItems.map((item) => (
          <ListItem button key={item.text} onClick={() => navigate(item.path)}>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
