# step-1 请求直接进入方法

这一步没有守卫。请求到来之后，Nest 调用 `hello`。

终端 1，在教程根目录 `tutorials/tutorial-04-guard`：

```sh
npm run step-1
```

终端 2：

```sh
curl http://127.0.0.1:3020/hello
```

`curl` 打印：

```text
{"message":"你好"}
```

运行服务的终端会多一行：

```text
方法：处理 /hello
```

`@Controller()` 表示这个类负责处理请求。`@Get('hello')` 表示 `GET /hello` 交给 `hello`。后面的守卫会插在「请求到达」和「方法执行」之间。
