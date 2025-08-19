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
  LocalHospital as HospitalIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  Notes as NotesIcon,
  AccessTime as TimeIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

const Diagnoses = ({ userId }) => {
  const [diagnoses, setDiagnoses] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingDiagnosis, setEditingDiagnosis] = useState(null);
  // In formData and form fields, use diagnosedBy and diagnosisDate
  const [formData, setFormData] = useState({
    condition: '',
    diagnosedBy: '',
    diagnosisDate: '',
    status: '',
    notes: ''
  });

  useEffect(() => {
    fetchDiagnoses();
  }, [userId]);

  const fetchDiagnoses = async () => {
    try {
      const response = await apiService.getDiagnoses(userId);
      setDiagnoses(response);
    } catch (error) {
      console.error('Error fetching diagnoses:', error);
    }
  };

  const handleOpen = (diagnosis = null) => {
    if (diagnosis) {
      setEditingDiagnosis(diagnosis);
      setFormData({
        condition: diagnosis.condition,
        diagnosedBy: diagnosis.diagnosedBy || '',
        diagnosisDate: diagnosis.diagnosisDate ? format(new Date(diagnosis.diagnosisDate), 'yyyy-MM-dd') : '',
        status: diagnosis.status,
        notes: diagnosis.notes || ''
      });
    } else {
      setEditingDiagnosis(null);
      setFormData({
        condition: '',
        diagnosedBy: '',
        diagnosisDate: '',
        status: '',
        notes: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingDiagnosis(null);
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
      if (editingDiagnosis) {
        await apiService.updateDiagnosis(editingDiagnosis.id, formData);
      } else {
        await apiService.createDiagnosis({
          ...formData,
          user_id: userId
        });
      }
      handleClose();
      fetchDiagnoses();
    } catch (error) {
      console.error('Error saving diagnosis:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this diagnosis?')) {
      try {
        await apiService.deleteDiagnosis(id);
        fetchDiagnoses();
      } catch (error) {
        console.error('Error deleting diagnosis:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return { bg: 'rgba(239, 68, 68, 0.1)', text: '#dc2626', border: '#fecaca' };
      case 'resolved':
        return { bg: 'rgba(34, 197, 94, 0.1)', text: '#16a34a', border: '#bbf7d0' };
      case 'chronic':
        return { bg: 'rgba(245, 158, 11, 0.1)', text: '#d97706', border: '#fed7aa' };
      case 'monitoring':
        return { bg: 'rgba(59, 130, 246, 0.1)', text: '#2563eb', border: '#bfdbfe' };
      default:
        return { bg: 'rgba(107, 114, 128, 0.1)', text: '#6b7280', border: '#d1d5db' };
    }
  };

  return (
    <Box className="bg-white p-4">
      <Typography variant="h5" className="font-bold mb-4 flex items-center text-blue-700 text-2xl">
        Diagnosis Records
      </Typography>
      <Typography variant="body2" className="mb-8 text-gray-600 text-base">Track your medical conditions and diagnoses</Typography>

      {diagnoses.length === 0 ? (
        <div className="p-6 text-center text-gray-500 border border-gray-200 rounded text-lg">No diagnoses recorded yet.</div>
      ) : (
        <div className="flex flex-col gap-0">
          {diagnoses.map((diagnosis) => {
            const statusColor = getStatusColor(diagnosis.status);
            return (
              <div key={diagnosis.id} className="py-6 px-2 border-b border-gray-200">
                <div className="flex flex-wrap items-center justify-between mb-3">
                  <div className="text-base text-gray-700 font-semibold flex items-center gap-2">
                    <HospitalIcon className="text-blue-600" fontSize="medium" />
                    <span className="text-blue-600 font-bold">{diagnosis.condition}</span>
                    <span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: statusColor.bg, color: statusColor.text, border: `1px solid ${statusColor.border}` }}>{diagnosis.status}</span>
                  </div>
                  <IconButton size="small" onClick={() => handleOpen(diagnosis)}>
                    <span className="material-icons text-blue-600" style={{ fontSize: 20 }}>edit</span>
                  </IconButton>
                </div>
                <div className="flex flex-wrap gap-8 text-lg text-gray-800 mb-2 items-center">
                  <div className="flex items-center gap-1"><PersonIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Diagnosed By:</span> <span className="ml-1">{diagnosis.diagnosedBy || 'N/A'}</span></div>
                  <div className="flex items-center gap-1"><CalendarIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Date:</span> <span className="ml-1">{diagnosis.diagnosisDate ? format(new Date(diagnosis.diagnosisDate), 'MMM dd, yyyy') : 'N/A'}</span></div>
                </div>
                {diagnosis.notes && (
                  <div className="text-sm text-gray-600 mt-2 flex items-center gap-2"><NotesIcon className="text-gray-400" fontSize="small" /> Notes: {diagnosis.notes}</div>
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
          Add Diagnosis
        </Button>
      </div>

      {/* Add/Edit Dialog (only for adding/editing, not for viewing details) */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle className="font-bold text-blue-700">{editingDiagnosis ? 'Edit Diagnosis' : 'Add New Diagnosis'}</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <TextField
              fullWidth
              label="Condition"
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Diagnosed By"
              name="diagnosedBy"
              value={formData.diagnosedBy}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Diagnosis Date"
              name="diagnosisDate"
              type="date"
              value={formData.diagnosisDate}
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
                <MenuItem value="resolved">Resolved</MenuItem>
                <MenuItem value="chronic">Chronic</MenuItem>
                <MenuItem value="monitoring">Monitoring</MenuItem>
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

export default Diagnoses; 