import { createRouter, createWebHistory } from 'vue-router'
// 注意：组件路径必须和实际文件一致！
import Home from '../views/Home.vue'
import InspirationGenerate from '../views/FZSJ/InspirationGenerate.vue'
import DetailModify from '../views/FZSJ/DetailModify.vue'
import ClothingTryOn from '../views/FZSJ/ClothingTryOn.vue'
import MarketingCopy from '../views/FZSJ/MarketingCopy.vue'
import CreatePage from '../views/CreatePage.vue' 
import InspirationGeneratesec from '../views/SNSJ/InspirationGenerate.vue'

const routes = [
  // 服装设计-灵感生成
  {
    path: '/fashion/inspiration',
    name: 'InspirationGenerate',
    component: InspirationGenerate
  },
  // 服装设计-细节修改
  {
    path: '/fashion/detail',
    name: 'DetailModify',
    component: DetailModify
  },
  // 服装设计-服装上身
  {
    path: '/fashion/tryon',
    name: 'ClothingTryOn',
    component: ClothingTryOn
  },
  // 服装设计-营销文案
  {
    path: '/fashion/marketing',
    name: 'MarketingCopy',
    component: MarketingCopy
  },
  {
    path: '/interior/inspiration',
    name: 'InspirationGeneratesec',
    component: InspirationGeneratesec
  },
  {
    path: '/',
    name: 'Home',
    component: Home // 首页路由
  },
  {
    path: '/create/:subject',
    name: 'CreatePage',
    component: CreatePage // 通用创作页路由（可选）
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL), // Vite必须加这个
  routes
})

export default router