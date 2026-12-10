<script setup lang="ts">

import { NButton } from 'naive-ui'; 
import axios from 'axios'

const mockLogin = async () => { 
    axios.post('http://localhost:3000/lc/mockLogin'); 
}


</script>

<template>
    Login Component
    <NButton @click="mockLogin">测试账号登录</NButton>
</template>
