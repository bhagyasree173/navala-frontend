import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Warning as WarningIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Description as NotesIcon
} from '@mui/icons-material';
import { format } from 'date-fns';
import apiService from '../../../services/api.service';

const Problems = () => {
  const [problems, setProblems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    diagnosedBy: '',
    diagnosisDate: '',
    status: '',
    notes: ''
  });

  useEffect(() => {
    fetchProblems();
  }, []);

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
        name: problem.name,
        diagnosedBy: problem.diagnosedBy,
        diagnosisDate: problem.diagnosisDate,
        status: problem.status,
        notes: problem.notes || ''
      });
    } else {
      setEditingProblem(null);
      setFormData({
        name: '',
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
    setEditingProblem(null);
    setFormData({
      name: '',
      diagnosedBy: '',
      diagnosisDate: '',
      status: '',
      notes: ''
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editingProblem) {
        // Update existing problem
        const response = await apiService.updateProblem(editingProblem.id, formData);
        if (response) {
          setProblems(problems.map(p => p.id === editingProblem.id ? response : p));
        }
      } else {
        // Add new problem
        const response = await apiService.createProblem(formData);
        if (response) {
          setProblems([...problems, response]);
        }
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
        setProblems(problems.filter(p => p.id !== id));
      } catch (error) {
        console.error('Error deleting problem:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return { bg: 'rgba(46, 125, 50, 0.1)', text: '#2e7d32' };
      case 'resolved':
        return { bg: 'rgba(25, 118, 210, 0.1)', text: '#1976d2' };
      case 'chronic':
        return { bg: 'rgba(237, 108, 2, 0.1)', text: '#ed6c02' };
      default:
        return { bg: 'rgba(0, 0, 0, 0.08)', text: '#000000' };
    }
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: '#1976d2' }}>
          Problems
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
          sx={{ 
            textTransform: 'none',
            bgcolor: '#1976d2',
            '&:hover': {
              bgcolor: '#1565c0'
            }
          }}
        >
          Add Problem
        </Button>
      </Box>

      <Grid container spacing={3}>
        {problems.map((problem) => (
          <Grid item xs={12} key={problem.id}>
            <Card 
              elevation={1} 
              sx={{ 
                borderRadius: 2,
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }
              }}
            >
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Box>
                    <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                      {format(new Date(problem.createdAt), 'MMM dd, yyyy HH:mm')}
                    </Typography>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2' }}>
                      {problem.name}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Chip
                      label={problem.status}
                      sx={{
                        bgcolor: getStatusColor(problem.status).bg,
                        color: getStatusColor(problem.status).text,
                        fontWeight: 500,
                        textTransform: 'capitalize'
                      }}
                    />
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={() => handleOpen(problem)} sx={{ color: '#1976d2' }}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" onClick={() => handleDelete(problem.id)} sx={{ color: '#d32f2f' }}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ 
                      p: 2, 
                      bgcolor: 'rgba(25, 118, 210, 0.1)', 
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}>
                      <PersonIcon sx={{ color: '#1976d2' }} />
                      <Box>
                        <Typography variant="body2" color="textSecondary" gutterBottom>Diagnosed By</Typography>
                        <Typography variant="body1" sx={{ color: '#1976d2' }}>{problem.diagnosedBy}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ 
                      p: 2, 
                      bgcolor: 'rgba(25, 118, 210, 0.1)', 
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}>
                      <CalendarIcon sx={{ color: '#1976d2' }} />
                      <Box>
                        <Typography variant="body2" color="textSecondary" gutterBottom>Diagnosis Date</Typography>
                        <Typography variant="body1" sx={{ color: '#1976d2' }}>
                          {problem.diagnosisDate ? format(new Date(problem.diagnosisDate), 'MMM dd, yyyy') : 'N/A'}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
                {problem.notes && (
                  <Box mt={3} sx={{ 
                    p: 2, 
                    bgcolor: 'rgba(0, 0, 0, 0.03)', 
                    borderRadius: 2,
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    display: 'flex',
                    gap: 1
                  }}>
                    <NotesIcon sx={{ color: '#666' }} />
                    <Box>
                      <Typography variant="body2" color="textSecondary" gutterBottom>Notes</Typography>
                      <Typography variant="body2">{problem.notes}</Typography>
                    </Box>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ 
          bgcolor: '#1976d2', 
          color: 'white',
          '& .MuiTypography-root': { fontWeight: 600 }
        }}>
          {editingProblem ? 'Edit Problem' : 'Add Problem'}
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Problem Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  margin="normal"
                  required
                  InputProps={{
                    startAdornment: <WarningIcon sx={{ color: '#1976d2', mr: 1 }} />
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Diagnosed By"
                  name="diagnosedBy"
                  value={formData.diagnosedBy}
                  onChange={handleChange}
                  margin="normal"
                  required
                  InputProps={{
                    startAdornment: <PersonIcon sx={{ color: '#1976d2', mr: 1 }} />
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Diagnosis Date"
                  name="diagnosisDate"
                  type="date"
                  value={formData.diagnosisDate}
                  onChange={handleChange}
                  margin="normal"
                  required
                  InputLabelProps={{ shrink: true }}
                  InputProps={{
                    startAdornment: <CalendarIcon sx={{ color: '#1976d2', mr: 1 }} />
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Status</InputLabel>
                  <Select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    label="Status"
                    required
                  >
                    <MenuItem value="active">Active</MenuItem>
                    <MenuItem value="resolved">Resolved</MenuItem>
                    <MenuItem value="chronic">Chronic</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notes"
                  name="notes"
                  multiline
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  margin="normal"
                  InputProps={{
                    startAdornment: <NotesIcon sx={{ color: '#666', mr: 1, mt: 2 }} />
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            color="primary"
            sx={{ 
              bgcolor: '#1976d2',
              '&:hover': {
                bgcolor: '#1565c0'
              }
            }}
          >
            {editingProblem ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Problems; 