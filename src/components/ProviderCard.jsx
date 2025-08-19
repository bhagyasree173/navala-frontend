import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProviderCard = ({ provider }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <div className="h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center">
            {provider.image ? (
              <img
                src={provider.image}
                alt={provider.name}
                className="h-16 w-16 rounded-full object-cover"
              />
            ) : (
              <span className="text-2xl text-gray-500">
                {provider.name.charAt(0)}
              </span>
            )}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{provider.name}</h3>
          <p className="text-sm text-gray-600">{provider.specialty}</p>
          <div className="mt-1 flex items-center">
            <svg className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="ml-1 text-sm text-gray-600">{provider.rating}</span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center text-gray-600">
          <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-sm">{provider.location}</span>
        </div>
        <div className="mt-2 flex items-center text-gray-600">
          <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span className="text-sm">{provider.phone}</span>
        </div>
      </div>

      <div className="mt-4 flex justify-end space-x-3">
        <button className="px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-800">
          View Profile
        </button>
        <button
          className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          onClick={() => navigate(`/book-appointment`, { state: { providerId: provider.id, clinicId: provider.clinicId } })}
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default ProviderCard; 