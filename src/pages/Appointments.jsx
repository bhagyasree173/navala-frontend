import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiUser, FiMapPin, FiFileText, FiEdit, FiEye, FiX, FiClock, FiPlus, FiActivity, FiHome, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';
import apiService from '../services/api.service';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';

const AppointmentModal = ({ appointment, onClose, onEdit, onCancel, onReschedule }) => {
  if (!appointment) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl w-full max-w-lg p-6 relative shadow-xl">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-xl font-semibold text-blue-900 mb-4">Appointment Details</h2>
        <div className="space-y-2 text-sm text-gray-700">
          <p><strong>Appointment Type:</strong> {appointment.type || appointment.reason}</p>
          <p><strong>Visit Type:</strong> {appointment.mode || appointment.status}</p>
          {appointment.Clinic?.name && <p><strong>Clinic Name:</strong> {appointment.Clinic.name}</p>}
          {appointment.Provider?.name && <p><strong>Provider Name:</strong> {appointment.Provider.name}</p>}
          <p><strong>Reason:</strong> {appointment.reason}</p>
          <p><strong>Date:</strong> {appointment.date}</p>
          <p><strong>Time:</strong> {appointment.time}</p>
          <p><strong>Status:</strong> {appointment.status || 'N/A'}</p>
        </div>
        <div className="flex justify-end space-x-3 mt-6">
          {appointment.status === 'upcoming' && (
            <>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm" onClick={onEdit}>
                <FiEdit /> Edit
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm" onClick={onCancel}>
                <FiX /> Cancel
              </button>
            </>
          )}
          {appointment.status === 'completed' && (
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm" onClick={onReschedule}>
              <FiEdit /> Reschedule
            </button>
          )}
          {appointment.status === 'requested' && (
            <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm" onClick={onCancel}>
              <FiX /> Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Edit Modal
const EditAppointmentModal = ({ appointment, onClose, onSave }) => {
  const [form, setForm] = useState({
    date: appointment.date,
    time: appointment.time,
    reason: appointment.reason,
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    await onSave({ ...appointment, ...form });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl w-full max-w-md p-6 relative shadow-xl">
        <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-800" onClick={onClose}>✕</button>
        <h2 className="text-xl font-semibold text-blue-900 mb-4">Edit Appointment</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Time</label>
            <input type="time" name="time" value={form.time} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Reason</label>
            <input type="text" name="reason" value={form.reason} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60">{saving ? 'Saving...' : 'Save'}</button>
        </div>
      </div>
    </div>
  );
};

// Reschedule Modal
const RescheduleAppointmentModal = ({ appointment, onClose, onReschedule }) => {
  const [form, setForm] = useState({
    date: appointment.date,
    time: appointment.time,
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleReschedule = async () => {
    setSaving(true);
    await onReschedule({ ...appointment, ...form });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl w-full max-w-md p-6 relative shadow-xl">
        <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-800" onClick={onClose}>✕</button>
        <h2 className="text-xl font-semibold text-blue-900 mb-4">Reschedule Appointment</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Time</label>
            <input type="time" name="time" value={form.time} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200">Cancel</button>
          <button onClick={handleReschedule} disabled={saving} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700 disabled:opacity-60">{saving ? 'Rescheduling...' : 'Reschedule'}</button>
        </div>
      </div>
    </div>
  );
};

const AppointmentPage = () => {
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [editAppointment, setEditAppointment] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rescheduleAppointment, setRescheduleAppointment] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState(null);
  const [showEditConfirmModal, setShowEditConfirmModal] = useState(false);
  const [pendingEdit, setPendingEdit] = useState(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!user?.id) return;
      setLoading(true);
      setError(null);
      try {
        const data = await apiService.getUserAppointments(user.id);
        setAppointments(data || []);
      } catch (err) {
        setError('Failed to fetch appointments.');
      } finally {
        setLoading(false);
      }
    };
    if (!authLoading && user?.id) {
      fetchAppointments();
    }
  }, [user, authLoading]);

  // Split appointments by status
  const tabData = {
    upcoming: appointments.filter(a => a.status && a.status.trim().toLowerCase() === 'upcoming'),
    completed: appointments.filter(a => a.status && a.status.trim().toLowerCase() === 'completed'),
    cancelled: appointments.filter(a => a.status && a.status.trim().toLowerCase() === 'cancelled'),
    requested: appointments.filter(a => a.status && a.status.trim().toLowerCase() === 'requested'),
  };

  // Debug: Log appointments to verify all are present
  console.log('Appointments:', appointments);
  console.log('Requested tab:', tabData.requested);

  if (authLoading || loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }  
  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>;
  }

  // Cancel handler (opens modal)
  const handleCancel = (appointment) => {
    setAppointmentToDelete(appointment);
    setShowDeleteModal(true);
  };

  // Confirm delete handler
  const confirmDelete = async () => {
    if (!appointmentToDelete) return;
    try {
      // await apiService.deleteAppointment(appointmentToDelete.id);
      setAppointments((prev) => prev.map(a => a.id === appointmentToDelete.id ? { ...a, status: 'cancelled' } : a));
      setShowDeleteModal(false);
      setAppointmentToDelete(null);
      // Optionally show a toast here
      if (window.toast) window.toast.success('Appointment cancelled successfully!');
    } catch (e) {
      setShowDeleteModal(false);
      setAppointmentToDelete(null);
      if (window.toast) window.toast.error('Failed to cancel appointment.');
    }
  };

  // Edit save handler (opens confirmation modal)
  const handleEditSaveRequest = (updated) => {
    setPendingEdit(updated);
    setShowEditConfirmModal(true);
  };
  // Confirm edit handler
  const confirmEditSave = async () => {
    if (!pendingEdit) return;
    try {
      await apiService.updateAppointment(pendingEdit.id, {
        date: pendingEdit.date,
        time: pendingEdit.time,
        reason: pendingEdit.reason,
      });
      setAppointments((prev) => prev.map(a => a.id === pendingEdit.id ? { ...a, ...pendingEdit } : a));
      setEditAppointment(null);
      setShowEditConfirmModal(false);
      setPendingEdit(null);
      if (window.toast) window.toast.success('Appointment updated successfully!');
    } catch (e) {
      setShowEditConfirmModal(false);
      setPendingEdit(null);
      if (window.toast) window.toast.error('Failed to update appointment.');
    }
  };

  // Reschedule save handler
  const handleRescheduleSave = async (updated) => {
    try {
      // 1. Mark the old appointment as 'completed'
      setAppointments((prev) => prev.map(a => a.id === updated.id ? { ...a, status: 'completed' } : a));

      // 2. Create a new appointment with the new date/time and same details, status 'requested'
      const newAppointmentData = {
        patientName: updated.patientName,
        department: updated.department,
        date: updated.date,
        time: updated.time,
        reason: updated.reason,
        clinicId: updated.clinicId,
        providerId: updated.providerId,
        status: 'requested',
        Clinic: updated.Clinic,
        Provider: updated.Provider,
      };
      setAppointments((prev) => [
        ...prev,
        {
          ...newAppointmentData,
          id: Math.max(...prev.map(a => a.id)) + 1, // fake new id
        }
      ]);
      setRescheduleAppointment(null);
    } catch (e) {
      alert('Failed to reschedule appointment.');
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-100 to-blue-50 py-6 sm:py-8 px-2 sm:px-4 ">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-xl sm:text-3xl font-bold text-blue-900">Appointments</h1>
          <Link to="/providers">
            <button className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm sm:text-base">
              <FiPlus /> Book Appointment
            </button>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['upcoming', 'completed', 'cancelled', 'requested'].map((tab) => (
            <button
              key={tab}
              className={`px-3 sm:px-4 py-2 rounded-full font-semibold capitalize transition text-xs sm:text-base ${
                activeTab === tab ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 border border-blue-300'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Appointment List */}
        <div className="space-y-4">
          {tabData[activeTab].length === 0 ? (
            <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500 text-base">No appointments found.</div>
          ) : (
            tabData[activeTab].map((appointment) => (
              <div key={appointment.id} className={`relative bg-white rounded-xl shadow-lg flex flex-col sm:flex-row justify-between items-stretch w-full overflow-hidden transition-transform duration-200 hover:scale-[1.01] border-l-8 ${
                appointment.status === 'upcoming' ? 'border-blue-500' :
                appointment.status === 'completed' ? 'border-green-500' :
                appointment.status === 'cancelled' ? 'border-red-500' :
                appointment.status === 'requested' ? 'border-yellow-500' :
                'border-gray-300'
              }`}
                style={{ minHeight: '120px', marginBottom: '0.5rem' }}
              >
                {/* Left: Main Info */}
                <div className="flex-1 p-5 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-4 mb-2">
                    <span className="flex items-center gap-3 text-lg font-bold text-blue-900">
                      <span className="bg-blue-100 p-2 rounded-full flex items-center justify-center">
                        <FiCalendar className="text-blue-600 text-2xl" />
                      </span>
                      {appointment.date}
                      {appointment.time && (
                        <span className="flex items-center ml-4">
                          <span className="bg-blue-100 p-2 rounded-full flex items-center justify-center">
                            <FiClock className="text-blue-600 text-2xl" />
                          </span>
                          <span className="ml-2 text-lg font-semibold text-blue-700">{appointment.time}</span>
                        </span>
                      )}
                    </span>
                    {appointment.Provider?.name && (
                      <span className="flex items-center gap-2 text-base text-gray-700 font-semibold">
                        <span className="bg-indigo-100 p-2 rounded-full flex items-center justify-center">
                          <FiUser className="text-indigo-600 text-xl" />
                        </span>
                        {appointment.Provider.name}
                        {appointment.Provider.specialty && (
                          <span className="ml-2 flex items-center text-gray-400">
                            <FiActivity className="text-green-500 text-lg mr-1" />{appointment.Provider.specialty}
                          </span>
                        )}
                      </span>
                    )}
                    {appointment.Clinic?.name && (
                      <span className="flex items-center gap-2 text-base text-gray-700 font-semibold">
                        <span className="bg-pink-100 p-2 rounded-full flex items-center justify-center">
                          <FiMapPin className="text-pink-600 text-xl" />
                        </span>
                        {appointment.Clinic.name}
                        {appointment.Clinic.address && (
                          <span className="ml-2 flex items-center text-gray-400">
                            <FiHome className="text-pink-400 text-lg mr-1" />{appointment.Clinic.address}
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 items-center mb-1">
                    {appointment.type && <span className="flex items-center text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded"><FiFileText className='mr-1' />{appointment.type}</span>}
                    {appointment.mode && <span className="flex items-center text-xs text-green-500 bg-green-50 px-2 py-0.5 rounded"><FiActivity className='mr-1' />{appointment.mode}</span>}
                  </div>
                  <div className="mt-1 text-sm text-gray-700 flex items-center gap-2"><FiFileText className='mr-1' />{appointment.reason}</div>
                  {appointment.notes && <div className="mt-1 text-xs sm:text-sm text-gray-400 flex items-center gap-1"><FiFileText className='mr-1' />Notes: {appointment.notes}</div>}
                </div>
                {/* Right: Status & Actions */}
                 <div className="flex flex-col justify-between items-end p-5 min-w-[180px] bg-white">
                  <span className={`flex items-center px-3 py-1 rounded-full text-sm font-bold mb-4 shadow-sm ${
                    appointment.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                    appointment.status === 'completed' ? 'bg-green-100 text-green-700' :
                    appointment.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                    appointment.status === 'requested' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-500'
                  }`}>
                    {appointment.status === 'completed' && <FiCheckCircle className='mr-2' />}
                    {appointment.status === 'cancelled' && <FiX className='mr-2' />}
                    {appointment.status === 'upcoming' && <FiClock className='mr-2' />}
                    {appointment.status === 'requested' && <FiAlertCircle className='mr-2' />}
                    <span className="capitalize">{appointment.status}</span>
                  </span>
                  <div className="flex flex-row gap-2 mt-auto">
                    <button className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-xs sm:text-sm font-semibold transition" onClick={() => setSelectedAppointment(appointment)}>
                      <FiEye /> View
                    </button>
                    {appointment.status === 'upcoming' && (
                      <>
                        <button className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 text-xs sm:text-sm font-semibold transition" onClick={() => setEditAppointment(appointment)}>
                          <FiEdit /> Edit
                        </button>
                        <button className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-xs sm:text-sm font-semibold transition" onClick={() => handleCancel(appointment)}>
                          <FiX /> Cancel
                        </button>
                      </>
                    )}
                    {appointment.status === 'completed' && (
                      <button className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 text-xs sm:text-sm font-semibold transition" onClick={() => setRescheduleAppointment(appointment)}>
                        <FiEdit /> Reschedule
                      </button>
                    )}
                    {appointment.status === 'requested' && (
                      <button className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-xs sm:text-sm font-semibold transition" onClick={() => handleCancel(appointment)}>
                        <FiX /> Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modals */}
        {selectedAppointment && <AppointmentModal 
          appointment={selectedAppointment} 
          onClose={() => setSelectedAppointment(null)} 
          onEdit={() => { setEditAppointment(selectedAppointment); setSelectedAppointment(null); }}
          onCancel={() => { handleCancel(selectedAppointment); setSelectedAppointment(null); }}
          onReschedule={() => { setRescheduleAppointment(selectedAppointment); setSelectedAppointment(null); }}
        />}
        {editAppointment && <EditAppointmentModal appointment={editAppointment} onClose={() => setEditAppointment(null)} onSave={handleEditSaveRequest} />}
        {rescheduleAppointment && <RescheduleAppointmentModal appointment={rescheduleAppointment} onClose={() => setRescheduleAppointment(null)} onReschedule={handleRescheduleSave} />}
        <ConfirmDeleteModal
          open={showDeleteModal}
          onCancel={() => { setShowDeleteModal(false); setAppointmentToDelete(null); }}
          onConfirm={confirmDelete}
          title="Are you sure?"
          message="Do you really want to cancel this appointment? This process cannot be undone."
        />
        <ConfirmDeleteModal
          open={showEditConfirmModal}
          onCancel={() => { setShowEditConfirmModal(false); setPendingEdit(null); }}
          onConfirm={confirmEditSave}
          title="Are you sure?"
          message="Do you want to save the changes to this appointment?"
        />
      </div>
    </div>
  );
};

export default AppointmentPage;
