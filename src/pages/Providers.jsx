import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import apiService from "../services/api.service";

const RATINGS = [5, 4, 3, 2, 1];

const Providers = () => {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all"); // all, provider, clinic
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError("");
    Promise.all([
      apiService.getAllProviders(),
      apiService.getAllClinics()
    ])
      .then(([providers, clinics]) => {
        const providerResults = (providers || []).map(p => ({ ...p, type: "provider" }));
        const clinicResults = (clinics || []).map(c => ({ ...c, type: "clinic" }));
        setResults([...providerResults, ...clinicResults]);
      })
      .catch(() => setError("Failed to load results."))
      .finally(() => setLoading(false));
  }, []);

  const specialties = useMemo(
    () => Array.from(new Set(results.filter(r => r.type === "provider" && r.specialty).map(p => p.specialty))),
    [results]
  );
  const locations = useMemo(
    () => Array.from(new Set(results.map(r => (r.city || r.location)).filter(Boolean))),
    [results]
  );

  const filtered = useMemo(() => {
    const arr = results.filter(item => {
      const s = search.trim().toLowerCase();
      const matchesType = type === "all" || item.type === type;
      const matchesSearch =
        !s ||
        (item.name && item.name.toLowerCase().includes(s)) ||
        (item.specialty && item.specialty.toLowerCase().includes(s)) ||
        (item.location && item.location.toLowerCase().includes(s)) ||
        (item.city && item.city.toLowerCase().includes(s));
      const matchesSpecialty = !specialty || item.specialty === specialty;
      const matchesLocation = !location || item.location === location || item.city === location;
      const matchesRating = !rating || (item.rating && Math.round(item.rating) >= rating);
      return matchesType && matchesSearch && matchesSpecialty && matchesLocation && matchesRating;
    });
    console.log('All results:', results);
    console.log('Filtered results:', arr);
    return arr;
  }, [results, search, type, specialty, location, rating]);

  return (
    <div className="max-w-7xl w-full mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold text-blue-900 mb-4 text-center">Find Providers & Clinics</h1>
      <input
        type="text"
        className="w-full px-6 py-4 border-2 border-blue-200 rounded-2xl shadow focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg mb-4"
        placeholder="Search by name, specialty, or location..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        aria-label="Search providers and clinics"
      />
      <div className="flex flex-wrap gap-2 mb-6 justify-center items-center">
        {/* Type chips */}
        <button
          className={`px-4 py-2 rounded-full border text-base font-semibold transition ${type === "all" ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700 hover:bg-blue-100"}`}
          onClick={() => setType("all")}
        >
          All
        </button>
        <button
          className={`px-4 py-2 rounded-full border text-base font-semibold transition ${type === "provider" ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700 hover:bg-blue-100"}`}
          onClick={() => setType("provider")}
        >
          Providers
        </button>
        <button
          className={`px-4 py-2 rounded-full border text-base font-semibold transition ${type === "clinic" ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700 hover:bg-blue-100"}`}
          onClick={() => setType("clinic")}
        >
          Clinics
        </button>
        {/* Specialty dropdown */}
        <select
          className="rounded-full border px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={specialty}
          onChange={e => setSpecialty(e.target.value)}
        >
          <option value="">All Specialties</option>
          {specialties.map(spec => <option key={spec} value={spec}>{spec}</option>)}
        </select>
        {/* Location dropdown */}
        <select
          className="rounded-full border px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={location}
          onChange={e => setLocation(e.target.value)}
        >
          <option value="">All Locations</option>
          {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
        </select>
        {/* Rating dropdown */}
        <select
          className="rounded-full border px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={rating}
          onChange={e => setRating(e.target.value)}
        >
          <option value="">All Ratings</option>
          {RATINGS.map(r => <option key={r} value={r}>{r}★ & up</option>)}
        </select>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-100 rounded-2xl h-40" />
          ))}
        </div>
      ) : error ? (
        <div className="text-red-600 text-center">{error}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          <span className="text-4xl">🔍</span>
          <div className="mt-2">No results found. Try adjusting your search or filters.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(item =>
            item.type === "provider" ? (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col items-center p-6 gap-4">
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded-full object-cover border-4 border-blue-100" />
                <div className="flex-1 w-full text-center">
                  <h2 className="text-xl font-bold text-blue-700">{item.name}</h2>
                  <div className="text-gray-600 text-base mb-1">Specialty: <span className="font-semibold text-blue-700">{item.specialty}</span></div>
                  <div className="text-gray-600 text-base mb-1">City: <span className="font-semibold text-purple-700">{item.city}</span></div>
                  <div className="flex items-center gap-2 mt-2 justify-center">
                    <span className="text-lg font-semibold text-yellow-500">★ {item.rating?.toFixed(1) || "N/A"}</span>
                  </div>
                  <div className="mt-4 flex flex-col sm:flex-row gap-2">
                    <button
                      className="w-full py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition text-center"
                      onClick={() => navigate(`/provider/${item.id}`)}
                    >
                      View Details
                    </button>
                    <button
                      className="w-full py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-center"
                      onClick={() => navigate(`/book-appointment?providerId=${item.id}`)}
                    >
                      Book Appointment
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col items-center p-6 gap-4">
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded-full object-cover border-4 border-green-100" />
                <div className="flex-1 w-full text-center">
                  <h2 className="text-xl font-bold text-green-700">{item.name}</h2>
                  <div className="text-gray-600 text-base mb-1">Location: <span className="font-semibold text-green-700">{item.location}</span></div>
                  <div className="text-gray-600 text-base mb-1">Contact: <span className="font-semibold text-yellow-700">{item.contact}</span></div>
                  <div className="flex items-center gap-2 mt-2 justify-center">
                    <span className="text-lg font-semibold text-yellow-500">★ {item.rating?.toFixed(1) || "N/A"}</span>
                  </div>
                  <button
                    className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-center"
                    onClick={() => navigate(`/book-appointment?clinicId=${item.id}`)}
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Providers; 