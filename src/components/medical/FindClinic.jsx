import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../../services/api.service';

const LOCATIONS = ['Downtown', 'Uptown', 'Suburb', 'Riverside'];
const skeletons = Array(6).fill(0);

const FindClinic = () => {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedLoc, setSelectedLoc] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    apiService.getAllClinics()
      .then(data => setClinics(data || []))
      .catch(() => setError('Failed to load clinics.'))
      .finally(() => setLoading(false));
  }, []);

  // Autocomplete suggestions
  const suggestions = useMemo(() => {
    if (!search) return [];
    const s = search.trim().toLowerCase();
    return clinics.filter(c => c.name.toLowerCase().includes(s)).slice(0, 5);
  }, [search, clinics]);

  // Filtered clinics (show all by default, filter if search/location are set)
  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return clinics.filter(c => {
      const matchesSearch = !s || c.name.toLowerCase().includes(s);
      const matchesLoc = !selectedLoc || c.location === selectedLoc;
      return matchesSearch && matchesLoc;
    });
  }, [clinics, search, selectedLoc]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Find a Medical Clinic</h1>
      <div className="mb-4 relative">
        <input
          type="text"
          className="w-full px-4 py-2 border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Search clinics by name..."
          value={search}
          onChange={e => { setSearch(e.target.value); setShowSuggestions(true); }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
        />
        {showSuggestions && search && suggestions.length > 0 && (
          <ul className="absolute z-10 bg-white border w-full mt-1 rounded shadow">
            {suggestions.map(s => (
              <li
                key={s.id}
                className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
                onMouseDown={() => {
                  setSearch(s.name);
                  setShowSuggestions(false);
                }}
              >
                {s.name}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {LOCATIONS.map(loc => (
          <button
            key={loc}
            className={`px-3 py-1 rounded-full border text-sm transition ${selectedLoc === loc ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}
            onClick={() => setSelectedLoc(selectedLoc === loc ? '' : loc)}
          >
            {loc}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skeletons.map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-100 rounded-2xl h-72" />
          ))}
        </div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          <span className="text-4xl">🔍</span>
          <div className="mt-2">No clinics found. Try adjusting your search or filters.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(clinic => (
            <div
              key={clinic.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300"
            >
              <div className="relative h-48 bg-gray-100">
                <img
                  src={clinic.image}
                  alt={clinic.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <h2 className="text-2xl font-bold text-blue-700 mb-1">{clinic.name}</h2>
                <div className="flex flex-wrap gap-2 text-gray-600 text-sm">
                  <span className="inline-block bg-green-50 px-2 py-1 rounded">Location: <span className="font-semibold text-green-700">{clinic.location}</span></span>
                  <span className="inline-block bg-yellow-50 px-2 py-1 rounded">Contact: <span className="font-semibold text-yellow-700">{clinic.contact}</span></span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-semibold text-yellow-500">★ {clinic.rating?.toFixed(1) || 'N/A'}</span>
                </div>
                <button
                  onClick={() => navigate(`/book-appointment?clinicId=${clinic.id}`)}
                  className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FindClinic; 