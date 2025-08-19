import apiService from '../../services/api.service';
import React, { useState, useEffect } from 'react';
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
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Medication as MedicationIcon,
  Schedule as ScheduleIcon,
  Person as PersonIcon,
  Notes as NotesIcon,
  AccessTime as TimeIcon,
  LocalPharmacy as PharmacyIcon,
  CalendarToday as CalendarIcon
} from '@mui/icons-material';
import { format } from 'date-fns';
import { useNotifications } from '../../contexts/NotificationContext';

const Medications = ({ userId }) => {
  const [medications, setMedications] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingMedication, setEditingMedication] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    route: 'oral',
    startDate: '',
    endDate: '',
    status: 'active',
    notes: '',
    prescribedBy: ''
  });
  const { addNotification } = useNotifications();

  useEffect(() => {
    if (userId) {
      fetchMedications();
    }
  }, [userId]);

  const fetchMedications = async () => {
    try {
      const response = await apiService.getMedications(userId);
      setMedications(response);
    } catch (error) {
      console.error('Error fetching medications:', error);
    }
  };

  const handleOpen = (medication = null) => {
    if (medication) {
      setEditingMedication(medication);
      setFormData({
        name: medication.name,
        dosage: medication.dosage,
        frequency: medication.frequency,
        route: medication.route,
        startDate: medication.startDate ? format(new Date(medication.startDate), 'yyyy-MM-dd') : '',
        endDate: medication.endDate ? format(new Date(medication.endDate), 'yyyy-MM-dd') : '',
        status: medication.status,
        notes: medication.notes || '',
        prescribedBy: medication.prescribedBy || ''
      });
    } else {
      setEditingMedication(null);
      setFormData({
        name: '',
        dosage: '',
        frequency: '',
        route: 'oral',
        startDate: '',
        endDate: '',
        status: 'active',
        notes: '',
        prescribedBy: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingMedication(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingMedication) {
        await apiService.updateMedication(editingMedication.id, { ...formData, user_id: userId });
      } else {
        await apiService.createMedication({ ...formData, user_id: userId });
        addNotification('New medication added!', 'info');
      }
      handleClose();
      fetchMedications();
    } catch (error) {
      console.error('Error creating medication:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this medication?')) {
      try {
        await apiService.deleteMedication(id);
        fetchMedications();
      } catch (error) {
        console.error('Error deleting medication:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return { bg: 'rgba(34, 197, 94, 0.1)', text: '#16a34a', border: '#bbf7d0' };
      case 'discontinued':
        return { bg: 'rgba(239, 68, 68, 0.1)', text: '#dc2626', border: '#fecaca' };
      case 'completed':
        return { bg: 'rgba(59, 130, 246, 0.1)', text: '#2563eb', border: '#bfdbfe' };
      default:
        return { bg: 'rgba(107, 114, 128, 0.1)', text: '#6b7280', border: '#d1d5db' };
    }
  };

  const getRouteIcon = (route) => {
    switch (route) {
      case 'oral':
        return <MedicationIcon sx={{ color: '#273171', fontSize: 24 }} />;
      case 'injection':
        return <MedicationIcon sx={{ color: '#273171', fontSize: 24 }} />;
      case 'topical':
        return <MedicationIcon sx={{ color: '#273171', fontSize: 24 }} />;
      case 'inhalation':
        return <MedicationIcon sx={{ color: '#273171', fontSize: 24 }} />;
      default:
        return <MedicationIcon sx={{ color: '#273171', fontSize: 24 }} />;
    }
  };

  return (
    <Box className="bg-white p-4">
      <Typography variant="h5" className="font-bold mb-4 flex items-center text-blue-700 text-2xl">
        Medication Records
      </Typography>
      <Typography variant="body2" className="mb-8 text-gray-600 text-base">Track your current and past medications</Typography>

      {medications.length === 0 ? (
        <div className="p-6 text-center text-gray-500 border border-gray-200 rounded text-lg">No medications recorded yet.</div>
      ) : (
        <div className="flex flex-col gap-0">
          {medications.map((medication) => {
            const statusColor = getStatusColor(medication.status);
            return (
              <div key={medication.id} className="py-6 px-2 border-b border-gray-200">
                <div className="flex flex-wrap items-center justify-between mb-3">
                  <div className="text-base text-gray-700 font-semibold flex items-center gap-2">
                    {getRouteIcon(medication.route)}
                    <span className="text-blue-600 font-bold">{medication.name}</span>
                    <span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: statusColor.bg, color: statusColor.text, border: `1px solid ${statusColor.text}` }}>{medication.status}</span>
                  </div>
                  <IconButton size="small" onClick={() => handleOpen(medication)}>
                    <span className="material-icons text-blue-600" style={{ fontSize: 20 }}>edit</span>
                  </IconButton>
                </div>
                <div className="flex flex-wrap gap-8 text-lg text-gray-800 mb-2 items-center">
                  <div className="flex items-center gap-1"><ScheduleIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Dosage:</span> <span className="ml-1">{medication.dosage}</span></div>
                  <div className="flex items-center gap-1"><TimeIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Frequency:</span> <span className="ml-1">{medication.frequency}</span></div>
                  <div className="flex items-center gap-1"><PersonIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Prescribed By:</span> <span className="ml-1">{medication.prescribedBy || 'N/A'}</span></div>
                  <div className="flex items-center gap-1"><CalendarIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Start Date:</span> <span className="ml-1">{medication.startDate ? format(new Date(medication.startDate), 'MMM dd, yyyy') : 'N/A'}</span></div>
                  {medication.endDate && <div className="flex items-center gap-1"><CalendarIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">End Date:</span> <span className="ml-1">{format(new Date(medication.endDate), 'MMM dd, yyyy')}</span></div>}
                </div>
                {medication.notes && (
                  <div className="text-sm text-gray-600 mt-2 flex items-center gap-2"><NotesIcon className="text-gray-400" fontSize="small" /> Notes: {medication.notes}</div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modern Add Button - smaller, left-aligned */}
      <div className="mt-8">
        <Button
          variant="contained"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow px-6 py-2 text-base font-semibold"
          onClick={() => handleOpen()}
          style={{ minWidth: 0 }}
          startIcon={<AddIcon />}
        >
          Add Medication
        </Button>
      </div>

      {/* Add/Edit Dialog (only for adding/editing, not for viewing details) */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle className="font-bold text-blue-700">{editingMedication ? 'Edit Medication' : 'Add New Medication'}</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Dosage"
              name="dosage"
              value={formData.dosage}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Frequency"
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Route"
              name="route"
              value={formData.route}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Prescribed By"
              name="prescribedBy"
              value={formData.prescribedBy}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Start Date"
              name="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              label="End Date"
              name="endDate"
              type="date"
              value={formData.endDate}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Status</InputLabel>
              <Select
                name="status"
                value={formData.status}
                onChange={handleChange}
                label="Status"
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="discontinued">Discontinued</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              margin="normal"
              multiline
              minRows={2}
            />
            <DialogActions>
              <Button onClick={handleClose} color="primary">Cancel</Button>
              <Button type="submit" color="primary" variant="contained">Save</Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Medications; 