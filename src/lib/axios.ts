import axios from 'axios';

// One shared Axios instance: the base URL is set once, here.
export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});
