// Get the current hostname
const getBaseUrl = () => {
    const hostname = window.location.hostname;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return 'http://localhost:5000';
    }
    return 'http://192.168.1.225:5000';
};

export const API_BASE_URL = getBaseUrl();

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/api/auth/login`,
  REGISTER: `${API_BASE_URL}/api/auth/signup`,
  PROFILE: `${API_BASE_URL}/api/auth/profile`,
  UPDATE_PROFILE: `${API_BASE_URL}/api/auth/profile`,
  
  // Medical Records Endpoints
  VITALS: `${API_BASE_URL}/api/vitals`,
  ALLERGIES: `${API_BASE_URL}/api/allergies`,
  DIAGNOSES: `${API_BASE_URL}/api/diagnoses`,
  MEDICATIONS: `${API_BASE_URL}/api/medications`,
  LAB_RESULTS: `${API_BASE_URL}/api/lab-results`,
  VACCINATIONS: `${API_BASE_URL}/api/vaccinations`,

  // Provider Endpoints
  PROVIDERS: `${API_BASE_URL}/api/providers`,
  PROVIDER_DETAILS: (id) => `${API_BASE_URL}/api/providers/${id}`,

  // Clinic Endpoints
  CLINICS: `${API_BASE_URL}/api/clinics`,

  // Appointment Endpoints
  APPOINTMENTS: `${API_BASE_URL}/api/appointments`,
  USER_APPOINTMENTS: (userId) => `${API_BASE_URL}/api/appointments/user/${userId}`,
  UPDATE_APPOINTMENT: (id) => `${API_BASE_URL}/api/appointments/${id}`,
  DELETE_APPOINTMENT: (id) => `${API_BASE_URL}/api/appointments/${id}`,

  // Consent Endpoint
  CONSENT: `${API_BASE_URL}/api/consent`,

  // Assessment Endpoint
  ASSESSMENT: `${API_BASE_URL}/api/assessment`,

  // Insurance Endpoint
  INSURANCE: `${API_BASE_URL}/api/insurance`,

  // Family Members Endpoint
  FAMILY_MEMBERS: `${API_BASE_URL}/api/family-members`,
};

export const ROUTE_PATHS = {
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  PATIENT_HEALTH: "/patient-health",
  VITALS: "/patient-health/vitals",
  ALLERGIES: "/patient-health/allergies",
  DIAGNOSES: "/patient-health/diagnoses",
  MEDICATIONS: "/patient-health/medications",
  LAB_RESULTS: "/patient-health/lab-results",
  VACCINATIONS: "/patient-health/vaccinations",
  PROVIDERS: "/providers",
  BOOK_APPOINTMENT: (providerId) => `/book-appointment/${providerId}`
};