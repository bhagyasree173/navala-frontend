import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useNotifications } from '../../contexts/NotificationContext';
import apiService from '../../services/api.service';
import { useAuth } from '../../contexts/AuthContext';

const departments = [
  'General', 'Cardiology', 'Dermatology', 'Pediatrics', 'Dental', 'Orthopedics', 'Gynecology'
];

const BookAppointment = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const location = useLocation();
  const { user } = useAuth();

  const [clinics, setClinics] = useState([]);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [familyMembers, setFamilyMembers] = useState([]);
  const [bookingFor, setBookingFor] = useState('self');
  const [selectedFamilyId, setSelectedFamilyId] = useState('');
  const [bookingType, setBookingType] = useState('clinic'); // 'clinic' or 'provider'
  const [formData, setFormData] = useState({
    patientName: '',
    clinicId: '',
    providerId: '',
    department: '',
    date: '',
    time: '',
    reason: '',
  });

  // Get clinicId/providerId from query param (for direct booking)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const clinicId = params.get('clinicId') || '';
    const providerId = params.get('providerId') || '';
    if (clinicId) {
      setBookingType('clinic');
      setFormData((prev) => ({ ...prev, clinicId, providerId: '' }));
    } else if (providerId) {
      setBookingType('provider');
      setFormData((prev) => ({ ...prev, providerId, clinicId: '' }));
    }
  }, [location.search]);

  // Fetch clinics and providers for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [clinicList, providerList] = await Promise.all([
          apiService.getAllClinics(),
          apiService.getAllProviders(),
        ]);
        setClinics(Array.isArray(clinicList) ? clinicList : []);
        setProviders(Array.isArray(providerList) ? providerList : []);
      } catch (err) {
        setError('Failed to load clinics or providers.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Fetch family members on mount
  useEffect(() => {
    const fetchFamily = async () => {
      try {
        const data = await apiService.getFamilyMembers();
        setFamilyMembers(Array.isArray(data) ? data : []);
      } catch (e) {
        setFamilyMembers([]);
      }
    };
    fetchFamily();
  }, []);

  // Update patientName when bookingFor or selectedFamilyId changes
  useEffect(() => {
    if (bookingFor === 'self') {
      setFormData((prev) => ({ ...prev, patientName: user?.name || user?.firstName || '' }));
    } else {
      const fam = familyMembers.find(fm => String(fm.id) === String(selectedFamilyId));
      setFormData((prev) => ({ ...prev, patientName: fam ? fam.name : '' }));
    }
  }, [bookingFor, selectedFamilyId, familyMembers, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate required fields based on booking type
    if (!formData.patientName || !formData.department || !formData.date || !formData.time || !formData.reason ||
      (bookingType === 'clinic' && !formData.clinicId) ||
      (bookingType === 'provider' && !formData.providerId)) {
      toast.error("Please complete all required fields");
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      const payload = {
        patientName: formData.patientName,
        department: formData.department,
        date: formData.date,
        time: formData.time,
        reason: formData.reason,
      };
      if (bookingType === 'clinic') payload.clinicId = formData.clinicId;
      if (bookingType === 'provider') payload.providerId = formData.providerId;
      await apiService.createAppointment(payload);
      toast.success("Appointment requested successfully!");
      addNotification('Appointment requested successfully!', 'success');
      navigate('/appointments');
    } catch (err) {
      setError('Failed to request appointment.');
      toast.error('Failed to request appointment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-6 bg-blue-600 text-white relative">
          <h1 className="text-2xl font-bold">Book an Appointment</h1>
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Close"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-200"
          >
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Booking Type Toggle */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Booking Type</label>
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="bookingType"
                  value="clinic"
                  checked={bookingType === 'clinic'}
                  onChange={() => setBookingType('clinic')}
                  className="form-radio"
                />
                <span className="ml-2">Clinic</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="bookingType"
                  value="provider"
                  checked={bookingType === 'provider'}
                  onChange={() => setBookingType('provider')}
                  className="form-radio"
                />
                <span className="ml-2">Provider</span>
              </label>
            </div>
          </div>
          {/* Booking For (Self/Family) */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Booking For</label>
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="bookingFor"
                  value="self"
                  checked={bookingFor === 'self'}
                  onChange={() => setBookingFor('self')}
                  className="form-radio"
                />
                <span className="ml-2">Self</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="bookingFor"
                  value="family"
                  checked={bookingFor === 'family'}
                  onChange={() => setBookingFor('family')}
                  className="form-radio"
                />
                <span className="ml-2">Family Member</span>
              </label>
            </div>
            {bookingFor === 'family' && (
              <select
                className="mt-2 w-full border border-gray-300 rounded px-3 py-2"
                value={selectedFamilyId}
                onChange={e => setSelectedFamilyId(e.target.value)}
              >
                <option value="">Select family member…</option>
                {familyMembers.map(fm => (
                  <option key={fm.id} value={fm.id}>{fm.name} ({fm.relation})</option>
                ))}
              </select>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Patient Name *</label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              required
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>
          {/* Clinic or Provider Select */}
          {bookingType === 'clinic' && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Select Clinic *</label>
              <select
                name="clinicId"
                value={formData.clinicId}
                onChange={handleChange}
                required={bookingType === 'clinic'}
                className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option value="">Choose…</option>
                {clinics.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} • {c.location}
                  </option>
                ))}
              </select>
            </div>
          )}
          {bookingType === 'provider' && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Select Provider *</label>
              <select
                name="providerId"
                value={formData.providerId}
                onChange={handleChange}
                required={bookingType === 'provider'}
                className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option value="">Choose…</option>
                {providers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} • {p.specialty || ''}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700">Department *</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="">Choose…</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Date *</label>
              <input
                type="date"
                name="date"
                min={today}
                value={formData.date}
                onChange={handleChange}
                required
                className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Time *</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Reason for Visit *</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              required
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-6 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold"
          >
            {isSubmitting ? 'Requesting...' : 'Request Appointment'}
          </button>
          {error && <div className="text-red-600 mt-2">{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;
