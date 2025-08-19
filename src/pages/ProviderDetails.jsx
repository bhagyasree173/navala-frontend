import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiService from '../services/api.service';
import { FiCalendar, FiMapPin, FiStar, FiAward, FiArrowLeft } from 'react-icons/fi';
import doctorImg from '../assets/doctor.jpg'; // Default image

const ProviderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProvider = async () => {
      setLoading(true);
      try {
        const data = await apiService.getProviderById(id);
        setProvider(data);
      } catch (err) {
        setError('Failed to load provider details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProvider();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>;
  }

  if (!provider) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Provider not found.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-4 text-gray-600 hover:text-gray-900"
        >
          <FiArrowLeft /> Back
        </button>
        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:flex-shrink-0">
              <img
                className="h-48 w-full object-cover md:h-full md:w-48"
                src={provider.image || doctorImg}
                alt={provider.name}
              />
            </div>
            <div className="p-8">
              <h1 className="text-3xl font-bold text-gray-900">{provider.name}</h1>
              <p className="text-lg text-indigo-600 font-semibold">{provider.specialty}</p>

              <div className="mt-4 flex items-center gap-4 text-gray-600">
                <span className="flex items-center gap-2">
                  <FiStar className="text-yellow-500" />
                  {provider.rating?.toFixed(1) || 'N/A'}
                </span>
                <span className="flex items-center gap-2">
                  <FiAward />
                  {provider.experience} of experience
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-gray-600">
                <FiMapPin />
                {provider.location}
              </div>

              <div className="mt-8">
                <button
                  onClick={() => navigate(`/book-appointment?providerId=${provider.id}`)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  <FiCalendar className="inline mr-2" />
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDetails; 