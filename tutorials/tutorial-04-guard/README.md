# NestJS Guard

Guard（守卫）在控制器方法执行之前运行。它回答一个问题：这次请求让不让进。返回 `true` 就放行，返回 `false` 就是 403，方法不会执行。

按顺序做。每一步只多一件事。上一步的服务还开着时，先在那个终端按 `Ctrl+C`。端口都是 `3020`。

| 步骤 | 你要学会的一件事 |
| --- | --- |
| step-1 | 没有守卫时，请求直接进入方法 |
| step-2 | 守卫先执行，返回 `true` 后方法才运行 |
| step-3 | 返回 `false` 时，Nest 响应 403，方法不运行 |
| step-4 | 从请求里读 `Authorization` 头，再决定放行或拒绝 |
| step-5 | `@UseGuards` 可以只挂在某一个方法上 |
| step-6 | 挂在类上就是保护全部方法，`@Public()` 用来放开其中某一个 |

## 准备

依赖只装一次：

```sh
cd tutorials/tutorial-04-guard
npm install
```

每一步都在这个目录里启动。例如第一步：

```sh
npm run step-1
```

另一个终端用 `curl` 发请求。每一步的 README 里写了要执行的命令，以及你会看到的结果。要看的代码在对应的 `step-x/main.ts` 里。
