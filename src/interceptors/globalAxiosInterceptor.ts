import axios from 'axios';

// Create a new Axios instance
const globalAxiosInstance = axios.create({
    baseURL: 'https://api.meetjinni.com/v1/',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add the token
globalAxiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token'); // Retrieve token from local storage
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`; // Add token to headers
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
globalAxiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            console.error('Axios Error Details:', {
                message: error.message,
                status: error.response.status,
                statusText: error.response.statusText,
                headers: error.response.headers,
                data: error.response.data,
                config: error.config
            });
        } else {
            console.error('Error without response:', error);
        }
        return Promise.reject(error);
    }
);

export default globalAxiosInstance;