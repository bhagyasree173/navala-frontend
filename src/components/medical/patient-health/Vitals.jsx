import React, { useState, useEffect } from 'react';
import apiService from '../../../services/api.service';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Grid,
  IconButton,
  Tooltip,
  Chip,
  Divider,
  Paper
} from '@mui/material';
import {
  Add as AddIcon,
  Favorite as HeartIcon,
  Speed as SpeedIcon,
  Thermostat as TempIcon,
  Air as RespiratoryIcon,
  Opacity as OxygenIcon,
  Scale as WeightIcon,
  Height as HeightIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  AccessTime as TimeIcon,
  Notes as NotesIcon,
  AddCircle as AddCircleIcon
} from '@mui/icons-material';
import { format } from 'date-fns';
import { useNotifications } from '../../../contexts/NotificationContext';

const VITAL_NORMALS = {
  bloodPressure: {
    label: 'Blood Pressure',
    normal: '90/60–120/80 mmHg',
    tip: 'High blood pressure can increase your risk of heart disease. Consider consulting your doctor.',
    icon: <SpeedIcon sx={{ color: '#f59e42', fontSize: 28, mr: 1 }} />,
  },
  heartRate: {
    label: 'Heart Rate',
    normal: '60–100 bpm',
    tip: 'A high heart rate may indicate stress, dehydration, or other health issues.',
    icon: <HeartIcon sx={{ color: '#f59e42', fontSize: 28, mr: 1 }} />,
  },
  temperature: {
    label: 'Temperature',
    normal: '97°F–99°F',
    tip: 'Fever may be a sign of infection. Stay hydrated and monitor your symptoms.',
    icon: <TempIcon sx={{ color: '#f59e42', fontSize: 28, mr: 1 }} />,
  },
  oxygenSaturation: {
    label: 'O2 Saturation',
    normal: '95%–100%',
    tip: 'Low oxygen can be serious. If you feel short of breath, seek medical attention.',
    icon: <OxygenIcon sx={{ color: '#f59e42', fontSize: 28, mr: 1 }} />,
  },
};

