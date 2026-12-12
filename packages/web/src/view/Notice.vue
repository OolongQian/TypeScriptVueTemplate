<script setup lang="ts"> 

import { http } from '@/http'
import type { Notice } from 'shared'; 
import { ref } from 'vue';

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

</script>

<template>
    Notice Component
   
    <ul v-if="!loading">
        <li v-for="notice in notices" :key="notice.id">
            {{ notice.title }} - {{ notice.content }} - {{ notice.status }} - {{ notice.createdAt }}
        </li>
    </ul>

    <form @submit.prevent="createNotice">
        <input v-model="title" placeholder="标题" />
        <input v-model="content" placeholder="内容" />
        <button>发表</button>
    </form>

</template>
