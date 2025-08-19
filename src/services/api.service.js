import { getApiUrl, getAuthHeaders } from '../config/api.config';
import { API_ENDPOINTS, API_BASE_URL } from '../apiRoutes';
import axios from 'axios';

class ApiService {
    constructor() {
        this.baseUrl = API_BASE_URL + '/api';
    }

    getAuthHeaders() {
        const token = localStorage.getItem('token');
        return {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
        };
    }

    // Auth API calls
    async signup(userData) {
        const response = await fetch(`${this.baseUrl}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: userData.email,
                password: userData.password,
                firstName: userData.firstName,
                lastName: userData.lastName,
                role: userData.role,
                address: userData.address
            }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to sign up');
        }

        return response.json();
    }

    async login(credentials) {
        try {
            const response = await fetch(`${this.baseUrl}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(credentials),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to log in');
            }

            return data;
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    }

    async getProfile() {
        const token = localStorage.getItem('token');
        if (!token) {
            throw new Error('No token found');
        }

        const response = await fetch(`${this.baseUrl}/auth/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to get profile');
        }

        return response.json();
    }

    async updateProfile(profileData) {
        const token = localStorage.getItem('token');
        if (!token) {
            throw new Error('No token found');
        }

        const response = await fetch(`${this.baseUrl}/auth/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({
                firstName: profileData.firstName,
                lastName: profileData.lastName,
                address: profileData.address
            }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to update profile');
        }

        return response.json();
    }

    async uploadProfileImage(formData) {
        try {
            const response = await fetch(`${this.baseUrl}/auth/profile/upload`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: formData
            });
            if (!response.ok) throw new Error('Failed to upload profile image');
            return response.json();
        } catch (error) {
            throw error;
        }
    }

    async updateUserProfile(profileData) {
        const token = localStorage.getItem('token');
        if (!token) {
            throw new Error('No token found');
        }

        const response = await fetch(`${this.baseUrl}/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(profileData),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to update profile');
        }

        return response.json();
    }

    async uploadImage(formData) {
        const token = localStorage.getItem('token');
        if (!token) {
            throw new Error('No token found');
        }

        const response = await fetch(`${this.baseUrl}/profile/upload`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: formData,
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to upload image');
        }

        return response.json();
    }

    // Provider API calls
    async getAllProviders() {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.PROVIDERS), {
                method: 'GET',
                headers: this.getAuthHeaders()
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async getProviderById(id) {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.PROVIDER_DETAILS(id)), {
                method: 'GET',
                headers: this.getAuthHeaders()
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async getProvidersByClinicAndDepartment(queryString = '') {
        try {
            const url = getApiUrl(API_ENDPOINTS.PROVIDERS) + '/by-clinic-department' + (queryString || '');
            const response = await fetch(url, {
                method: 'GET',
                headers: this.getAuthHeaders()
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Clinic API calls
    async getAllClinics(queryString = '') {
        try {
            const url = getApiUrl(API_ENDPOINTS.CLINICS) + (queryString || '');
            const response = await fetch(url, {
                method: 'GET',
                headers: this.getAuthHeaders()
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Get all doctors/providers for a clinic
    async getDoctorsByClinic(clinicId) {
        try {
            const url = getApiUrl(API_ENDPOINTS.CLINICS) + `/${clinicId}/doctors`;
            const response = await fetch(url, {
                method: 'GET',
                headers: this.getAuthHeaders()
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Appointment API calls
    async createAppointment(appointmentData) {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.APPOINTMENTS), {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(appointmentData)
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async getUserAppointments(userId) {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.USER_APPOINTMENTS(userId)), {
                method: 'GET',
                headers: this.getAuthHeaders()
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async updateAppointment(id, appointmentData) {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.UPDATE_APPOINTMENT(id)), {
                method: 'PUT',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(appointmentData)
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async deleteAppointment(id) {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.DELETE_APPOINTMENT(id)), {
                method: 'DELETE',
                headers: this.getAuthHeaders()
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Problems
    async getProblems() {
        try {
            const response = await fetch(`${this.baseUrl}/problems`, {
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to fetch problems');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async createProblem(problemData) {
        try {
            const response = await fetch(`${this.baseUrl}/problems`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(problemData)
            });
            if (!response.ok) throw new Error('Failed to create problem');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async updateProblem(id, problemData) {
        try {
            const response = await fetch(`${this.baseUrl}/problems/${id}`, {
                method: 'PUT',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(problemData)
            });
            if (!response.ok) throw new Error('Failed to update problem');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async deleteProblem(id) {
        try {
            const response = await fetch(`${this.baseUrl}/problems/${id}`, {
                method: 'DELETE',
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to delete problem');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Vitals
    async getVitals(userId) {
        try {
            const response = await fetch(`${this.baseUrl}/vitals/patient/${userId}`, {
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to fetch vitals');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async createVital(vitalData) {
        try {
            const response = await fetch(`${this.baseUrl}/vitals`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(vitalData)
            });
            if (!response.ok) throw new Error('Failed to create vital');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async updateVital(id, vitalData) {
        try {
            const response = await fetch(`${this.baseUrl}/vitals/${id}`, {
                method: 'PUT',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(vitalData)
            });
            if (!response.ok) throw new Error('Failed to update vital');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async deleteVital(id) {
        try {
            const response = await fetch(`${this.baseUrl}/vitals/${id}`, {
                method: 'DELETE',
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to delete vital');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Allergies
    async getAllergies(userId) {
        try {
            const response = await fetch(`${this.baseUrl}/allergies/patient/${userId}`, {
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to fetch allergies');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async createAllergy(allergyData) {
        try {
            const response = await fetch(`${this.baseUrl}/allergies`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(allergyData)
            });
            if (!response.ok) throw new Error('Failed to create allergy');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async updateAllergy(id, allergyData) {
        try {
            const response = await fetch(`${this.baseUrl}/allergies/${id}`, {
                method: 'PUT',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(allergyData)
            });
            if (!response.ok) throw new Error('Failed to update allergy');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async deleteAllergy(id) {
        try {
            const response = await fetch(`${this.baseUrl}/allergies/${id}`, {
                method: 'DELETE',
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to delete allergy');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Diagnoses
    async getDiagnoses(userId) {
        try {
            const response = await fetch(`${this.baseUrl}/diagnoses/patient/${userId}`, {
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to fetch diagnoses');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async createDiagnosis(diagnosisData) {
        try {
            const response = await fetch(`${this.baseUrl}/diagnoses`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(diagnosisData)
            });
            if (!response.ok) throw new Error('Failed to create diagnosis');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async updateDiagnosis(id, diagnosisData) {
        try {
            const response = await fetch(`${this.baseUrl}/diagnoses/${id}`, {
                method: 'PUT',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(diagnosisData)
            });
            if (!response.ok) throw new Error('Failed to update diagnosis');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Medications
    async getMedications(userId) {
        try {
            const response = await fetch(`${this.baseUrl}/medications/patient/${userId}`, {
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to fetch medications');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async createMedication(medicationData) {
        try {
            const response = await fetch(`${this.baseUrl}/medications`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(medicationData)
            });
            if (!response.ok) throw new Error('Failed to create medication');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async updateMedication(id, medicationData) {
        try {
            const response = await fetch(`${this.baseUrl}/medications/${id}`, {
                method: 'PUT',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(medicationData)
            });
            if (!response.ok) throw new Error('Failed to update medication');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async deleteMedication(id) {
        try {
            const response = await fetch(`${this.baseUrl}/medications/${id}`, {
                method: 'DELETE',
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to delete medication');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Vaccinations
    async getVaccinations(userId) {
        try {
            const response = await fetch(`${this.baseUrl}/vaccinations/patient/${userId}`, {
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to fetch vaccinations');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async createVaccination(vaccinationData) {
        try {
            const response = await fetch(`${this.baseUrl}/vaccinations`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(vaccinationData)
            });
            if (!response.ok) throw new Error('Failed to create vaccination');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async updateVaccination(id, vaccinationData) {
        try {
            const response = await fetch(`${this.baseUrl}/vaccinations/${id}`, {
                method: 'PUT',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(vaccinationData)
            });
            if (!response.ok) throw new Error('Failed to update vaccination');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async deleteVaccination(id) {
        try {
            const response = await fetch(`${this.baseUrl}/vaccinations/${id}`, {
                method: 'DELETE',
                headers: this.getAuthHeaders()
            });
            if (!response.ok) throw new Error('Failed to delete vaccination');
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    async createConsent(consentData) {
        try {
            const response = await fetch(`${this.baseUrl}/consent`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(consentData)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Failed to submit consent');
            }
            return await response.json();
        } catch (error) {
            throw error;
        }
    }
    
    async createAssessment(assessmentData) {
        try {
            const response = await fetch(`${this.baseUrl}/assessment`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(assessmentData)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Failed to submit assessment');
            }
            return await response.json();
        } catch (error) {
            throw error;
        }
    }

    // Forgot Password
    async forgotPassword(email) {
        const response = await fetch(`${this.baseUrl}/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to send reset instructions');
        }
        return response.json();
    }

