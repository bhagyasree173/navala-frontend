import React, { useState, useContext } from 'react';
import { createInsurance } from '../../services/api.service';
// If you have a toast library, import it here. Otherwise, use alert as fallback.
// import { toast } from 'react-toastify';
import { useNotifications } from '../../contexts/NotificationContext';

const initialForm = {
  // Personal Information
  fullName: '',
  dob: '',
  gender: '',
  phone: '',
  email: '',
  address: '',
  // Medical Information
  primaryDiagnosis: '',
  admissionDate: '',
  hospitalName: '',
  doctorName: '',
  treatmentType: '',
  procedureDetails: '',
  procedureDate: '',
  estimatedCost: '',
  // Insurance Details
  insuranceCompany: '',
  policyNumber: '',
  policyHolderName: '',
  relationshipToPatient: '',
  validityStart: '',
  validityEnd: '',
  tpa: '',
  employeeId: '',
  aadharId: '',
};

const InsuranceForm = () => {
  const [form, setForm] = useState(initialForm);
  const [files, setFiles] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { addNotification } = useNotifications();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    // Basic validation
    for (const key of Object.keys(initialForm)) {
      if (!form[key] && key !== 'tpa' && key !== 'employeeId') {
        setError('Please fill in all required fields.');
        setLoading(false);
        return;
      }
    }
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      if (files.insuranceCardCopy) formData.append('insuranceCardCopy', files.insuranceCardCopy);
      if (files.doctorPrescription) formData.append('doctorPrescription', files.doctorPrescription);
      if (files.hospitalEstimate) formData.append('hospitalEstimate', files.hospitalEstimate);
      
      await createInsurance(formData);

      setSuccess('Insurance information submitted successfully!');
      // Show toast or alert
      if (typeof toast === 'function') {
        toast.success('Insurance form submitted successfully!');
      } else {
        alert('Insurance form submitted successfully!');
      }
      // Trigger notification if available
      if (addNotification) {
        addNotification('Insurance form submitted successfully!', 'success');
      }
      setForm(initialForm);
      setFiles({});
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit insurance information.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full px-4 mt-8 bg-blue-100" encType="multipart/form-data">
      <h2 className="text-2xl font-bold mb-6">Insurance Claim Form</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      {success && <div className="text-green-600 mb-2">{success}</div>}
      {/* Personal Information */}
      <div className="bg-white rounded shadow p-6 mb-6">
        <h3 className="font-semibold text-lg mb-4">🧍 Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="max-w-xl w-full"><label>Full Name *</label><input type="text" name="fullName" value={form.fullName} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Date of Birth *</label><input type="date" name="dob" value={form.dob} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Gender *</label><select name="gender" value={form.gender} onChange={handleChange} className="w-full border rounded px-2 py-1" required><option value="">Select</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option></select></div>
          <div className="max-w-xl w-full"><label>Phone Number *</label><input type="text" name="phone" value={form.phone} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Email Address *</label><input type="email" name="email" value={form.email} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full md:col-span-2"><label>Address *</label><input type="text" name="address" value={form.address} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
        </div>
      </div>
      {/* Medical Information */}
      <div className="bg-white rounded shadow p-6 mb-6">
        <h3 className="font-semibold text-lg mb-4">🩺 Patient Medical Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="max-w-xl w-full"><label>Primary Diagnosis / Medical Condition *</label><input type="text" name="primaryDiagnosis" value={form.primaryDiagnosis} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Date of Admission / Visit *</label><input type="date" name="admissionDate" value={form.admissionDate} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Name of Hospital / Clinic *</label><input type="text" name="hospitalName" value={form.hospitalName} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Doctor / Provider Name *</label><input type="text" name="doctorName" value={form.doctorName} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Treatment Type *</label><input type="text" name="treatmentType" value={form.treatmentType} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Proposed Treatment / Procedure Details *</label><input type="text" name="procedureDetails" value={form.procedureDetails} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Date of Treatment / Procedure *</label><input type="date" name="procedureDate" value={form.procedureDate} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Total Estimated Cost of Treatment *</label><input type="number" name="estimatedCost" value={form.estimatedCost} onChange={handleChange} className="w-full border rounded px-2 py-1" required min="0" step="0.01" /></div>
        </div>
      </div>
      {/* Insurance Details */}
      <div className="bg-white rounded shadow p-6 mb-6">
        <h3 className="font-semibold text-lg mb-4">💳 Insurance Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="max-w-xl w-full"><label>Insurance Company Name *</label><input type="text" name="insuranceCompany" value={form.insuranceCompany} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Policy Number *</label><input type="text" name="policyNumber" value={form.policyNumber} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Policy Holder Name *</label><input type="text" name="policyHolderName" value={form.policyHolderName} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Relationship to Patient *</label><input type="text" name="relationshipToPatient" value={form.relationshipToPatient} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Insurance Validity Period (Start Date) *</label><input type="date" name="validityStart" value={form.validityStart} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>Insurance Validity Period (End Date) *</label><input type="date" name="validityEnd" value={form.validityEnd} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
          <div className="max-w-xl w-full"><label>TPA (Third Party Administrator)</label><input type="text" name="tpa" value={form.tpa} onChange={handleChange} className="w-full border rounded px-2 py-1" /></div>
          <div className="max-w-xl w-full"><label>Employee ID / Group Number</label><input type="text" name="employeeId" value={form.employeeId} onChange={handleChange} className="w-full border rounded px-2 py-1" /></div>
          <div className="max-w-xl w-full md:col-span-2"><label>Aadhar / Government-issued ID proof *</label><input type="text" name="aadharId" value={form.aadharId} onChange={handleChange} className="w-full border rounded px-2 py-1" required /></div>
        </div>
      </div>
      {/* Additional Documents */}
      <div className="bg-white rounded shadow p-6 mb-6">
        <h3 className="font-semibold text-lg mb-4">📄 Additional Documents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="max-w-xl w-full"><label>Insurance Card Copy</label><input type="file" name="insuranceCardCopy" accept="image/*,application/pdf" onChange={handleFileChange} className="w-full" /></div>
          <div className="max-w-xl w-full"><label>Doctor's Prescription / Diagnosis</label><input type="file" name="doctorPrescription" accept="image/*,application/pdf" onChange={handleFileChange} className="w-full" /></div>
          <div className="max-w-xl w-full"><label>Hospital Estimate / Bill</label><input type="file" name="hospitalEstimate" accept="image/*,application/pdf" onChange={handleFileChange} className="w-full" /></div>
        </div>
      </div>
      <button type="submit" className="bg-blue-600 text-white px-6 py-2 mb-4 rounded font-semibold" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Insurance'}
      </button>
    </form>
  );
};

export default InsuranceForm; 