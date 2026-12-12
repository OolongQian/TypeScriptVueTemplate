# step-5 输入文字，表格只留匹配的行

表格绑定的是 `rows`，不是原始的 `data`。`rows` 是一个 `computed`：姓名里包含输入框文字的才留下。

```ts
const keyword = ref('')

const rows = computed(() => {
  return data.filter((row) => row.name.includes(keyword.value))
})
```

```vue
<NInput v-model:value="keyword" placeholder="按姓名筛选" />
<NDataTable :columns="columns" :data="rows" />
```

Naive UI 的输入框用 `v-model:value`，不是 `v-model`。

运行 `npm run step-5`。输入「小红」，表里只剩小红。删掉文字，三行都回来。原始数组 `data` 没有被删掉。
