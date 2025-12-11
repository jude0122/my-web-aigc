import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 引入路由
import { createPinia } from 'pinia' // 引入Pinia

// 引入Element Plus和样式（必须！否则组件不显示）
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// 引入Element Plus图标（之前可能漏了，导致图标不显示）
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)

// 注册Element Plus图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 全局注册依赖
app.use(createPinia())
app.use(router)
app.use(ElementPlus)

app.config.warnHandler = (msg, vm, trace) => {
  console.error('[Vue Warn]', msg, trace)
}
app.config.errorHandler = (err, vm, info) => {
  console.error('[Vue Error]', err, info)
}

app.mount('#app')