import axios from "axios";


const api = axios.create({
    baseURL: "https://6b13a808fcefbeb981f3fc8a.mockapi.io",
    timeout: 50000,
});

export default api