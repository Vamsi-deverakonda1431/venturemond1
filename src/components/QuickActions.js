// src/components/QuickActions.js
import React from 'react';
import { Button, Stack } from '@mui/material';

const QuickActions = ({ actions }) => {
  if (!actions) return null; // safety check

  return (
    <Stack direction="row" spacing={2} sx={{ my: 3 }}>
      {actions.map((action) => (
        <Button
          key={action.label}
          variant="contained"
          color="primary"
          onClick={action.onClick} // make sure onClick comes from props
        >
          {action.label}
        </Button>
      ))}
    </Stack>
  );
};

export default QuickActions;
