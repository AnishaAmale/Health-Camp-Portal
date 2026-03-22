// ============================================
//  Frontend API Service
//  All calls to the backend (http://localhost:5000)
// ============================================

const BASE_URL = 'http://localhost:5000/api';

// Generic fetch helper
const request = async (endpoint, options = {}) => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        headers: { 'Content-Type': 'application/json', ...options.headers },
        ...options,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
};

// ---- Camps ----
export const fetchCamps = () => request('/camps');
export const fetchCampById = (id) => request(`/camps/${id}`);

// ---- Auth ----
export const loginUser = (credentials) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });

export const registerUser = (userData) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(userData) });

// ---- Camp Registration ----
export const submitRegistration = (formData) =>
    request('/registrations', { method: 'POST', body: JSON.stringify(formData) });

// ---- Contact ----
export const submitContact = (formData) =>
    request('/contacts', { method: 'POST', body: JSON.stringify(formData) });

// ---- Doctors ----
export const fetchDoctors = () => request('/doctors');
