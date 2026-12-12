# step-2 守卫先执行，返回 true 就放行

守卫是一个带 `@Injectable()` 的类，实现 `canActivate`。`@UseGuards(PassGuard)` 把它挂到 `hello` 前面。

先关掉 step-1。在教程根目录运行 `npm run step-2`，然后：

```sh
curl http://127.0.0.1:3020/hello
```

`curl` 仍然得到：

```text
{"message":"你好"}
```

服务终端的顺序是：

```text
守卫：放行
方法：处理 /hello
```

`canActivate` 返回 `true`，Nest 才继续调用方法。这一步的守卫还没看请求内容，它只是证明自己跑在方法前面。
