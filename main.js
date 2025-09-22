import { createApp } from 'vue'
import App from './App.vue'
import './CSS/main.css'
import router from './router/index'
import ElementPlus from 'element-plus'
// 创建vue实例
const app=createApp(App)
app.use(router).use(ElementPlus)
// 挂载实例
app.mount('#app')


