// src/pages/KPIDetails.js
import React from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography } from '@mui/material';

const KPIDetails = () => {
  const { kpi } = useParams();

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">Details for: {kpi}</Typography>
      <Typography variant="body1">Here you will see detailed charts, tables, and data for {kpi}.</Typography>
    </Box>
  );
};

export default KPIDetails;
