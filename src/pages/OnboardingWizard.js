// src/pages/OnboardingWizard.js
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stepper,
  Step,
  StepLabel,
  Button,
  TextField,
  Stack,
  FormControlLabel,
  Checkbox
} from '@mui/material';

const steps = [
  'Company Details',
  'Billing & Payment',
  'Choose Service',
  'Team & Roles',
  'SSO / Password Policy',
  'Accept T&Cs'
];

const OnboardingWizard = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    companyName: '',
    gstFile: null,
    address: '',
    billingMethod: '',
    service: '',
    teamMembers: '',
    ssoEnabled: false,
    acceptedTC: false
  });

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else if (type === 'file') {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFinish = () => {
    console.log('Onboarding Completed:', formData);
    alert('Onboarding Completed! Check console for data.');
    setActiveStep(0);
    setFormData({
      companyName: '',
      gstFile: null,
      address: '',
      billingMethod: '',
      service: '',
      teamMembers: '',
      ssoEnabled: false,
      acceptedTC: false
    });
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, p: 3, border: '1px solid #ccc', borderRadius: 2 }}>
      <Typography variant="h4" gutterBottom>
        Onboarding Wizard
      </Typography>

      <Stepper activeStep={activeStep} orientation="vertical" sx={{ mb: 3 }}>
        {steps.map((label, index) => (
          <Step key={label} completed={activeStep > index}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ mb: 3 }}>
        {/* Step Forms */}
        {activeStep === 0 && (
          <Stack spacing={2}>
            <TextField
              label="Company Name"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              fullWidth
            />
            <Button variant="outlined" component="label">
              Upload GST / PO
              <input
                type="file"
                name="gstFile"
                hidden
                onChange={handleChange}
              />
            </Button>
            {formData.gstFile && <Typography>{formData.gstFile.name}</Typography>}
          </Stack>
        )}

        {activeStep === 1 && (
          <Stack spacing={2}>
            <TextField
              label="Billing Method (Card/UPI/Invoice)"
              name="billingMethod"
              value={formData.billingMethod}
              onChange={handleChange}
              fullWidth
            />
          </Stack>
        )}

        {activeStep === 2 && (
          <Stack spacing={2}>
            <TextField
              label="Choose Initial Service (Studio/SaaS)"
              name="service"
              value={formData.service}
              onChange={handleChange}
              fullWidth
            />
          </Stack>
        )}

        {activeStep === 3 && (
          <Stack spacing={2}>
            <TextField
              label="Invite Team Members (comma separated emails)"
              name="teamMembers"
              value={formData.teamMembers}
              onChange={handleChange}
              fullWidth
            />
          </Stack>
        )}

        {activeStep === 4 && (
          <Stack spacing={2}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.ssoEnabled}
                  onChange={handleChange}
                  name="ssoEnabled"
                />
              }
              label="Enable SSO / Enforce Password Policy"
            />
          </Stack>
        )}

        {activeStep === 5 && (
          <Stack spacing={2}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.acceptedTC}
                  onChange={handleChange}
                  name="acceptedTC"
                />
              }
              label="I accept the Terms & Conditions and Data Processing Agreement"
            />
          </Stack>
        )}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button onClick={handleBack} disabled={activeStep === 0}>
          Back
        </Button>
        {activeStep === steps.length - 1 ? (
          <Button
            variant="contained"
            onClick={handleFinish}
            disabled={!formData.acceptedTC}
          >
            Finish
          </Button>
        ) : (
          <Button variant="contained" onClick={handleNext}>
            Next
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default OnboardingWizard;
