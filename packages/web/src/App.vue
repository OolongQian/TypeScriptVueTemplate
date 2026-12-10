<script setup lang="ts">
import { NButton, NLayout, NLayoutContent, NLayoutHeader, NLayoutSider, NMenu } from 'naive-ui';

</script>

<template>
  <NLayout>
    <NLayoutHeader>
      This is header. 
    </NLayoutHeader>
    <NLayout has-sider>
      <NLayoutSider>
        This is sider. <br/>
        <RouterLink to="/example">Example</RouterLink><br/>
        <RouterLink to="/login">Login</RouterLink><br/>
        <RouterLink to="/logout">Logout</RouterLink><br/>
        <RouterLink to="/notice">Notice</RouterLink><br/>
        <RouterLink to="/axios">Axios</RouterLink><br/>
        <RouterLink to="/typed-axios">Typed Axios</RouterLink><br/>
      </NLayoutSider>
      <NLayoutContent>
        This is content. <br/>
        <RouterView />
      </NLayoutContent>
    </NLayout>
  </NLayout>
</template>

<style scoped>
</style>

