# step-4 一页只显示几行

数据有 5 行。`pagination` 告诉表格每页只画 2 行，底下出现翻页。

```vue
<NDataTable :columns="columns" :data="data" :pagination="{ pageSize: 2 }" />
```

运行 `npm run step-4`。第一页是小明、小红。点页码 2，变成小李、小周。页码 3 只有小吴。

`data` 仍然是完整的 5 条。分页只是这一页画哪几条，没有把数组切短。
