<script setup lang="ts">
import { NDataTable } from 'naive-ui'

const columns = [
  { title: '姓名', key: 'name' },
  { title: '年龄', key: 'age' },
]

const data = [
  { name: '小明', age: 18 },
  { name: '小红', age: 20 },
  { name: '小李', age: 19 },
  { name: '小周', age: 21 },
  { name: '小吴', age: 22 },
]
</script>

<template>
  <main>
    <h1>同学</h1>
    <NDataTable :columns="columns" :data="data" :pagination="{ pageSize: 2 }" />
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
