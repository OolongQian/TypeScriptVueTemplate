# step-5 只保护一个方法

`@UseGuards(LoginGuard)` 写在哪个方法上，就只拦哪个方法。`hello` 上面没有它，所以谁都能访问。

先关掉上一步。在教程根目录运行 `npm run step-5`。

公开接口，不需要头：

```sh
curl http://127.0.0.1:3020/hello
```

```text
{"message":"你好"}
```

受保护的接口，不带头是 403：

```sh
curl -i http://127.0.0.1:3020/profile
```

带头才能进去：

```sh
curl -H 'Authorization: Bearer demo-token' http://127.0.0.1:3020/profile
```

```text
{"name":"测试账号"}
```

登录页这种谁都能打开的接口，就不要挂守卫。个人资料这种必须登录的接口，把守卫挂在那个方法上。
