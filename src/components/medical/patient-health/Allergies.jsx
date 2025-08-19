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
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
  Paper
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Warning as WarningIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Notes as NotesIcon,
  AccessTime as TimeIcon,
  LocalHospital as HospitalIcon
} from '@mui/icons-material';
import { format } from 'date-fns';
import { useNotifications } from '../../../contexts/NotificationContext';

const Allergies = ({ userId }) => {
  const [allergies, setAllergies] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingAllergy, setEditingAllergy] = useState(null);
  // In formData and form fields, use diagnosed_by and diagnosed_at
  const [formData, setFormData] = useState({
    allergen: '',
    reaction: '',
    severity: '',
    diagnosed_by: '',
    diagnosed_at: '',
    notes: ''
  });

  // Add state for alert modal and selected alerts
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [currentAlerts, setCurrentAlerts] = useState([]);

  const { addNotification } = useNotifications();

  useEffect(() => {
    fetchAllergies();
  }, [userId]);

  const fetchAllergies = async () => {
    try {
      const response = await apiService.getAllergies(userId);
      setAllergies(response);
    } catch (error) {
      console.error('Error fetching allergies:', error);
    }
  };

  const handleOpen = (allergy = null) => {
    if (allergy) {
      setEditingAllergy(allergy);
      setFormData({
        allergen: allergy.allergen,
        reaction: allergy.reaction,
        severity: allergy.severity,
        diagnosed_by: allergy.diagnosed_by || '',
        diagnosed_at: allergy.diagnosedAt ? format(new Date(allergy.diagnosedAt), 'yyyy-MM-dd') : '',
        notes: allergy.notes || ''
      });
    } else {
      setEditingAllergy(null);
      setFormData({
        allergen: '',
        reaction: '',
        severity: '',
        diagnosed_by: '',
        diagnosed_at: '',
        notes: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingAllergy(null);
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
      if (editingAllergy) {
        await apiService.updateAllergy(editingAllergy.id, formData);
      } else {
        await apiService.createAllergy({
          ...formData,
          user_id: userId
        });
        addNotification(`Allergy added: ${formData.allergen} (${formData.severity})`, 'info');
      }
      handleClose();
      fetchAllergies();
    } catch (error) {
      addNotification('Failed to save allergy. Please try again.', 'error');
      console.error('Error saving allergy:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this allergy?')) {
      try {
        await apiService.deleteAllergy(id);
        fetchAllergies();
      } catch (error) {
        console.error('Error deleting allergy:', error);
      }
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'mild':
        return { bg: 'rgba(34, 197, 94, 0.1)', text: '#16a34a', border: '#bbf7d0' };
      case 'moderate':
        return { bg: 'rgba(245, 158, 11, 0.1)', text: '#d97706', border: '#fed7aa' };
      case 'severe':
        return { bg: 'rgba(239, 68, 68, 0.1)', text: '#dc2626', border: '#fecaca' };
      case 'life-threatening':
        return { bg: 'rgba(127, 29, 29, 0.1)', text: '#991b1b', border: '#fecaca' };
      default:
        return { bg: 'rgba(107, 114, 128, 0.1)', text: '#6b7280', border: '#d1d5db' };
    }
  };

  return (
    <Box className="bg-white p-4">
      <Typography variant="h5" className="font-bold mb-4 flex items-center text-blue-700 text-2xl">
        Allergy Records
      </Typography>
      <Typography variant="body2" className="mb-8 text-gray-600 text-base">Track your allergies and adverse reactions</Typography>

      {allergies.length === 0 ? (
        <div className="p-6 text-center text-gray-500 border border-gray-200 rounded text-lg">No allergies recorded yet.</div>
      ) : (
        <div className="flex flex-col gap-0">
          {allergies.map((allergy) => {
            const severityColor = getSeverityColor(allergy.severity);
            const isAlert = allergy.severity === 'severe' || allergy.severity === 'life-threatening';
            return (
              <div key={allergy.id} className="py-6 px-2 border-b border-gray-200">
                <div className="flex flex-wrap items-center justify-between mb-3">
                  <div className="text-base text-gray-700 font-semibold flex items-center gap-2">
                    <WarningIcon className="text-yellow-600" fontSize="medium" />
                    <span className="text-blue-600 font-bold">{allergy.allergen}</span>
                    <span className="text-xs text-gray-400">{allergy.reaction}</span>
                    <span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: severityColor.bg, color: severityColor.text, border: `1px solid ${severityColor.border}` }}>{allergy.severity}</span>
                    {isAlert && (
                      <>
                        <IconButton size="small" onClick={() => { setCurrentAlerts([`Severe allergy: ${allergy.allergen} (${allergy.severity})`]); setAlertModalOpen(true); }}>
                          <span className="material-icons text-yellow-700" style={{ fontSize: 20 }}>warning</span>
                        </IconButton>
                      </>
                    )}
                  </div>
                  <IconButton size="small" onClick={() => handleOpen(allergy)}>
                    <span className="material-icons text-blue-600" style={{ fontSize: 20 }}>edit</span>
                  </IconButton>
                </div>
                <div className="flex flex-wrap gap-8 text-lg text-gray-800 mb-2 items-center">
                  <div className="flex items-center gap-1"><PersonIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Diagnosed By:</span> <span className="ml-1">{allergy.diagnosed_by || 'N/A'}</span></div>
                  <div className="flex items-center gap-1"><CalendarIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Date:</span> <span className="ml-1">{allergy.diagnosedAt ? format(new Date(allergy.diagnosedAt), 'MMM dd, yyyy') : 'N/A'}</span></div>
                </div>
                {allergy.notes && (
                  <div className="text-sm text-gray-600 mt-2 flex items-center gap-2"><NotesIcon className="text-gray-400" fontSize="small" /> Notes: {allergy.notes}</div>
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
          Add Allergy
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
        <DialogTitle className="font-bold text-blue-700">{editingAllergy ? 'Edit Allergy' : 'Add New Allergy'}</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <TextField
              fullWidth
              label="Allergen"
              name="allergen"
              value={formData.allergen}
              onChange={handleChange}
              required
              margin="normal"
              InputProps={{
                startAdornment: <WarningIcon sx={{ color: '#273171', mr: 1 }} />
              }}
            />
            <TextField
              fullWidth
              label="Reaction"
              name="reaction"
              value={formData.reaction}
              onChange={handleChange}
              margin="normal"
              placeholder="e.g., Rash, Swelling, Difficulty breathing"
            />
            <FormControl fullWidth margin="normal" required>
              <InputLabel>Severity</InputLabel>
              <Select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                label="Severity"
              >
                <MenuItem value="mild">Mild</MenuItem>
                <MenuItem value="moderate">Moderate</MenuItem>
                <MenuItem value="severe">Severe</MenuItem>
                <MenuItem value="life-threatening">Life-threatening</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Diagnosed By"
              name="diagnosed_by"
              value={formData.diagnosed_by}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Diagnosis Date"
              name="diagnosed_at"
              type="date"
              value={formData.diagnosed_at}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              label="Clinical Notes"
              name="notes"
              multiline
              rows={4}
              value={formData.notes}
              onChange={handleChange}
              margin="normal"
              placeholder="Add any clinical observations, symptoms, or notes..."
              InputProps={{
                startAdornment: <NotesIcon sx={{ color: '#273171', mr: 1 }} />
              }}
            />
            <DialogActions>
              <Button onClick={handleClose} color="primary">Cancel</Button>
              <Button onClick={handleSubmit} color="primary" variant="contained">Save</Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Allergies; 