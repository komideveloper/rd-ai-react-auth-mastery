import axios from 'axios';

const API_BASE_URL = "http://127.0.0.1:8000/accounts/api/v1/auth/";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});

// 1. Login (Obtenir le token)
export const loginUser = (email, password) => {
    return api.post('token/', { email, password });
};

// 2. Refresh Token
export const refreshToken = (refresh) => {
    return api.post('token/refresh/', { refresh });
};

// 3. Demander réinitialisation mot de passe
export const resetPassword = (email) => {
    return api.post('password-reset/', { email });
};

// 4. Confirmer réinitialisation
export const confirmReset = (data) => {
    return api.post('password-reset/confirm/', data);
};

export default api;