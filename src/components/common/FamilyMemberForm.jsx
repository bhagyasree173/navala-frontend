import React, { useState, useEffect } from 'react';

const relations = ['self', 'mother', 'father', 'spouse', 'child', 'other'];
const genders = ['male', 'female', 'other'];

const FamilyMemberForm = ({ initialValues, onSubmit, loading, onCancel, submitLabel }) => {
  const [form, setForm] = useState({
    name: '',
    relation: '',
    dateOfBirth: '',
    gender: '',
    phone: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialValues) {
      setForm({
        name: initialValues.name || '',
        relation: initialValues.relation || '',
        dateOfBirth: initialValues.dateOfBirth || '',
        gender: initialValues.gender || '',
        phone: initialValues.phone || ''
      });
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.relation) {
      setError('Name and relation are required.');
      return;
    }
    setError('');
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Name *</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Relation *</label>
        <select
          name="relation"
          value={form.relation}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          required
        >
          <option value="">Choose…</option>
          {relations.map((rel) => (
            <option key={rel} value={rel}>{rel.charAt(0).toUpperCase() + rel.slice(1)}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
        <input
          type="date"
          name="dateOfBirth"
          value={form.dateOfBirth}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Gender</label>
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        >
          <option value="">Choose…</option>
          {genders.map((g) => (
            <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Phone</label>
        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        />
      </div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {loading ? (submitLabel === 'Save Changes' ? 'Saving...' : 'Adding...') : (submitLabel || 'Add Family Member')}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-2 px-4 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
            disabled={loading}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default FamilyMemberForm; 