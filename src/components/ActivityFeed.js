import React from 'react';
import { List, ListItem, ListItemText, Paper, Typography } from '@mui/material';

const ActivityFeed = ({ activities }) => {
  return (
    <Paper sx={{ p: 2, mt: 2 }}>
      <Typography variant="h6" gutterBottom>Recent Activity</Typography>
      <List>
        {activities.map((activity, index) => (
          <ListItem key={index}>
            <ListItemText 
              primary={activity.title} 
              secondary={activity.time} 
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default ActivityFeed;
