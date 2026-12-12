# Naive UI 表格

`NDataTable` 用来把一组对象画成表格。`columns` 决定有哪些列，`data` 是每一行。

按顺序做。每一步只多一件事。上一步的页面还开着时，先在那个终端按 `Ctrl+C`。端口都是 `3040`。

| 步骤 | 你要学会的一件事 |
| --- | --- |
| step-1 | `columns` 是表头，`data` 是每一行 |
| step-2 | 用 `width` 和 `align` 调整一列 |
| step-3 | `:loading` 为 true 时表格显示加载中 |
| step-4 | `pagination` 让表格一页只显示几行 |
| step-5 | 用输入框过滤 `data`，表格跟着变 |
| step-6 | 列的 `render` 可以画出一个按钮 |

## 准备

依赖只装一次：

```sh
cd tutorials/tutorial-06-naive-ui-datatable
npm install
```

在这个目录启动某一步，例如：

```sh
npm run step-1
```

浏览器打开终端里的地址。要看的代码在 `step-1/src/App.vue`。
