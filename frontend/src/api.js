import axios from 'axios';

const API_URL = '/api/';

export const getProducts = async () => {
    const response = await axios.get(API_URL + 'products/');
    return response.data;
};

export const registerUser = async (data) => {
    const { data: csrf } = await axios.get(API_URL + 'csrf/');
    const response = await axios.post(API_URL + 'register/', data, {
        headers: { 'X-CSRFToken': csrf.csrfToken }
    });
    return response.data;
};
