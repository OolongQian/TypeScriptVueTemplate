<script setup lang="ts">
import { ref } from 'vue'
import { NButton, NDataTable } from 'naive-ui'

const columns = [
  { title: '姓名', key: 'name' },
  { title: '年龄', key: 'age' },
]

const data = [
  { name: '小明', age: 18 },
  { name: '小红', age: 20 },
  { name: '小李', age: 19 },
]

const loading = ref(false)

function reload() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 1000)
}
</script>

<template>
  <main>
    <h1>同学</h1>
    <p><NButton @click="reload">刷新</NButton></p>
    <NDataTable :columns="columns" :data="data" :loading="loading" />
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
