import axios from 'axios'

axios.interceptors.response.use((response) => {
  console.log('拦截器先拿到响应，状态码是', response.status)
  return response
})

const response = await axios.get('http://127.0.0.1:3010/hello')
console.log('然后才到你的代码', response.data)
console.log('然后才到你的代码', response.headers)
