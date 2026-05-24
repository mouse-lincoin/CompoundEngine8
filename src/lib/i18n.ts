import { createI18n } from 'vue-i18n'

const messages = {
  zh: {
    app: {
      title: 'Compound Engine 8',
      disclaimer: '本产品不构成投资建议',
    },
    nav: {
      dashboard: '仪表盘',
      snowball: '复利雪球',
      moat: '护城河分析',
    },
  },
}

const i18n = createI18n({
  legacy: false,
  locale: 'zh',
  fallbackLocale: 'zh',
  messages,
})

export default i18n
