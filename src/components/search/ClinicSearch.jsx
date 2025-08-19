import React, { useState } from 'react';
import FormInput from '../FormInput';
import Button from '../Button';

const departments = [
  'General', 'Cardiology', 'Dermatology', 'Pediatrics', 'Dental', 'Orthopedics', 'Gynecology'
];

const ClinicSearch = ({ onSearch }) => {
  const [searchParams, setSearchParams] = useState({
    search: '',
    department: '',
    sortByRating: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams({
      ...searchParams,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchParams);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Find a Clinic</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Search by Name or Location"
          name="search"
          value={searchParams.search}
          onChange={handleChange}
          placeholder="Enter clinic name or location"
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
          <select
            name="department"
            value={searchParams.department}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sort by Rating</label>
          <select
            name="sortByRating"
            value={searchParams.sortByRating}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="">None</option>
            <option value="desc">Highest First</option>
            <option value="asc">Lowest First</option>
          </select>
        </div>
        <Button
          type="submit"
          variant="primary"
          fullWidth
          size="large"
        >
          Search Clinics
        </Button>
      </form>
    </div>
  );
};

export default ClinicSearch; 