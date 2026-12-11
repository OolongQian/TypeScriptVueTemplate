# step-1 先看清 axios 返回了什么

这一步没有拦截器。先记住一次请求拿回来的是一整包响应，服务器给的内容只是其中的 `data`。

终端 1：

```sh
node server.js
```

终端 2：

```sh
node client.js
```

`client.js`：

```js
import axios from 'axios'

const response = await axios.get('http://127.0.0.1:3010/hello')

console.log('状态码', response.status)
console.log('数据', response.data)
```

你会看到：

```text
状态码 200
数据 { message: '你好' }
```

`response` 里还有 `headers`、`config` 这些字段。页面或业务代码通常只想要 `data`。后面的拦截器就是用来在中间处理这包响应的。
