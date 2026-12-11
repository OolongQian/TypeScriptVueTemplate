# step-4 请求拦截器：出门前加上 token

请求拦截器在请求发出去之前运行。这里给每个请求加上 `Authorization` 头。服务把收到的头放进 JSON，方便你看见。

先关掉上一步的服务，再运行本目录的 `server.js` 和 `client.js`。

`client.js`：

```js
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
```

输出：

```text
{ message: '你好', token: 'Bearer demo-token' }
```

`config` 是这次请求的配置，里面有网址、请求头、超时。改完必须 `return config`，请求才会带着你的修改发出去。

`axios.get` 那一行没有写 token。token 写在拦截器里，以后再发别的请求也会带上。
