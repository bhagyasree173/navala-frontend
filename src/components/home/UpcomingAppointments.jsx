import React from 'react';
import { Link } from 'react-router-dom';
import AppointmentCard from '../AppointmentCard';

const UpcomingAppointments = ({ appointments }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Upcoming Appointments</h2>
        <Link
          to="/appointments"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          View All
        </Link>
      </div>

      {appointments && appointments.length > 0 ? (
        <div className="space-y-4">
          {appointments.slice(0, 3).map((appointment) => (
            <AppointmentCard key={appointment.id} appointment={appointment} />
          ))}
        </div>
      ) : (
        <div className="text-center py-6">
          <p className="text-gray-500">No upcoming appointments</p>
          <Link
            to="/appointments/new"
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Schedule Appointment
          </Link>
        </div>
      )}
    </div>
  );
};

export default UpcomingAppointments; 