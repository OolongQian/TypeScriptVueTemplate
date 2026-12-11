# Axios 拦截器

拦截器是两个函数：请求出门时经过一次，响应回来时再经过一次。注册好之后，这个 axios 发出的每个请求都会走它们。

按顺序做。每一步只多一件事。上一步的 `server.js` 还开着时，先在那个终端按 `Ctrl+C` 关掉。端口都是 `3010`。

| 步骤 | 你要学会的一件事 |
| --- | --- |
| step-1 | axios 返回的是一整包响应，数据在 `response.data` 里 |
| step-2 | 响应拦截器比你的代码先拿到这包响应 |
| step-3 | 在拦截器里 `return response.data`，后面就不用再写 `.data` |
| step-4 | 请求拦截器在请求出门前改请求，例如加上 token |
| step-5 | 响应失败时，拦截器把错误收成一句人话 |
| step-6 | 用 `axios.create` 把上面两件事装进自己的实例 |

## 准备

在本目录安装一次 axios，六个步骤共用：

```sh
cd tutorials/tutorial-03-axios-interceptor
npm install
```

每一步都是两个终端。以 step-1 为例：

```sh
cd tutorials/tutorial-03-axios-interceptor/step-1
node server.js
```

```sh
cd tutorials/tutorial-03-axios-interceptor/step-1
node client.js
```

`server.js` 只是一个会回答的小服务。要看的是 `client.js`。
