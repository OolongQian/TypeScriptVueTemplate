<script setup lang="ts">

import { NButton } from 'naive-ui'; 
import {http} from '@/http'


const logout = async () => { 
    await http.post('http://localhost:3000/lc/logout'); 
    localStorage.clear(); 
}


</script>

<template>
    Login Component
    <NButton @click="logout">测试账号登出</NButton>
</template>
