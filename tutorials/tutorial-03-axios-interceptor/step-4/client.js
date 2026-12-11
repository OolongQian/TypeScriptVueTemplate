import axios from 'axios'

axios.interceptors.request.use((config) => {
  config.headers.Authorization = 'Bearer demo-token'
  return config
})

axios.interceptors.response.use((response) => {
  return response.data
})

const data = await axios.get('http://127.0.0.1:3010/hello')
console.log(data)
