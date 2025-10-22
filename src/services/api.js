import axios from 'axios'

// instance بسيط من غير interceptors
const api = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
})

export default api