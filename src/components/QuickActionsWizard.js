// src/components/QuickActionsWizard.js
import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Stepper, Step, StepLabel, TextField, Typography } from '@mui/material';

const steps = ['Company Info', 'Billing', 'Choose Service'];

const QuickActionsWizard = ({ open, handleClose }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    companyName: '',
    gst: '',
    billingMethod: '',
    service: ''
  });

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFinish = () => {
    console.log('Wizard Data:', formData);
    handleClose(); // close modal
    setActiveStep(0); // reset wizard
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Quick Setup Wizard</DialogTitle>
      <DialogContent>
        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 2 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === 0 && (
          <div>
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
          </div>
        )}

        {activeStep === 1 && (
          <div>
            <TextField
              label="Billing Method"
              name="billingMethod"
              value={formData.billingMethod}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
          </div>
        )}

        {activeStep === 2 && (
          <div>
            <TextField
              label="Initial Service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
          </div>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={handleBack} disabled={activeStep === 0}>Back</Button>
        {activeStep === steps.length - 1 ? (
          <Button variant="contained" onClick={handleFinish}>Finish</Button>
        ) : (
          <Button variant="contained" onClick={handleNext}>Next</Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default QuickActionsWizard;
