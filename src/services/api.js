import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8080/api', // Spring Boot default port
});

export const fetchMenu = () => API.get('/menu');
export const placeOrder = (orderData) => API.post('/orders', orderData);

export default API;