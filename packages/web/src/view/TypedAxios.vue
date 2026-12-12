<script setup lang="ts">

import { NButton } from 'naive-ui';
import {http} from '@/http'
import { ref } from 'vue';
import type { HealthResponse } from 'shared';

let typedData = ref<HealthResponse>({ status: 'error' });
const typedHealth = async () => {
    const response = await http.get('http://localhost:3000/typed-health')
    typedData.value = response.data;
}

</script>

<template>
    Typed Axios Hello World
    <NButton @click="typedHealth">Typed Health</NButton>
    <p>{{ typedData }}</p>
</template>