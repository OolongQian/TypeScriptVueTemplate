# step-3 加载中

`:loading="loading"` 为 `true` 时，表格盖上一层加载动画，行先别动。

```ts
const loading = ref(false)

function reload() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 1000)
}
```

```vue
<NButton @click="reload">刷新</NButton>
<NDataTable :columns="columns" :data="data" :loading="loading" />
```

点「刷新」后等 1 秒。这 1 秒里表格是加载中，然后恢复。真正请求接口时，把 `loading.value = true` 放在请求前，请求结束后再设回 `false`。
