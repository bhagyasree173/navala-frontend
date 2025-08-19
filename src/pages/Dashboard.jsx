import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import apiService from '../services/api.service';
import logo from '../assets/logo.png';
import doctorImg from '../assets/doctor.jpg';
import { FiSearch } from 'react-icons/fi';
import bookIcon from '../assets/book.png';
import upcomingIcon from '../assets/upcoming.png';
import insuranceIcon from '../assets/insurance.png';
import familyIcon from '../assets/family.png';
import medicationIcon from '../assets/medication.png';
import vitalsIcon from '../assets/vitals.png';
// Remove FamilyMemberForm, FamilyMemberList, and all family member state/logic
import { toast } from 'react-toastify';

const quickActions = [
  { label: 'Book Appointment', icon: bookIcon, to: '/book-appointment' },
  { label: 'Upcoming Appointment', icon: upcomingIcon, to: '/appointments' },
  { label: 'Insurance', icon: insuranceIcon, to: '/insurance' },
  { label: 'Family Member', icon: familyIcon, to: '/family' },
  { label: 'Medication', icon: medicationIcon, to: '/medical-records' },
  { label: 'Vitals', icon: vitalsIcon, to: '/medical-records' },
];

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  // Remove FamilyMemberForm, FamilyMemberList, and all family member state/logic
  const [editingId, setEditingId] = useState(null);
  const familySectionRef = React.useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;
      setLoading(true);
      try {
        const [apptData, providerData] = await Promise.all([
          apiService.getUserAppointments(user.id),
          apiService.getAllProviders(),
        ]);
        setAppointments(apptData || []);
        setProviders(providerData || []);
      } catch (err) {
        // Optionally handle error
      } finally {
        setLoading(false);
      }
    };
    if (!authLoading && user?.id) {
      fetchData();
    }
  }, [user, authLoading]);

  // Fetch family members
  useEffect(() => {
    const fetchFamily = async () => {
      // setFamilyLoading(true); // This line is removed
      try {
        // const data = await apiService.getFamilyMembers(); // This line is removed
        // setFamilyMembers(data || []); // This line is removed
      } catch (e) {
        // setFamilyMembers([]); // This line is removed
      } finally {
        // setFamilyLoading(false); // This line is removed
      }
    };
    // fetchFamily(); // This line is removed
  }, []);

  // const handleAddFamilyMember = async (form) => { // This function is removed
  //   setFamilyLoading(true);
  //   try {
  //     await apiService.addFamilyMember(form);
  //     toast.success('Family member added!');
  //     const data = await apiService.getFamilyMembers();
  //     setFamilyMembers(data || []);
  //   } catch (e) {
  //     toast.error('Failed to add family member');
  //   } finally {
  //     setFamilyLoading(false);
  //   }
  // };
  const handleEdit = (id) => setEditingId(id);
  const handleEditCancel = () => setEditingId(null);
  const handleEditSave = async (form) => {
    // setFamilyLoading(true); // This line is removed
    try {
      // await apiService.updateFamilyMember(form.id, form); // This line is removed
      toast.success('Family member updated!');
      // const data = await apiService.getFamilyMembers(); // This line is removed
      // setFamilyMembers(data || []); // This line is removed
      setEditingId(null);
    } catch (e) {
      toast.error('Failed to update family member');
    } finally {
      // setFamilyLoading(false); // This line is removed
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this family member?')) return;
    // setFamilyLoading(true); // This line is removed
    try {
      // await apiService.deleteFamilyMember(id); // This line is removed
      toast.success('Family member deleted!');
      // const data = await apiService.getFamilyMembers(); // This line is removed
      // setFamilyMembers(data || []); // This line is removed
    } catch (e) {
      toast.error('Failed to delete family member');
    } finally {
      // setFamilyLoading(false); // This line is removed
    }
  };
  const scrollToFamilySection = () => {
    if (familySectionRef.current) {
      familySectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Compute stats
  const totalAppointments = appointments.length;
  const upcomingCount = appointments.filter(a => a.status === 'upcoming').length;
  const pastCount = appointments.filter(a => a.status === 'completed').length;
  const recentVisits = appointments
    .filter(a => a.status === 'completed')
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3)
    .map(a => ({
      date: a.date,
      provider: a.Provider?.name || 'N/A',
      type: a.mode || a.type || 'N/A',
      status: a.status.charAt(0).toUpperCase() + a.status.slice(1),
    }));
  const topProviders = [...providers]
    .filter(p => typeof p.rating === 'number')
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3);

  if (authLoading || loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-100 to-blue-50">
      <main className="flex-grow w-full max-w-7xl xl:max-w-[95vw] mx-auto px-2 sm:px-4 md:px-8 py-4 md:py-6">
        {/* Header and Search */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <h1 className="text-lg sm:text-xl font-bold text-blue-900">Navala Health Dashboard</h1>
          {/* Search Bar */}
          <div className="relative z-10 w-full max-w-xs ml-auto">
            <input
              type="text"
              placeholder="Search clinic, provider, or service..."
              className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm bg-white"
            />
            <FiSearch className="pointer-events-none absolute right-3 top-2.5 text-lg text-gray-500" />
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          <div className="rounded-xl bg-white p-4 sm:p-6 shadow-md text-center">
            <h4 className="text-xs sm:text-sm text-gray-500 mb-1">Total Appointments</h4>
            <p className="text-xl sm:text-2xl font-bold text-blue-800">{totalAppointments}</p>
          </div>
          <div className="rounded-xl bg-white p-4 sm:p-6 shadow-md text-center">
            <h4 className="text-xs sm:text-sm text-gray-500 mb-1">Upcoming</h4>
            <p className="text-xl sm:text-2xl font-bold text-green-600">{upcomingCount}</p>
          </div>
          <div className="rounded-xl bg-white p-4 sm:p-6 shadow-md text-center">
            <h4 className="text-xs sm:text-sm text-gray-500 mb-1">Past Visits</h4>
            <p className="text-xl sm:text-2xl font-bold text-gray-700">{pastCount}</p>
          </div>
        </div>

        {/* Welcome and Recent Visits Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="relative rounded-2xl border border-blue-200 bg-white p-4 sm:p-6 shadow-lg">
            <h2 className="text-lg sm:text-xl font-bold text-blue-900 mb-1">
              Welcome, {user?.firstName ? user.firstName : user?.email || 'User'}!
            </h2>
            <p className="text-gray-600 mb-4 text-xs sm:text-sm">Your health at a glance. Stay proactive and connected.</p>
            <Link to="/book-appointment">
              <button className="rounded-full bg-blue-600 px-4 sm:px-6 py-2 text-xs sm:text-sm font-semibold text-white shadow hover:bg-blue-700 transition">
                Book New Appointment
              </button>
            </Link>
            <img
              src={doctorImg}
              alt="Doctor"
              className="absolute bottom-4 right-4  rounded-xl object-cover border-2 border-blue-200 shadow-md hidden md:block"
            />
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg overflow-x-auto">
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">Recent Visit History</h3>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[400px] text-xs sm:text-sm">
                <thead>
                  <tr className="text-left text-gray-500">
                    <th className="py-2 pr-4">Date</th>
                    <th className="py-2 pr-4">Provider</th>
                    <th className="py-2 pr-4">Type</th>
                    <th className="py-2 pr-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentVisits.map((visit, idx) => (
                    <tr key={idx} className="border-b last:border-b-0">
                      <td className="py-2 pr-4 whitespace-nowrap">{visit.date}</td>
                      <td className="py-2 pr-4 whitespace-nowrap">{visit.provider}</td>
                      <td className="py-2 pr-4 whitespace-nowrap">{visit.type}</td>
                      <td className="py-2 pr-4 whitespace-nowrap">{visit.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className="flex flex-col items-center justify-center bg-white rounded-xl shadow-md p-3 sm:p-4 hover:bg-blue-50 transition text-center"
              >
                <img src={action.icon} alt={action.label} className="w-8 h-8 sm:w-10 sm:h-10 mb-2 object-contain" />
                <span className="text-xs sm:text-sm font-medium text-gray-700">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Top Providers */}
        <div className="mb-8">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">Top Rated Providers</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {topProviders.map((provider) => (
              <div key={provider.id} className="bg-white rounded-xl shadow-md p-4 flex flex-col items-start">
                <div className="flex items-center gap-3 mb-2">
                  <img src={provider.image || doctorImg} alt={provider.name} className="w-10 h-10 rounded-full object-cover border border-blue-200" />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">{provider.name}</div>
                    <div className="text-xs text-gray-500">{provider.specialty}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-auto">
                  <span className="text-xs text-yellow-500 font-semibold">★ {provider.rating?.toFixed(1) || 'N/A'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
