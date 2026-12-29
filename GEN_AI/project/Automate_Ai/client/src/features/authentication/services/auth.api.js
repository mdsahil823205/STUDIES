import api from "../../../app/axios.js"

export const registerApi = (data) => api.post("/auth/register", data);

export const verifyOtpApi = (data) => api.post("/auth/verify-otp", data);

export const loginWithPasswordApi = (data) => api.post("/auth/login", data);

export const sendLoginOtpApi = (data) => api.post("/auth/login/send-otp", data);

export const googleAuthApi = (idToken) => api.post("/auth/google", { idToken });

export const getMeApi = () => api.get("/auth/me");

export const logoutApi = () => api.post("/auth/logout");