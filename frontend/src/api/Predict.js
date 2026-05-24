import axios from 'axios'

const BASE_URL = 'http://localhost:5000'

export async function getPrediction(formData) {
  try {
    const response = await axios.post(`${BASE_URL}/predict`, formData, {
      headers: { 'Content-Type': 'application/json' }
    })
    return { data: response.data, error: null }
  } catch (err) {
    const message =
      err.response?.data?.error ||
      'Unable to connect to the prediction server. Please ensure the backend is running.'
    return { data: null, error: message }
  }
}