# step-3 返回 false，方法不会执行

和上一步同一结构，只把返回值改成 `false`。

先关掉上一步。在教程根目录运行 `npm run step-3`，然后：

```sh
curl -i http://127.0.0.1:3020/hello
```

`-i` 会连响应头一起打印。状态码是 403：

```text
HTTP/1.1 403 Forbidden
```

响应体是：

```text
{"message":"Forbidden resource","error":"Forbidden","statusCode":403}
```

服务终端只有：

```text
守卫：拒绝
```

没有「方法：处理 /hello」。返回 `false` 时，Nest 直接拒绝这次请求，控制器方法不会被调用。
