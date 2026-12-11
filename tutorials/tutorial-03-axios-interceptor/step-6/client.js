import axios from 'axios'

const http = axios.create({
  baseURL: 'http://127.0.0.1:3010',
  timeout: 5000,
})

http.interceptors.request.use((config) => {
  config.headers.Authorization = 'Bearer demo-token'
  return config
})

http.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    const status = error.response?.status
    const message = status ? `服务器返回 ${status}` : '网络异常'
    return Promise.reject(new Error(message))
  },
)

const data = await http.get('/hello')
console.log(data)

try {
  await http.get('/missing')
} catch (error) {
  console.log(error.message)
}
