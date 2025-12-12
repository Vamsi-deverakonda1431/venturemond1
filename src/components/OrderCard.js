import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

const OrderCard = ({ orderId, status }) => (
  <Card sx={{ minWidth: 180, m: 1 }}>
    <CardContent>
      <Typography>Order: {orderId}</Typography>
      <Typography>Status: {status}</Typography>
    </CardContent>
  </Card>
);

export default OrderCard;
