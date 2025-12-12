import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

const ProjectCard = ({ name, status }) => (
  <Card sx={{ minWidth: 200, m: 1 }}>
    <CardContent>
      <Typography variant="h6">{name}</Typography>
      <Typography variant="body2">Status: {status}</Typography>
    </CardContent>
  </Card>
);

export default ProjectCard;
