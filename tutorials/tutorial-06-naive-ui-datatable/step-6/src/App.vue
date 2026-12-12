<script setup lang="ts">
import { h, ref } from 'vue'
import { NButton, NDataTable } from 'naive-ui'

const picked = ref('还没有选择')

const columns = [
  { title: '姓名', key: 'name' },
  { title: '年龄', key: 'age' },
  {
    title: '操作',
    key: 'actions',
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
    },
  },
]

const data = [
  { name: '小明', age: 18 },
  { name: '小红', age: 20 },
  { name: '小李', age: 19 },
]
</script>

<template>
  <main>
    <h1>同学</h1>
    <p>当前选择：{{ picked }}</p>
    <NDataTable :columns="columns" :data="data" />
  </main>
</template>

<style>
main {
  max-width: 720px;
  margin: 0 auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
}

h1 {
  font-size: 20px;
}
</style>
