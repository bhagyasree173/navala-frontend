import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './auth/Login';
import SignUp from './auth/SignUp';
import ForgotPassword from './auth/ForgotPassword';
import ResetPassword from './auth/ResetPassword';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import MedicalRecords from './pages/MedicalRecords';
import Providers from './pages/Providers';
import Profile from './pages/Profile';
import ConsentForm from './pages/ConsentForm';
import AssessmentForm from './pages/AssessmentForm';
import BookAppointment from './components/medical/BookAppointment';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import SignConsentForm from './pages/SignConsentForm';
import PatientAssessmentForm from './pages/PatientAssessmentForm';
import { NotificationProvider } from './contexts/NotificationContext';
import InsuranceForm from "./components/medical/InsuranceForm";
import FamilyMemberPage from './pages/FamilyMemberPage';
import AppointmentDashboard from './components/AppointmentDashboard';
import ProviderDetails from './pages/ProviderDetails';
// Layout wrapper component
const Layout = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  const isAuthPage = (
    location.pathname === '/login' ||
    location.pathname === '/signup' ||
    location.pathname === '/forgot-password' ||
    location.pathname === '/reset-password'
  );

  return (
    <div className="min-h-screen flex flex-col">
      {!isAuthPage && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <Layout>
            <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/appointments"
                element={
                  <PrivateRoute>
                    <Appointments />
                  </PrivateRoute>
                }
              />
              <Route
                path="/medical-records"
                element={
                  <PrivateRoute>
                    <MedicalRecords />
                  </PrivateRoute>
                }
              />
              <Route
                path="/providers"
                element={
                  <PrivateRoute>
                    <Providers />
                  </PrivateRoute>
                }
              />
              <Route path="/provider/:id" element={<PrivateRoute><ProviderDetails /></PrivateRoute>} />
              <Route
                path="/book-appointment"
                element={
                  <PrivateRoute>
                    <BookAppointment />
                  </PrivateRoute>
                }
              />
              <Route
                path="/book-appointment/:providerId"
                element={
                  <PrivateRoute>
                    <BookAppointment />
                  </PrivateRoute>
                }
              />
              {/* Profile Routes */}
              <Route
                path="/profile"
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/profile/edit"
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/profile/settings"
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                }
              />
              {/* <Route
                path="/consent-form"
                element={
                  <PrivateRoute>
                    <ConsentForm />
                  </PrivateRoute>
                }
              /> */}
              {/* <Route
                path="/assessment-form"
                element={
                  <PrivateRoute>
                    <AssessmentForm />
                  </PrivateRoute>
                }
              /> */}
              <Route path="/consent" element={<PrivateRoute><SignConsentForm /></PrivateRoute>} />
              <Route path="/assessment" element={<PrivateRoute><PatientAssessmentForm /></PrivateRoute>} />
              <Route path="/insurance" element={<PrivateRoute><InsuranceForm /></PrivateRoute>} />
              <Route path="/family" element={<FamilyMemberPage />} />
              <Route
                path="/appointment-dashboard"
                element={
                  <PrivateRoute>
                    <AppointmentDashboard />
                  </PrivateRoute>
                }
              />

              {/* Redirect root to dashboard */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />

              {/* Catch all route - redirect to dashboard */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Layout>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
