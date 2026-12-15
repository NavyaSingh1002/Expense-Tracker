import axios from 'axios';

const API = axios.create({
    baseURL: 'https://expense-tracker-backend-tiso.onrender.com/api',
    timeout: 20000
});

//request interceptor
API.interceptors.request.use((config) => {

    const token = localStorage.getItem('token');
    if(token){

        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

export default API;