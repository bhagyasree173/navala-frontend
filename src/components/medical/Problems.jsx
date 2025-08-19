import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api.service';
import { useNotifications } from '../../contexts/NotificationContext';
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
  IconButton,
  MenuItem,
  Grid,
  Chip,
  Tooltip,
  Paper,
  FormControl,
  InputLabel,
  Select
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, ReportProblem as ProblemIcon, Notes as NotesIcon, CalendarToday as CalendarIcon, Warning as SeverityIcon } from '@mui/icons-material';
import { format } from 'date-fns';

const Problems = ({ userId }) => {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);
  const [formData, setFormData] = useState({
    problemName: '',
    description: '',
    status: 'active',
    onsetDate: '',
    severity: 'moderate',
    notes: ''
  });
  const { addNotification } = useNotifications();

  const severityColors = {
    mild: 'success',
    moderate: 'warning',
    severe: 'error'
  };

  const statusColors = {
    active: 'error',
    resolved: 'success',
    chronic: 'warning'
  };

  useEffect(() => {
    fetchProblems();
  }, [userId]);

  const fetchProblems = async () => {
    try {
      const response = await apiService.getProblems();
      setProblems(response);
    } catch (error) {
      console.error('Error fetching problems:', error);
    }
  };

  const handleOpen = (problem = null) => {
    if (problem) {
      setEditingProblem(problem);
      setFormData({
        problemName: problem.problemName,
        description: problem.description || '',
        status: problem.status,
        onsetDate: problem.onsetDate ? format(new Date(problem.onsetDate), 'yyyy-MM-dd') : '',
        severity: problem.severity,
        notes: problem.notes || ''
      });
    } else {
      setEditingProblem(null);
      setFormData({
        problemName: '',
        description: '',
        status: 'active',
        onsetDate: '',
        severity: 'moderate',
        notes: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingProblem(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProblem) {
        await apiService.updateProblem(editingProblem.id, formData);
      } else {
        await apiService.createProblem(formData);
        addNotification('New problem added!', 'info');
      }
      handleClose();
      fetchProblems();
    } catch (error) {
      console.error('Error saving problem:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this problem?')) {
      try {
        await apiService.deleteProblem(id);
        fetchProblems();
      } catch (error) {
        console.error('Error deleting problem:', error);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  return (
    <Box className="bg-white p-4">
      <Typography variant="h5" className="font-bold mb-4 flex items-center text-blue-700 text-2xl">
        Problem List
      </Typography>
      <Typography variant="body2" className="mb-8 text-gray-600 text-base">Track your ongoing and past medical problems</Typography>

      {problems.length === 0 ? (
        <div className="p-6 text-center text-gray-500 border border-gray-200 rounded text-lg">No problems recorded yet.</div>
      ) : (
        <div className="flex flex-col gap-0">
          {problems.map((problem) => {
            return (
              <div key={problem.id} className="py-6 px-2 border-b border-gray-200">
                <div className="flex flex-wrap items-center justify-between mb-3">
                  <div className="text-base text-gray-700 font-semibold flex items-center gap-2">
                    <ProblemIcon className="text-blue-600" fontSize="medium" />
                    <span className="text-blue-600 font-bold">{problem.problemName}</span>
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-red-100 text-red-700 border border-red-200">{problem.status}</span>
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-yellow-100 text-yellow-700 border border-yellow-200">{problem.severity}</span>
                  </div>
                  <IconButton size="small" onClick={() => handleOpen(problem)}>
                    <span className="material-icons text-blue-600" style={{ fontSize: 20 }}>edit</span>
                  </IconButton>
                </div>
                {problem.description && (
                  <div className="text-sm text-gray-600 mb-2">{problem.description}</div>
                )}
                <div className="flex flex-wrap gap-8 text-lg text-gray-800 mb-2 items-center">
                  {problem.onsetDate && <div className="flex items-center gap-1"><CalendarIcon className="text-blue-400" fontSize="medium" /> <span className="font-bold">Onset:</span> <span className="ml-1">{format(new Date(problem.onsetDate), 'MMM dd, yyyy')}</span></div>}
                </div>
                {problem.notes && (
                  <div className="text-sm text-gray-600 mt-2 flex items-center gap-2"><NotesIcon className="text-gray-400" fontSize="small" /> Notes: {problem.notes}</div>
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
          Add Problem
        </Button>
      </div>

      {/* Add/Edit Dialog (only for adding/editing, not for viewing details) */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle className="font-bold text-blue-700">{editingProblem ? 'Edit Problem' : 'Add New Problem'}</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <TextField
              fullWidth
              label="Problem Name"
              name="problemName"
              value={formData.problemName}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Onset Date"
              name="onsetDate"
              type="date"
              value={formData.onsetDate}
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
              </Select>
            </FormControl>
            <FormControl fullWidth margin="normal">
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

export default Problems; 