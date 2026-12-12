<script setup lang="ts">
import { computed, ref } from 'vue'
import { NDataTable, NInput } from 'naive-ui'

const columns = [
  { title: '姓名', key: 'name' },
  { title: '年龄', key: 'age' },
]

const data = [
  { name: '小明', age: 18 },
  { name: '小红', age: 20 },
  { name: '小李', age: 19 },
]

const keyword = ref('')

const rows = computed(() => {
  return data.filter((row) => row.name.includes(keyword.value))
})
</script>

<template>
  <main>
    <h1>同学</h1>
    <p>
      <NInput v-model:value="keyword" placeholder="按姓名筛选" />
    </p>
    <NDataTable :columns="columns" :data="rows" />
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
