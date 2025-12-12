import React from 'react';
import { Alert } from '@mui/material';

const StatusBanner = ({ message, severity }) => {
  return (
    <Alert severity={severity || "info"} sx={{ mb: 2 }}>
      {message}
    </Alert>
  );
};

export default StatusBanner;
