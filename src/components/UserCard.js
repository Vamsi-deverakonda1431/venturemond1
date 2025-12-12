import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

const UserCard = ({ name, role }) => (
  <Card sx={{ minWidth: 180, m: 1 }}>
    <CardContent>
      <Typography>{name}</Typography>
      <Typography variant="caption">{role}</Typography>
    </CardContent>
  </Card>
);

export default UserCard;