    // Reset Password using email + otp
    async resetPassword({ email, otp, password }) {
        const response = await fetch(`${this.baseUrl}/auth/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp, password })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to reset password');
        }
        return response.json();
    }

    // Notification API calls
    async getNotifications() {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No token found');
        const response = await fetch(`${this.baseUrl}/notifications`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch notifications');
        return response.json();
    }
    async addNotification(userId, message, type = 'info') {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No token found');
        const response = await fetch(`${this.baseUrl}/notifications`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ userId, message, type })
        });
        if (!response.ok) throw new Error('Failed to add notification');
        return response.json();
    }
    async markNotificationAsRead(id) {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No token found');
        const response = await fetch(`${this.baseUrl}/notifications/${id}/read`, {
            method: 'PATCH',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to mark notification as read');
        return response.json();
    }

    async getFamilyMembers() {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.FAMILY_MEMBERS), {
                method: 'GET',
                headers: this.getAuthHeaders()
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }
    async addFamilyMember(data) {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.FAMILY_MEMBERS), {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }
    async updateFamilyMember(id, data) {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.FAMILY_MEMBERS) + `/${id}`, {
                method: 'PUT',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }
    async deleteFamilyMember(id) {
        try {
            const response = await fetch(getApiUrl(API_ENDPOINTS.FAMILY_MEMBERS) + `/${id}`, {
                method: 'DELETE',
                headers: this.getAuthHeaders()
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }
}
const apiService = new ApiService();
export default apiService;

export const createInsurance = (data) =>
  axios.post(API_ENDPOINTS.INSURANCE, data, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });

export const getInsurances = () =>
  axios.get(API_ENDPOINTS.INSURANCE, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });

export const getInsuranceById = (id) =>
  axios.get(`/api/insurances/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });

export const updateInsurance = (id, data) =>
  axios.put(`${API_ENDPOINTS.INSURANCE}/${id}`, data, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });

export const deleteInsurance = (id) =>
  axios.delete(`/api/insurances/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }); 