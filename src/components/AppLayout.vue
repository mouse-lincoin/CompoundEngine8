<script setup lang="ts">
import { Layout, Menu } from 'ant-design-vue'
import type { MenuProps } from 'ant-design-vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { Header, Content, Footer } = Layout
const router = useRouter()
const route = useRoute()
const { t } = useI18n()

const menuItems = [
  { key: '/', label: t('nav.dashboard') },
  { key: '/snowball', label: t('nav.snowball') },
  { key: '/moat', label: t('nav.moat') },
]

const handleMenuSelect: MenuProps['onSelect'] = (info) => {
  router.push(String(info.key))
}
</script>

<template>
  <Layout class="min-h-screen">
    <Header class="flex items-center bg-forest px-6">
      <div class="text-white font-semibold text-lg mr-8">
        {{ t('app.title') }}
      </div>
      <Menu
        :selected-keys="[route.path]"
        mode="horizontal"
        theme="dark"
        :items="menuItems"
        class="flex-1 border-0 min-w-0 layout-menu"
        @select="handleMenuSelect"
      />
    </Header>
    <Content class="p-6 bg-slate-50">
      <slot></slot>
    </Content>
    <Footer class="text-center text-slate-500 text-sm py-4">
      {{ t('app.disclaimer') }}
    </Footer>
  </Layout>
</template>