const Vitals = ({ userId }) => {
  const [vitals, setVitals] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingVital, setEditingVital] = useState(null);
  const [formData, setFormData] = useState({
    bloodPressure: '',
    heartRate: '',
    temperature: '',
    respiratoryRate: '',
    oxygenSaturation: '',
    weight: '',
    height: '',
    bmi: '',
    notes: ''
  });
  const { addNotification } = useNotifications();
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [currentAlerts, setCurrentAlerts] = useState([]);

  useEffect(() => {
    fetchVitals();
  }, [userId]);

  const fetchVitals = async () => {
    try {
      const response = await apiService.getVitals(userId);
      setVitals(response);
    } catch (error) {
      console.error('Error fetching vitals:', error);
    }
  };

  const handleOpen = () => {
    setOpen(true);
    setEditingVital(null);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingVital(null);
    setFormData({
      bloodPressure: '',
      heartRate: '',
      temperature: '',
      respiratoryRate: '',
      oxygenSaturation: '',
      weight: '',
      height: '',
      bmi: '',
      notes: ''
    });
  };

  const handleEdit = (vital) => {
    setEditingVital(vital);
    setFormData({
      bloodPressure: vital.bloodPressure || '',
      heartRate: vital.heartRate || '',
      temperature: vital.temperature || '',
      respiratoryRate: vital.respiratoryRate || '',
      oxygenSaturation: vital.oxygenSaturation || '',
      weight: vital.weight || '',
      height: vital.height || '',
      bmi: vital.bmi || '',
      notes: vital.notes || ''
    });
    setOpen(true);
  };

  const handleDelete = async (vitalId) => {
    if (window.confirm('Are you sure you want to delete this vital record?')) {
      try {
        await apiService.deleteVital(vitalId);
        fetchVitals();
      } catch (error) {
        console.error('Error deleting vital:', error);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const convertedData = {
        ...formData,
        bloodPressure: formData.bloodPressure,
        heartRate: Number(formData.heartRate),
        temperature: Number(formData.temperature),
        respiratoryRate: Number(formData.respiratoryRate),
        oxygenSaturation: Number(formData.oxygenSaturation),
        weight: Number(formData.weight),
        height: Number(formData.height),
        bmi: Number(formData.bmi)
      };

      if (editingVital) {
        await apiService.updateVital(editingVital.id, convertedData);
      } else {
        await apiService.createVital(convertedData);
        // Info notification for add
        addNotification(`New vital recorded: Heart Rate - ${convertedData.heartRate} bpm`, 'info');
        // Warning for abnormal values
        if (convertedData.bloodPressure) {
          const [systolic, diastolic] = convertedData.bloodPressure.split('/').map(Number);
          if (systolic > 140 || diastolic > 90) {
            addNotification(`High blood pressure detected: ${convertedData.bloodPressure} mmHg`, 'warning');
          }
        }
        if (convertedData.heartRate > 100) {
          addNotification(`High heart rate detected: ${convertedData.heartRate} bpm`, 'warning');
        }
        if (convertedData.temperature > 100.4) {
          addNotification(`Fever detected: ${convertedData.temperature}°F`, 'warning');
        }
        if (convertedData.oxygenSaturation < 95) {
          addNotification(`Low O2 saturation: ${convertedData.oxygenSaturation}%`, 'warning');
        }
      }
      
      handleClose();
      fetchVitals();
    } catch (error) {
      addNotification('Failed to save vital record. Please try again.', 'error');
      console.error('Error saving vital:', error);
    }
  };

  const getVitalIcon = (type) => {
    switch (type) {
      case 'bloodPressure':
        return <SpeedIcon sx={{ color: '#273171', fontSize: 28 }} />;
      case 'heartRate':
        return <HeartIcon sx={{ color: '#273171', fontSize: 28 }} />;
      case 'temperature':
        return <TempIcon sx={{ color: '#273171', fontSize: 28 }} />;
      case 'respiratoryRate':
        return <RespiratoryIcon sx={{ color: '#273171', fontSize: 28 }} />;
      case 'oxygenSaturation':
        return <OxygenIcon sx={{ color: '#273171', fontSize: 28 }} />;
      case 'weight':
        return <WeightIcon sx={{ color: '#273171', fontSize: 28 }} />;
      case 'height':
        return <HeightIcon sx={{ color: '#273171', fontSize: 28 }} />;
      case 'bmi':
        return <HeightIcon sx={{ color: '#273171', fontSize: 28 }} />;
      default:
        return null;
    }
  };

  const getVitalStatus = (vital) => {
    const issues = [];
    if (vital.heartRate > 100) issues.push('High Heart Rate');
    if (vital.heartRate < 60) issues.push('Low Heart Rate');
    if (vital.temperature > 100.4) issues.push('Fever');
    if (vital.oxygenSaturation < 95) issues.push('Low O2');
    if (vital.bloodPressure) {
      const [systolic, diastolic] = vital.bloodPressure.split('/').map(Number);
      if (systolic > 140 || diastolic > 90) issues.push('High BP');
      if (systolic < 90 || diastolic < 60) issues.push('Low BP');
    }
    return issues;
  };

  const getVitalValue = (vital, key) => {
    switch (key) {
      case 'bloodPressure': return vital.bloodPressure || 'N/A';
      case 'heartRate': return vital.heartRate || 'N/A';
      case 'temperature': return vital.temperature || 'N/A';
      case 'oxygenSaturation': return vital.oxygenSaturation || 'N/A';
      default: return 'N/A';
    }
  };

  // Floating Add Button
  const FloatingAddButton = (
    <Button
      variant="contained"
      color="primary"
      onClick={handleOpen}
      sx={{
        position: 'fixed',
        bottom: { xs: 20, md: 32 },
        right: { xs: 20, md: 32 },
        zIndex: 1200,
        borderRadius: '50%',
        minWidth: 0,
        width: 48,
        height: 48,
        boxShadow: '0 2px 8px rgba(37,99,235,0.10)',
        bgcolor: '#2563eb',
        '&:hover': {
          bgcolor: '#1d4ed8',
        },
      }}
    >
      <AddCircleIcon sx={{ fontSize: 28, color: 'white' }} />
    </Button>
  );

  return (
    <Box className="bg-white p-4">
      <Typography variant="h5" className="font-bold mb-4 flex items-center text-blue-700 text-2xl">
        Vital Signs
      </Typography>
      <Typography variant="body2" className="mb-8 text-gray-600 text-base">Track your health trends and spot issues early</Typography>

      {vitals.length === 0 ? (
        <div className="p-6 text-center text-gray-500 border border-gray-200 rounded text-lg">No vitals recorded yet.</div>
      ) : (
        <div className="flex flex-col gap-0">
          {vitals.map((vital, idx) => (
            <div key={vital.id} className="py-6 px-2 border-b border-gray-200">
              <div className="flex flex-wrap items-center justify-between mb-3">
                <div className="text-base text-gray-700 font-semibold flex items-center gap-2">
                  <span className="text-blue-600 font-bold">{format(new Date(vital.createdAt), 'MMM dd, yyyy')}</span>
                  <span className="text-xs text-gray-400">{format(new Date(vital.createdAt), 'HH:mm')}</span>
                </div>
                <div className="flex items-center gap-2">
                  {getVitalStatus(vital).length > 0 && (
                    <>
                      <span className="text-xs text-yellow-700 bg-yellow-100 px-3 py-1 rounded font-semibold">{getVitalStatus(vital).length} Alerts</span>
                      <IconButton size="small" onClick={() => { setCurrentAlerts(getVitalStatus(vital)); setAlertModalOpen(true); }}>
                        <span className="material-icons text-yellow-700" style={{ fontSize: 20 }}>warning</span>
                      </IconButton>
                    </>
                  )}
                  <IconButton size="small" onClick={() => handleEdit(vital)}>
                    <span className="material-icons text-blue-600" style={{ fontSize: 20 }}>edit</span>
                  </IconButton>
                </div>
              </div>
              <div className="flex flex-wrap gap-8 text-lg text-gray-800 mb-2 items-center">
                <div className="flex items-center gap-1"><SpeedIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">BP:</span> <span className="ml-1">{vital.bloodPressure}</span></div>
                <div className="flex items-center gap-1"><HeartIcon className="text-pink-400" fontSize="medium" /> <span className="font-bold">HR:</span> <span className="ml-1">{vital.heartRate}</span></div>
                <div className="flex items-center gap-1"><TempIcon className="text-orange-400" fontSize="medium" /> <span className="font-bold">Temp:</span> <span className="ml-1">{vital.temperature}</span></div>
                <div className="flex items-center gap-1"><OxygenIcon className="text-blue-300" fontSize="medium" /> <span className="font-bold">O2:</span> <span className="ml-1">{vital.oxygenSaturation}</span></div>
                <div className="flex items-center gap-1"><RespiratoryIcon className="text-blue-200" fontSize="medium" /> <span className="font-bold">Resp:</span> <span className="ml-1">{vital.respiratoryRate}</span></div>
                <div className="flex items-center gap-1"><WeightIcon className="text-gray-400" fontSize="medium" /> <span className="font-bold">Weight:</span> <span className="ml-1">{vital.weight}</span></div>
                <div className="flex items-center gap-1"><HeightIcon className="text-gray-400" fontSize="medium" /> <span className="font-bold">Height:</span> <span className="ml-1">{vital.height}</span></div>
                <div className="flex items-center gap-1"><span className="font-bold">BMI:</span> <span className="ml-1">{vital.bmi}</span></div>
              </div>
              {vital.notes && (
                <div className="text-sm text-gray-600 mt-2">Notes: {vital.notes}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modern Add Button - smaller, left-aligned */}
      <div className="mt-8">
        <Button
          variant="contained"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow px-6 py-2 text-base font-semibold"
          onClick={handleOpen}
          style={{ minWidth: 0 }}
          startIcon={<AddIcon />}
        >
          Add Vital
        </Button>
      </div>

      {/* Alerts Modal */}
      <Dialog open={alertModalOpen} onClose={() => setAlertModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle className="font-bold text-yellow-700">Alerts</DialogTitle>
        <DialogContent>
          <ul className="list-disc pl-5 text-yellow-800">
            {currentAlerts.map((alert, idx) => (
              <li key={idx}>{alert}</li>
            ))}
          </ul>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAlertModalOpen(false)} color="primary">Close</Button>
        </DialogActions>
      </Dialog>

      {/* Add/Edit Dialog (only for adding/editing, not for viewing details) */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle className="font-bold text-blue-700">{editingVital ? 'Edit Vital Signs' : 'Add New Vital Signs'}</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Blood Pressure (systolic/diastolic)"
                  name="bloodPressure"
                  value={formData.bloodPressure}
                  onChange={handleChange}
                  placeholder="120/80"
                  margin="normal"
                  InputProps={{
                    startAdornment: getVitalIcon('bloodPressure')
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Heart Rate"
                  name="heartRate"
                  type="number"
                  value={formData.heartRate}
                  onChange={handleChange}
                  margin="normal"
                  InputProps={{
                    startAdornment: getVitalIcon('heartRate')
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Temperature (°F)"
                  name="temperature"
                  type="number"
                  value={formData.temperature}
                  onChange={handleChange}
                  margin="normal"
                  InputProps={{
                    startAdornment: getVitalIcon('temperature')
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Respiratory Rate"
                  name="respiratoryRate"
                  type="number"
                  value={formData.respiratoryRate}
                  onChange={handleChange}
                  margin="normal"
                  InputProps={{
                    startAdornment: getVitalIcon('respiratoryRate')
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="O2 Saturation (%)"
                  name="oxygenSaturation"
                  type="number"
                  value={formData.oxygenSaturation}
                  onChange={handleChange}
                  margin="normal"
                  InputProps={{
                    startAdornment: getVitalIcon('oxygenSaturation')
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Weight (kg)"
                  name="weight"
                  type="number"
                  value={formData.weight}
                  onChange={handleChange}
                  margin="normal"
                  InputProps={{
                    startAdornment: getVitalIcon('weight')
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Height (cm)"
                  name="height"
                  type="number"
                  value={formData.height}
                  onChange={handleChange}
                  margin="normal"
                  InputProps={{
                    startAdornment: getVitalIcon('height')
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="BMI"
                  name="bmi"
                  type="number"
                  value={formData.bmi}
                  onChange={handleChange}
                  margin="normal"
                  InputProps={{
                    startAdornment: getVitalIcon('bmi')
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Clinical Notes"
                  name="notes"
                  multiline
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  margin="normal"
                  placeholder="Add any clinical observations or notes..."
                />
              </Grid>
            </Grid>
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">Cancel</Button>
          <Button onClick={handleSubmit} color="primary" variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Vitals; 