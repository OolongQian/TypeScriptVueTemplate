import axios from 'axios'

axios.interceptors.request.use((config) => {
  config.headers.Authorization = 'Bearer demo-token'
  return config
})

axios.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    const status = error.response?.status
    const message = status ? `服务器返回 ${status}` : '网络异常'
    return Promise.reject(new Error(message))
  },
)

const data = await axios.get('http://127.0.0.1:3010/hello')
console.log(data)

try {
  await axios.get('http://127.0.0.1:3010/missing')
} catch (error) {
  console.log(error.message)
}
