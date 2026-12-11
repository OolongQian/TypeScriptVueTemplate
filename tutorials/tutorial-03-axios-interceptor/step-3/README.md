# step-3 在拦截器里只交出 data

还是响应拦截器。这一步把返回值从整包 `response` 改成 `response.data`。

先关掉上一步的服务，再运行本目录的 `server.js` 和 `client.js`。

`client.js`：

```js
import axios from 'axios'

axios.interceptors.response.use((response) => {
  return response.data
})

const data = await axios.get('http://127.0.0.1:3010/hello')
console.log(data)
```

输出：

```text
{ message: '你好' }
```

`await axios.get(...)` 现在直接是 `{ message: '你好' }`。调用的地方不用再写 `.data`。每个请求都会这样，因为拦截器注册了一次，就对后面的请求生效。
