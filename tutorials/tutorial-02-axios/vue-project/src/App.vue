<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { createPost, listPosts } from '@/api/post'
import type { Post } from '@/types/post'

const posts = ref<Post[]>([])
const title = ref('')
const loading = ref(false)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    posts.value = await listPosts()
  } catch (e) {
    error.value = e instanceof Error ? e.message : '请求失败'
  } finally {
    loading.value = false
  }
}

async function submit() {
  const text = title.value.trim()
  if (!text) {
    error.value = '先写一个标题'
    return
  }

  loading.value = true
  error.value = ''
  try {
    const created = await createPost(text)
    posts.value = [created, ...posts.value]
    title.value = ''
  } catch (e) {
    error.value = e instanceof Error ? e.message : '请求失败'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <main class="page">
    <h1>帖子</h1>

    <form @submit.prevent="submit">
      <input v-model="title" type="text" placeholder="写一个标题" />
      <button type="submit" :disabled="loading">发表</button>
    </form>

    <p>
      <button type="button" :disabled="loading" @click="load">重新加载</button>
    </p>

    <p v-if="loading">请求中…</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <p v-else>共 {{ posts.length }} 篇</p>

    <ul>
      <li v-for="post in posts" :key="post.id">
        <strong>{{ post.title }}</strong>
        <div>{{ post.body }}</div>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.page {
  max-width: 640px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
}

form {
  display: flex;
  gap: 8px;
}

input {
  flex: 1;
  padding: 8px;
}

button {
  padding: 8px 12px;
}

.error {
  color: #b00020;
}

li + li {
  margin-top: 12px;
}
</style>
