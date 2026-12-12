<script setup lang="ts">

import { http } from '@/http'
import { NButton, NResult, NSpin } from 'naive-ui';

const mockLogin = async () => { 
    // receive and save session_id. 
    const response = await http.post<string>('http://localhost:3000/lc/mockLogin'); 
    const session_id: string = response.data; 
    localStorage.setItem('session', session_id); 
}


</script>

<template>
    <NResult status="info" title="开发环境">
        <template #footer>
          <NButton type="primary" @click="mockLogin">测试账号登录</NButton>
        </template>
    </NResult>
</template>
