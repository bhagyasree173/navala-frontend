// Helper function to get full URL
import { API_BASE_URL } from '../apiRoutes';

export const getApiUrl = (endpoint) => {
    // If endpoint already includes the base URL, return it as is
    if (endpoint.startsWith('http')) {
        return endpoint;
    }
    // Otherwise, prepend the base URL
    return `${API_BASE_URL}${endpoint}`;
};

// Helper function to get auth headers
export const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
    };
};

// export default config;