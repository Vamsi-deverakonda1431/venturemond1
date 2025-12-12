import React from 'react';
import MainLayout from '../layouts/MainLayout';
import { Grid, Typography } from '@mui/material';
import OrderCard from '../components/OrderCard';

const Orders = () => {
  const orders = [
    { orderId: 'ORD-001', status: 'Pending' },
    { orderId: 'ORD-002', status: 'Active' },
  ];

  return (
    <MainLayout>
      <Typography variant="h4">Orders</Typography>
      <Grid container spacing={2}>
        {orders.map((o) => (
          <Grid item key={o.orderId}>
            <OrderCard orderId={o.orderId} status={o.status} />
          </Grid>
        ))}
      </Grid>
    </MainLayout>
  );
};

export default Orders;
