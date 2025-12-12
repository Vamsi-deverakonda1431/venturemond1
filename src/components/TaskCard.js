import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

const TaskCard = ({ title, assignedTo, due }) => (
  <Card sx={{ minWidth: 180, m: 1 }}>
    <CardContent>
      <Typography>{title}</Typography>
      <Typography variant="caption">Assigned: {assignedTo}</Typography>
      <Typography variant="caption">Due: {due}</Typography>
    </CardContent>
  </Card>
);

export default TaskCard;
