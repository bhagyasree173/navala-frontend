import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Vitals from '../components/medical/patient-health/Vitals';
import Medications from '../components/medical/Medications';
import Problems from '../components/medical/Problems';
import Vaccinations from '../components/medical/patient-health/Vaccinations';
import Diagnoses from '../components/medical/patient-health/Diagnoses';
import Allergies from '../components/medical/patient-health/Allergies';
import InsuranceForm from '../components/medical/InsuranceForm';
import { Box, Container, Paper, Tabs, Tab, Typography, CircularProgress } from '@mui/material';

const MedicalRecords = () => {
  const [activeTab, setActiveTab] = useState('vitals');
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  const tabs = [
    { id: 'vitals', label: 'Vitals' },
    { id: 'diagnoses', label: 'Diagnoses' },
    { id: 'allergies', label: 'Allergies' },
    { id: 'medications', label: 'Medications' },
    { id: 'problems', label: 'Problems' },
    { id: 'vaccinations', label: 'Vaccinations' },
  ];

  if (authLoading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.default'
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <CircularProgress />
          <Typography variant="body1" sx={{ mt: 2, color: 'text.secondary' }}>
            Loading...
          </Typography>
        </Box>
      </Box>
    );
  }

  if (!user) {
    return null; // Will redirect to login due to useEffect
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'vitals':
        return <Vitals userId={user.id} />;
      case 'diagnoses':
        return <Diagnoses userId={user.id} />;
      case 'allergies':
        return <Allergies userId={user.id} />;
      case 'medications':
        return <Medications userId={user.id} />;
      case 'problems':
        return <Problems userId={user.id} />;
      case 'vaccinations':
        return <Vaccinations userId={user.id} />;
      default:
        return null;
    }     
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box sx={{ bgcolor: '#f0f9ff', py: { xs: 2, sm: 4 } }}>
      <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2, md: 4 } }}>
        {/* Header */}
        <Box sx={{ mb: { xs: 2, sm: 4 } }}>
          <Typography variant="h5" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: { xs: '1.5rem', sm: '2.25rem' } }}>
            Medical Records
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: { xs: '0.95rem', sm: '1.1rem' } }}>
            View and manage your health information
          </Typography>
        </Box>

        {/* Tabs and Content */}
        <Paper elevation={0} sx={{ borderRadius: 2, overflow: 'hidden', mb: { xs: 2, sm: 4 } }}>
          <Box sx={{ overflowX: 'auto' }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                borderBottom: 1,
                borderColor: 'divider',
                bgcolor: 'background.paper',
                minHeight: 0,
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 500,
                  minWidth: 120,
                  py: { xs: 1, sm: 2 },
                  fontSize: { xs: '0.95rem', sm: '1.1rem' },
                },
              }}
            >
              {tabs.map((tab) => (
                <Tab
                  key={tab.id}
                  value={tab.id}
                  label={tab.label}
                  sx={{
                    '&.Mui-selected': {
                      color: 'primary.main',
                    },
                  }}
                />
              ))}
            </Tabs>
          </Box>

          {/* Content */}
          <Box sx={{ p: { xs: 1, sm: 3 }, minHeight: { xs: 200, sm: 300 }, overflowX: 'auto' }}>
            <Box className="w-full max-w-full mx-auto px-1 sm:px-2 md:px-4" sx={{ boxSizing: 'border-box' }}>
              {renderContent()}
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default MedicalRecords; 