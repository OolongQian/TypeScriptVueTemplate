# step-6 放进自己的 axios 实例

前几步把拦截器注册在 axios 本体上，程序里所有 `axios.get` 都会走它们。实际项目里用 `axios.create` 做一个自己的实例，拦截器只对这个实例生效。

先关掉上一步的服务，再运行本目录的 `server.js` 和 `client.js`。

`client.js`：

```js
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
```

输出和 step-5 一样：

```text
{ message: '你好', token: 'Bearer demo-token' }
服务器返回 404
```

这里多了两件事：

- `baseURL` 是公共前缀。`http.get('/hello')` 的真实地址是 `http://127.0.0.1:3010/hello`。
- `timeout: 5000` 表示超过 5 秒还没回来，就走进失败那个函数，消息是「网络异常」。

以后业务代码只 `import { http }`，然后 `http.get`、`http.post`。token、取 `data`、错误文案都留在创建实例的这一个文件里。
