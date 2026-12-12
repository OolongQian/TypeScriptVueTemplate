# step-4 看请求头再决定

`canActivate` 收到一个 `ExecutionContext`。HTTP 请求从这里拿：

```ts
const request = context.switchToHttp().getRequest()
const header = request.headers.authorization
```

Node 会把 `Authorization` 收成小写的 `authorization`。这一步只接受值正好是 `Bearer demo-token` 的请求。

先关掉上一步。在教程根目录运行 `npm run step-4`。

不带头：

```sh
curl -i http://127.0.0.1:3020/hello
```

状态码是 `403`。服务终端打印「守卫：没有正确的 token，拒绝」，方法没有执行。

带头：

```sh
curl -H 'Authorization: Bearer demo-token' http://127.0.0.1:3020/hello
```

得到：

```text
{"message":"你好"}
```

服务终端先打印「守卫：token 正确，放行」，再打印「方法：处理 /hello」。
