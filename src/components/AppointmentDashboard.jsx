import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import apiService from "../services/api.service";

export default function AppointmentDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!user?.id) return;
      setLoading(true);
      try {
        const data = await apiService.getUserAppointments(user.id);
        setAppointments(data || []);
      } catch {
        setAppointments([]);
      } finally {
        setLoading(false);
      }
    };
    if (!authLoading && user?.id) fetchAppointments();
  }, [user, authLoading]);

  if (authLoading || loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="flex flex-col md:flex-row gap-8 p-8 bg-gray-50 min-h-screen">
      {/* Sidebar: Search & Filters */}
      <div className="md:w-1/3 space-y-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Book an Appointment</h2>
          <input
            type="text"
            placeholder="Search Doctor, Hospital or Polyclinic"
            className="w-full border rounded-lg px-4 py-2 mb-4"
            disabled
          />
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-full bg-blue-100 text-blue-700">All Doctors</button>
            <button className="px-3 py-1 rounded-full bg-purple-100 text-purple-700">Hospital</button>
            <button className="px-3 py-1 rounded-full bg-green-100 text-green-700">Vaccine</button>
          </div>
        </div>
      </div>

      {/* Main Content: Appointments */}
      <div className="md:w-2/3 space-y-8">
        {/* Doctor Schedule */}
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Doctors Schedule</h3>
            <button className="text-blue-600 text-sm">View All</button>
          </div>
          <div className="flex flex-col gap-4">
            {appointments.length === 0 ? (
              <div className="text-gray-500 text-center py-8">No appointments found.</div>
            ) : (
              appointments.map((appt) => (
                <div key={appt.id} className="flex flex-col md:flex-row items-center justify-between bg-blue-600 text-white rounded-lg p-4 shadow">
                  <div className="flex-1 flex flex-col md:flex-row md:items-center gap-4">
                    <div>
                      <div className="font-bold">{appt.Provider?.name || "Doctor"}</div>
                      <div className="text-sm">{appt.Provider?.specialty || "Specialty"}</div>
                    </div>
                    <div className="text-right md:ml-8">
                      <div className="font-semibold">{appt.Clinic?.name || "Clinic"}</div>
                      <div className="text-sm">{appt.date}, {appt.time}</div>
                    </div>
                  </div>
                  <button className="mt-4 md:mt-0 md:ml-4 px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold shadow hover:bg-blue-50">Cancel</button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 