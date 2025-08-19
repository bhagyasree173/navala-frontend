import apiService from '../../../services/api.service';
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
  MenuItem
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Vaccines as VaccineIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Business as ManufacturerIcon,
  QrCode as LotNumberIcon,
  Schedule as ScheduleIcon,
  Notes as NotesIcon,
  AccessTime as TimeIcon
} from '@mui/icons-material';
import { format } from 'date-fns';
import { useNotifications } from '../../../contexts/NotificationContext';

const Vaccinations = ({ userId }) => {
  const [vaccinations, setVaccinations] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingVaccination, setEditingVaccination] = useState(null);
  const [formData, setFormData] = useState({
    vaccineName: '',
    administeredDate: '',
    administeredBy: '',
    manufacturer: '',
    lotNumber: '',
    location: '',
    nextDoseDate: '',
    status: 'completed',
    notes: ''
  });
  const { addNotification } = useNotifications();

  useEffect(() => {
    fetchVaccinations();
  }, [userId]);

  const fetchVaccinations = async () => {
    try {
      const response = await apiService.getVaccinations(userId);
      setVaccinations(response);
    } catch (error) {
      console.error('Error fetching vaccinations:', error);
    }
  };

  const handleOpen = (vaccination = null) => {
    if (vaccination) {
      setEditingVaccination(vaccination);
      setFormData({
        vaccineName: vaccination.vaccineName,
        administeredDate: vaccination.administeredDate ? format(new Date(vaccination.administeredDate), 'yyyy-MM-dd') : '',
        administeredBy: vaccination.administeredBy,
        manufacturer: vaccination.manufacturer,
        lotNumber: vaccination.lotNumber,
        location: vaccination.location,
        nextDoseDate: vaccination.nextDoseDate ? format(new Date(vaccination.nextDoseDate), 'yyyy-MM-dd') : '',
        status: vaccination.status,
        notes: vaccination.notes || ''
      });
    } else {
      setEditingVaccination(null);
      setFormData({
        vaccineName: '',
        administeredDate: '',
        administeredBy: '',
        manufacturer: '',
        lotNumber: '',
        location: '',
        nextDoseDate: '',
        status: 'completed',
        notes: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingVaccination(null);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editingVaccination) {
        // Update existing vaccination
        const response = await apiService.updateVaccination(editingVaccination.id, formData);
        if (response) {
          setVaccinations(vaccinations.map(v => v.id === editingVaccination.id ? response : v));
        }
      } else {
        // Add new vaccination
        const response = await apiService.createVaccination({
          ...formData,
          user_id: userId
        });
        if (response) {
          setVaccinations([...vaccinations, response]);
          addNotification(`Vaccination added: ${formData.vaccineName} (${formData.status})`, 'info');
        }
      }
      handleClose();
      fetchVaccinations();
    } catch (error) {
      addNotification('Failed to save vaccination. Please try again.', 'error');
      console.error('Error saving vaccination:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this vaccination?')) {
      try {
        await apiService.deleteVaccination(id);
        setVaccinations(vaccinations.filter(v => v.id !== id));
      } catch (error) {
        console.error('Error deleting vaccination:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return { bg: 'rgba(34, 197, 94, 0.1)', text: '#16a34a', border: '#bbf7d0' };
      case 'scheduled':
        return { bg: 'rgba(59, 130, 246, 0.1)', text: '#2563eb', border: '#bfdbfe' };
      case 'missed':
        return { bg: 'rgba(239, 68, 68, 0.1)', text: '#dc2626', border: '#fecaca' };
      default:
        return { bg: 'rgba(107, 114, 128, 0.1)', text: '#6b7280', border: '#d1d5db' };
    }
  };

  return (
    <Box className="bg-white p-4">
      <Typography variant="h5" className="font-bold mb-4 flex items-center text-blue-700 text-2xl">
        Vaccination Records
      </Typography>
      <Typography variant="body2" className="mb-8 text-gray-600 text-base">Track your immunization history and schedule</Typography>

      {vaccinations.length === 0 ? (
        <div className="p-6 text-center text-gray-500 border border-gray-200 rounded text-lg">No vaccinations recorded yet.</div>
      ) : (
        <div className="flex flex-col gap-0">
          {vaccinations.map((vaccination) => {
            const statusColor = getStatusColor(vaccination.status);
            return (
              <div key={vaccination.id} className="py-6 px-2 border-b border-gray-200">
                <div className="flex flex-wrap items-center justify-between mb-3">
                  <div className="text-base text-gray-700 font-semibold flex items-center gap-2">
                    <VaccineIcon className="text-blue-600" fontSize="medium" />
                    <span className="text-blue-600 font-bold">{vaccination.vaccineName}</span>
                    <span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: statusColor.bg, color: statusColor.text, border: `1px solid ${statusColor.border}` }}>{vaccination.status}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconButton size="small" onClick={() => handleOpen(vaccination)}>
                      <span className="material-icons text-blue-600" style={{ fontSize: 20 }}>edit</span>
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDelete(vaccination.id)}>
                      <span className="material-icons text-red-500" style={{ fontSize: 20 }}>delete</span>
                    </IconButton>
                  </div>
                </div>
                <div className="flex flex-wrap gap-8 text-lg text-gray-800 mb-2 items-center">
                  <div className="flex items-center gap-1"><PersonIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Administered By:</span> <span className="ml-1">{vaccination.administeredBy || 'N/A'}</span></div>
                  <div className="flex items-center gap-1"><CalendarIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Date:</span> <span className="ml-1">{vaccination.administeredDate ? format(new Date(vaccination.administeredDate), 'MMM dd, yyyy') : 'N/A'}</span></div>
                  <div className="flex items-center gap-1"><ManufacturerIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Manufacturer:</span> <span className="ml-1">{vaccination.manufacturer || 'N/A'}</span></div>
                  <div className="flex items-center gap-1"><LotNumberIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Lot Number:</span> <span className="ml-1">{vaccination.lotNumber || 'N/A'}</span></div>
                  {vaccination.nextDoseDate && (
                    <div className="flex items-center gap-1"><ScheduleIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Next Dose Due:</span> <span className="ml-1">{format(new Date(vaccination.nextDoseDate), 'MMM dd, yyyy')}</span></div>
                  )}
                  {vaccination.location && (
                    <div className="flex items-center gap-1"><PersonIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Location:</span> <span className="ml-1">{vaccination.location}</span></div>
                  )}
                </div>
                {vaccination.notes && (
                  <div className="text-sm text-gray-600 mt-2 flex items-center gap-2"><NotesIcon className="text-gray-400" fontSize="small" /> Notes: {vaccination.notes}</div>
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
          Add Vaccination
        </Button>
      </div>

      {/* Add/Edit Dialog (only for adding/editing, not for viewing details) */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle className="font-bold text-blue-700">{editingVaccination ? 'Edit Vaccination' : 'Add New Vaccination'}</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <TextField
              fullWidth
              label="Vaccine Name"
              name="vaccineName"
              value={formData.vaccineName}
              onChange={handleChange}
              required
              margin="normal"
              InputProps={{
                startAdornment: <VaccineIcon sx={{ color: '#273171', mr: 1 }} />
              }}
            />
            <TextField
              fullWidth
              label="Date Administered"
              name="administeredDate"
              type="date"
              value={formData.administeredDate}
              onChange={handleChange}
              required
              margin="normal"
              InputLabelProps={{ shrink: true }}
              InputProps={{
                startAdornment: <CalendarIcon sx={{ color: '#273171', mr: 1 }} />
              }}
            />
            <TextField
              fullWidth
              label="Administered By"
              name="administeredBy"
              value={formData.administeredBy}
              onChange={handleChange}
              required
              margin="normal"
              InputProps={{
                startAdornment: <PersonIcon sx={{ color: '#273171', mr: 1 }} />
              }}
            />
            <TextField
              fullWidth
              label="Manufacturer"
              name="manufacturer"
              value={formData.manufacturer}
              onChange={handleChange}
              margin="normal"
              InputProps={{
                startAdornment: <ManufacturerIcon sx={{ color: '#273171', mr: 1 }} />
              }}
            />
            <TextField
              fullWidth
              label="Lot Number"
              name="lotNumber"
              value={formData.lotNumber}
              onChange={handleChange}
              margin="normal"
              InputProps={{
                startAdornment: <LotNumberIcon sx={{ color: '#273171', mr: 1 }} />
              }}
            />
            <TextField
              fullWidth
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              margin="normal"
              placeholder="e.g., Left arm, Right arm"
            />
            <TextField
              fullWidth
              label="Next Dose Date"
              name="nextDoseDate"
              type="date"
              value={formData.nextDoseDate}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
              InputProps={{
                startAdornment: <ScheduleIcon sx={{ color: '#273171', mr: 1 }} />
              }}
            />
            <FormControl fullWidth margin="normal" required>
              <InputLabel>Status</InputLabel>
              <Select
                name="status"
                value={formData.status}
                onChange={handleChange}
                label="Status"
              >
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="scheduled">Scheduled</MenuItem>
                <MenuItem value="missed">Missed</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Clinical Notes"
              name="notes"
              multiline
              rows={4}
              value={formData.notes}
              onChange={handleChange}
              margin="normal"
              placeholder="Add any clinical observations, side effects, or notes..."
              InputProps={{
                startAdornment: <NotesIcon sx={{ color: '#273171', mr: 1 }} />
              }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} sx={{ color: '#64748b' }}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {editingVaccination ? 'Update' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Vaccinations; 