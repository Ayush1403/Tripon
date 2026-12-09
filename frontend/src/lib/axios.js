import axios from 'axios'

// VITE_URL is the backend base URL. VITE_URI is the older name, still accepted.
export const axiosAPI = axios.create({
    baseURL: import.meta.env.VITE_URL || import.meta.env.VITE_URI,
    withCredentials: true,
})
