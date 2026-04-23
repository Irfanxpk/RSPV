import axios from "axios"

// We create an axios instance even though we'll mock responses, 
// to keep the frontend architecture production-ready.
export const apiClient = axios.create({
  baseURL: "/api/v1", // Note: This will be intercepted/mocked for now
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
})

// Optional: Add request interceptor to inject auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
