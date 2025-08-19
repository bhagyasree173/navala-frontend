import React, { useState } from 'react';
import FormInput from '../FormInput';
import Button from '../Button';

const ProviderSearch = ({ onSearch }) => {
  const [searchParams, setSearchParams] = useState({
    name: '',
    specialty: '',
    location: '',
    availability: '',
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
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Find a Provider</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Provider Name"
          name="name"
          value={searchParams.name}
          onChange={handleChange}
          placeholder="Enter provider name"
        />

        <FormInput
          label="Specialty"
          name="specialty"
          value={searchParams.specialty}
          onChange={handleChange}
          placeholder="Enter medical specialty"
        />

        <FormInput
          label="Location"
          name="location"
          value={searchParams.location}
          onChange={handleChange}
          placeholder="Enter city, state, or zip code"
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Availability
          </label>
          <select
            name="availability"
            value={searchParams.availability}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option value="">Any time</option>
            <option value="today">Today</option>
            <option value="tomorrow">Tomorrow</option>
            <option value="this-week">This Week</option>
            <option value="next-week">Next Week</option>
          </select>
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          size="large"
        >
          Search Providers
        </Button>
      </form>

      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-900 mb-2">Popular Specialties</h3>
        <div className="flex flex-wrap gap-2">
          {[
            'Family Medicine',
            'Internal Medicine',
            'Pediatrics',
            'Obstetrics & Gynecology',
            'Dermatology',
            'Cardiology',
          ].map((specialty) => (
            <button
              key={specialty}
              onClick={() => {
                setSearchParams({ ...searchParams, specialty });
                onSearch({ ...searchParams, specialty });
              }}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200"
            >
              {specialty}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProviderSearch; 