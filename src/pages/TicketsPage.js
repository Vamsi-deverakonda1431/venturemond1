import React from 'react';
import { Box, Typography } from '@mui/material';

const TicketsPage = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">Open Tickets</Typography>
      <Typography>Here you will see all open support tickets.</Typography>
    </Box>
  );
};

export default TicketsPage;
