import axios from 'axios'

export const http = axios.create({
  baseURL: 'http://127.0.0.1:3000',
  timeout: 8000,
})

http.interceptors.request.use((config) => {
  // 登录后把 token 放在这里，每个请求都会带上：
  // config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response) {
      return Promise.reject(new Error(`服务器返回 ${error.response.status}`))
    }
    return Promise.reject(new Error('网络异常或超时'))
  },
)
