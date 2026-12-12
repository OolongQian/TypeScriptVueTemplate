# step-2 列的宽度和对齐

在年龄那一列上多写两个字段。其它列不动。

```ts
{ title: '年龄', key: 'age', width: 80, align: 'right' as const }
```

`width: 80` 是这一列 80 像素宽。`align: 'right'` 让数字靠右。还可以写 `'left'` 和 `'center'`。

`as const` 只是告诉 TypeScript：这里的 `'right'` 就是这一个字，不是随便的字符串。

先关掉 step-1，再运行 `npm run step-2`。年龄列变窄，数字在格子右边。
