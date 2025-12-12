import React from 'react';
import { Box, Typography } from '@mui/material';

const ActionsPage = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">Pending Actions</Typography>
      <Typography>Here you will see all pending actions assigned to your team.</Typography>
    </Box>
  );
};

export default ActionsPage;
