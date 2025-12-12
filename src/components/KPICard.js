import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const KPICard = ({ title, count, onClick }) => {
  return (
    <Card 
      sx={{ minWidth: 200, cursor: 'pointer', m: 1, boxShadow: 3 }}
      onClick={onClick}
    >
      <CardContent>
        <Typography variant="subtitle2" color="textSecondary">
          {title}
        </Typography>
        <Typography variant="h5">{count}</Typography>
      </CardContent>
    </Card>
  );
};

export default KPICard;
