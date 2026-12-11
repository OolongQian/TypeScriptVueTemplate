import axios from 'axios'

const response = await axios.get('http://127.0.0.1:3010/hello')

console.log('状态码', response.status)
console.log('数据', response.data)
