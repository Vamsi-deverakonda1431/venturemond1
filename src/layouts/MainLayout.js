import React from 'react';
import { Box } from '@mui/material';
import AppBarTop from '../components/AppBarTop';
import Sidebar from '../components/Sidebar';

const MainLayout = ({ children }) => {
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <AppBarTop />
        {children}
      </Box>
    </Box>
  );
};

export default MainLayout;
