<script setup lang="ts"> 

import { http } from '@/http'
import type { Notice } from 'shared'; 
import { ref } from 'vue';
import { NDataTable, NButton, NInput } from 'naive-ui'
import type { DataTableColumns } from 'naive-ui';

let notices = ref<Notice[]>([]);
let loading = ref<boolean>(true); 
const getNotices = async () => {
    loading.value = true; 
    const response = await http.get('http://localhost:3000/notices')
    notices.value = response.data;
    loading.value = false; 
}
getNotices(); 

const title = ref(''); 
const content = ref(''); 
const createNotice = async () => { 
    const notice : Notice = {
        id: 3, 
        title: title.value, 
        content: content.value, 
        status: 'active', 
        createdAt: new Date()
    } 
    await http.post('http://localhost:3000/notices', notice)
    getNotices(); 
}

const columns : DataTableColumns<Notice> = [
    {key: 'title', title: '标题', width: 250}, 
    {key: 'content', title: '内容'},
    {key: 'status', title: '状态'}, 
    {key: 'createdAt', title: '创建时间'}
]


</script>

<template>
    Notice Component
   
    <!-- <ul v-if="!loading">
        <li v-for="notice in notices" :key="notice.id">
            {{ notice.title }} - {{ notice.content }} - {{ notice.status }} - {{ notice.createdAt }}
        </li>
    </ul> -->

    <!-- <form @submit.prevent="createNotice">
        <input v-model="title" placeholder="标题" />
        <input v-model="content" placeholder="内容" />
        <button>发表</button>
    </form> -->

    <!-- use naive-ui to pretty list all the notices. -->
    <NDataTable :columns="columns" :data="notices" />

    <form @submit.prevent="createNotice" class="notice-form">
        <NInput v-model:value="title" placeholder="标题" />
        <NInput v-model:value="content" placeholder="内容" />
        <NButton attr-type="submit" type="primary">发表</NButton>
    </form>
    
</template>

<style scoped>
.notice-form {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
}
.notice-form :deep(.n-input) {
  width: 240px;
}
</style>
