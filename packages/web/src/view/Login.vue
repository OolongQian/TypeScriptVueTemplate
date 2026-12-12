<script setup lang="ts">

import { NButton } from 'naive-ui'; 
import { http } from '@/http'

const mockLogin = async () => { 
    // receive and save session_id. 
    const response = await http.post<string>('http://localhost:3000/lc/mockLogin'); 
    const session_id: string = response.data; 
    localStorage.setItem('session', session_id); 
}


</script>

<template>
    Login Component
    <NButton @click="mockLogin">测试账号登录</NButton>
</template>
