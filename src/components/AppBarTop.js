import React from 'react';
import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';

const AppBarTop = () => (
  <AppBar position="static">
    <Toolbar>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        Venturmond
      </Typography>
      <IconButton color="inherit">
        <NotificationsIcon />
      </IconButton>
    </Toolbar>
  </AppBar>
);

export default AppBarTop;
