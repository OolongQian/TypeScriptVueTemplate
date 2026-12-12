import axios from 'axios'

export const http = axios.create({headers: { 'Content-Type': 'application/json' }});

http.interceptors.request.use((config) => {
    const session_id = localStorage.getItem('session'); 
    if (session_id !== null) { 
        config.headers.Authorization = `Bearer ${session_id}`; 
    }
    return config
} ) 

