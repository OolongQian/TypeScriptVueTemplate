# step-6 保护整个类，再放开个别接口

`@UseGuards(LoginGuard)` 写在类上，这个类里的每个方法都会先过守卫。

登录接口不能也要 token，否则用户永远登不进去。`@Public()` 在方法上贴一个标记。守卫先看标记，有标记就直接放行。

```ts
const IS_PUBLIC = 'isPublic'
const Public = () => SetMetadata(IS_PUBLIC, true)
```

`SetMetadata` 把 `isPublic: true` 记在方法上。守卫用 `Reflector` 把它读出来：

```ts
const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
  context.getHandler(),
  context.getClass(),
])
```

`getHandler()` 是当前方法，`getClass()` 是当前类。方法上的标记优先。

先关掉上一步。在教程根目录运行 `npm run step-6`。

`/login` 不带头也能进：

```sh
curl http://127.0.0.1:3020/login
```

```text
{"message":"这里不需要 token"}
```

`/profile` 不带头是 403。带头才返回：

```sh
curl -H 'Authorization: Bearer demo-token' http://127.0.0.1:3020/profile
```

```text
{"name":"测试账号"}
```

以后新增的接口默认都要登录。只有确实公开的接口，才加 `@Public()`。
