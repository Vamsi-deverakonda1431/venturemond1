// src/pages/ClientDashboard.js
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stepper,
  Step,
  StepLabel,
  TextField
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

import KPICard from '../components/KPICard';
import QuickActions from '../components/QuickActions';
import ActivityFeed from '../components/ActivityFeed';
import StatusBanner from '../components/StatusBanner';
import Notifications from '../components/Notifications';

const wizardSteps = ['Company Info', 'Billing', 'Choose Service'];

const ClientDashboard = () => {
  const navigate = useNavigate();
  const [openModal, setOpenModal] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    companyName: '',
    gst: '',
    billingMethod: '',
    service: ''
  });

  // KPI data with navigation paths
  const kpis = [
    { title: 'Active Projects', count: 12, path: '/projects' },
    { title: 'Pending Actions', count: 5, path: '/actions' },
    { title: 'Open Tickets', count: 3, path: '/tickets' },
    { title: 'Current MRR', count: '$12,000', path: '/mrr' },
  ];

  // Quick action buttons
  const actions = [
    { label: 'New Project', onClick: () => openWizard('New Project') },
    { label: 'Buy Service', onClick: () => openWizard('Buy Service') },
    { label: 'Invite Team', onClick: () => openWizard('Invite Team') },
    { label: 'Raise Ticket', onClick: () => openWizard('Raise Ticket') },
  ];

  // Activity feed
  const activities = [
    { title: 'File "ProjectPlan.pdf" uploaded', time: '2 hours ago' },
    { title: 'Milestone "Phase 1" completed', time: '1 day ago' },
    { title: 'Ticket #123 assigned to you', time: '3 days ago' },
  ];

  // Open wizard modal
  const openWizard = (content) => {
    setModalContent(content);
    setOpenModal(true);
    setActiveStep(0); // reset wizard
  };

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFinish = () => {
    console.log(`${modalContent} Wizard Data:`, formData);
    setOpenModal(false);
    setActiveStep(0);
    setFormData({ companyName: '', gst: '', billingMethod: '', service: '' });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h3" gutterBottom>
        Welcome, Venturemond!
      </Typography>
      <Typography variant="body1" gutterBottom>
        Venturemond is a next-generation venture studio and SaaS company based in Hyderabad, Telangana, India. 
        We partner with founders and businesses to design, build, and scale technology-driven products.
      </Typography>

      {/* Notifications and Status */}
      <Notifications count={3} />
      <StatusBanner message="SaaS instance is healthy. Uptime: 99.9%" severity="success" />

      {/* KPI Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {kpis.map((kpi) => (
          <Grid item key={kpi.title}>
            <KPICard
              title={kpi.title}
              count={kpi.count}
              onClick={() => navigate(kpi.path)} // navigate to detailed view
            />
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <QuickActions actions={actions} />

      {/* Activity Feed */}
      <ActivityFeed activities={activities} />

      {/* Wizard Modal */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} fullWidth maxWidth="sm">
        <DialogTitle>{modalContent}</DialogTitle>
        <DialogContent>
          {(modalContent === 'New Project' || modalContent === 'Buy Service') ? (
            <>
              <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 2 }}>
                {wizardSteps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>

              {activeStep === 0 && (
                <Box>
                  <TextField
                    label="Company Name"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    fullWidth
                    margin="normal"
                  />
                  <TextField
                    label="GST / VAT"
                    name="gst"
                    value={formData.gst}
                    onChange={handleChange}
                    fullWidth
                    margin="normal"
                  />
                </Box>
              )}

              {activeStep === 1 && (
                <Box>
                  <TextField
                    label="Billing Method"
                    name="billingMethod"
                    value={formData.billingMethod}
                    onChange={handleChange}
                    fullWidth
                    margin="normal"
                  />
                </Box>
              )}

              {activeStep === 2 && (
                <Box>
                  <TextField
                    label="Initial Service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    fullWidth
                    margin="normal"
                  />
                </Box>
              )}
            </>
          ) : (
            <Typography>Here will be the {modalContent} form or wizard.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          {(modalContent === 'New Project' || modalContent === 'Buy Service') && (
            <>
              <Button onClick={handleBack} disabled={activeStep === 0}>Back</Button>
              {activeStep === wizardSteps.length - 1 ? (
                <Button variant="contained" onClick={handleFinish}>Finish</Button>
              ) : (
                <Button variant="contained" onClick={handleNext}>Next</Button>
              )}
            </>
          )}
          {(modalContent !== 'New Project' && modalContent !== 'Buy Service') && (
            <Button onClick={() => setOpenModal(false)}>Close</Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ClientDashboard;
