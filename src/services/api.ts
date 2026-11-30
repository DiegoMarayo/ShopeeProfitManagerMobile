import axios from 'axios';
import { tokenStorage } from './tokenStorage';

export const api = axios.create({
    baseURL: 'http://10.0.2.2:8080',
    timeout: 10000,
});

api.interceptors.request.use(async (config) =>{
    const token = await tokenStorage.obterToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})