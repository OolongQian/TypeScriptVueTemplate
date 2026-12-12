# step-1 表头和每一行

`NDataTable` 要两样东西。

`columns` 的每一项是一列。`title` 是表头上的字，`key` 是从这一行对象里取哪个字段。

`data` 是数组。每一项是一行。`key: 'name'` 就会显示这一项的 `name`。

```ts
const columns = [
  { title: '姓名', key: 'name' },
  { title: '年龄', key: 'age' },
]

const data = [
  { name: '小明', age: 18 },
  { name: '小红', age: 20 },
  { name: '小李', age: 19 },
]
```

```vue
<NDataTable :columns="columns" :data="data" />
```

在教程根目录运行 `npm run step-1`。页面上是一张两列、三行的表：小明 18，小红 20，小李 19。
