<!-- This component calls health endpoint of server -->
<script setup lang="ts">

import { NButton } from 'naive-ui';
import axios from 'axios';
import { ref } from 'vue';

let data = ref<string>('have not initialized yet.');

const health = async () => {
    const response = await axios.get('http://localhost:3000/health')
    data.value = response.data;
}

</script>

<template>
    Axios Hello World
    <NButton @click="health">Health</NButton>
    <p>{{ data }}</p>
</template>