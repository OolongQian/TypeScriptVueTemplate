# step-2 响应拦截器先拿到响应

`axios.interceptors.response.use` 注册一个函数。响应回到你的代码之前，会先进入这个函数。

先关掉 step-1 的服务，再在本目录启动：

```sh
node server.js
```

另一个终端：

```sh
node client.js
```

`client.js`：

```js
import axios from 'axios'

axios.interceptors.response.use((response) => {
  console.log('拦截器先拿到响应，状态码是', response.status)
  return response
})

const response = await axios.get('http://127.0.0.1:3010/hello')
console.log('然后才到你的代码', response.data)
```

你会看到两行，顺序就是执行顺序：

```text
拦截器先拿到响应，状态码是 200
然后才到你的代码 { message: '你好' }
```

函数最后的 `return response` 不能省。你返回什么，`await axios.get(...)` 就得到什么。这里原样返回，所以下面仍然要写 `response.data`。
