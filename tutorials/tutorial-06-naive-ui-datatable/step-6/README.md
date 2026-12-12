# step-6 在一列里放按钮

表格的格子默认只显示 `row[key]` 的文字。想放按钮，就给这一列写 `render`。

`render` 不能写 `<NButton>`，因为这里是一个函数，不是模板。`h` 用来创建组件：

```ts
render(row: { name: string }) {
  return h(
    NButton,
    {
      size: 'small',
      onClick: () => {
        picked.value = row.name
      },
    },
    { default: () => '查看' },
  )
}
```

第一个参数是组件，第二个是属性和事件，第三个是按钮上的文字。`onClick` 就是模板里的 `@click`。

这一列的 `key` 写成 `actions`。数据里没有这个字段也没关系，因为格子的内容由 `render` 决定，不从行里取值。

运行 `npm run step-6`。每行右边有一个「查看」。点小红那一行，上面的文字变成「当前选择：小红」。
