# step-5 响应失败时收成一句人话

`use` 可以接两个函数。第一个处理成功的响应，第二个处理失败。失败包括服务器返回 404、500，也包括连不上服务器。

先关掉上一步的服务，再运行本目录的 `server.js` 和 `client.js`。

`client.js` 里新增的是第二个函数：

```js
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
```

`/hello` 仍然成功。`/missing` 这个地址服务会回 404，于是走进第二个函数。

输出：

```text
{ message: '你好', token: 'Bearer demo-token' }
服务器返回 404
```

`error.response` 是服务器回过来的那包错误响应。连不上服务器时没有 `response`，这时用「网络异常」。

`return Promise.reject(...)` 不能省。这样 `await` 才会失败，下面的 `catch` 才能接到这句人话。
