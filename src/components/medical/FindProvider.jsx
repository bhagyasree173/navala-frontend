import React, { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { providers } from '../../dummy/providers';

const SPECIALTIES = Array.from(new Set(providers.map(p => p.specialty).filter(Boolean)));
const LOCATIONS = Array.from(new Set(providers.map(p => p.city).filter(Boolean)));
const RATINGS = [5, 4, 3, 2, 1];
const skeletons = Array(6).fill(0);

const FindProvider = () => {
  const [search, setSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedLoc, setSelectedLoc] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [loading, setLoading] = useState(false); // For future async

  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const clinicId = query.get('clinicId');

  // Autocomplete suggestions
  const suggestions = useMemo(() => {
    if (!search) return [];
    const s = search.trim().toLowerCase();
    return providers.filter(p => p.name.toLowerCase().includes(s)).slice(0, 5);
  }, [search]);

  // Filtered providers (show all by default, filter if search/filters are set)
  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return providers.filter(p => {
      if (clinicId && p.clinicId !== Number(clinicId)) return false;
      const matchesSearch = !s ||
        p.name.toLowerCase().includes(s) ||
        (p.specialty && p.specialty.toLowerCase().includes(s));
      const matchesSpecialty = !selectedSpecialty || p.specialty === selectedSpecialty;
      const matchesLoc = !selectedLoc || p.city === selectedLoc;
      const matchesRating = !selectedRating || Math.round(p.rating) >= selectedRating;
      return matchesSearch && matchesSpecialty && matchesLoc && matchesRating;
    });
  }, [search, selectedSpecialty, selectedLoc, selectedRating, clinicId]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Find a Healthcare Provider</h1>
      <div className="mb-4 relative">
        <input
          type="text"
          className="w-full px-4 py-2 border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Search providers by name or specialty..."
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
        {SPECIALTIES.map(spec => (
          <button
            key={spec}
            className={`px-3 py-1 rounded-full border text-sm transition ${selectedSpecialty === spec ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'}`}
            onClick={() => setSelectedSpecialty(selectedSpecialty === spec ? '' : spec)}
          >
            {spec}
          </button>
        ))}
        <span className="mx-2 text-gray-400">|</span>
        {LOCATIONS.map(loc => (
          <button
            key={loc}
            className={`px-3 py-1 rounded-full border text-sm transition ${selectedLoc === loc ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}
            onClick={() => setSelectedLoc(selectedLoc === loc ? '' : loc)}
          >
            {loc}
          </button>
        ))}
        <span className="mx-2 text-gray-400">|</span>
        {RATINGS.map(r => (
          <button
            key={r}
            className={`px-3 py-1 rounded-full border text-sm transition ${Number(selectedRating) === r ? 'bg-yellow-500 text-white' : 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'}`}
            onClick={() => setSelectedRating(Number(selectedRating) === r ? '' : r)}
          >
            {r}★ & up
          </button>
        ))}
      </div>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skeletons.map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-100 rounded-2xl h-72" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          <span className="text-4xl">🔍</span>
          <div className="mt-2">No providers found. Try adjusting your search or filters.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(provider => (
            <div
              key={provider.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300"
            >
              <div className="relative h-48 bg-gray-100">
                <img
                  src={provider.image}
                  alt={provider.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <h2 className="text-xl font-bold text-blue-700 mb-1">{provider.name}</h2>
                <div className="flex flex-wrap gap-2 text-gray-600 text-sm">
                  <span className="inline-block bg-blue-50 px-2 py-1 rounded">Specialty: <span className="font-semibold text-blue-700">{provider.specialty}</span></span>
                  <span className="inline-block bg-purple-50 px-2 py-1 rounded">City: <span className="font-semibold text-purple-700">{provider.city}</span></span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-semibold text-yellow-500">★ {provider.rating?.toFixed(1) || 'N/A'}</span>
                </div>
                <Link
                  to={`/book-appointment/${provider.id}`}
                  className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-center"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FindProvider; 