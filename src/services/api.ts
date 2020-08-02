import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.forbarber.com.br',
});

export default api;
