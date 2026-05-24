<script setup lang="ts">
import { ConfigProvider } from 'ant-design-vue'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import AppLayout from './components/AppLayout.vue'

const theme = {
  token: {
    colorPrimary: '#064E3B',
    colorInfo: '#064E3B',
    borderRadius: 6,
  },
}
</script>

<template>
  <ConfigProvider :locale="zhCN" :theme="theme">
    <AppLayout>
      <RouterView />
    </AppLayout>
  </ConfigProvider>
</template>
