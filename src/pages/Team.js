import React from 'react';
import MainLayout from '../layouts/MainLayout';
import { Grid, Typography } from '@mui/material';
import UserCard from '../components/UserCard';

const Team = () => {
  const users = [
    { name: 'Alice', role: 'Admin' },
    { name: 'Bob', role: 'Editor' },
    { name: 'Charlie', role: 'Viewer' },
  ];

  return (
    <MainLayout>
      <Typography variant="h4">Team</Typography>
      <Grid container spacing={2}>
        {users.map((u) => (
          <Grid item key={u.name}>
            <UserCard name={u.name} role={u.role} />
          </Grid>
        ))}
      </Grid>
    </MainLayout>
  );
};

export default Team;
