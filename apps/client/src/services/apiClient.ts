import axios from 'axios';

import { clientEnv } from '../config/env';

export const apiClient = axios.create({
  baseURL: clientEnv.apiBaseUrl,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});
