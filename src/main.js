import { createApp } from 'vue'
import App from './App.vue'
// 模块四：导入 axios 和 vue-axios
import axios from 'axios'
import VueAxios from 'vue-axios'
// 模块六：导入路由（含权限控制）
import router from './router/permission.js'
// 模块七：导入 animate.css 动画库
import 'animate.css'
// 模块五：导入 Vuex Store
import store from './store/index.js'

const app = createApp(App)

// 模块四：注册 vue-axios 插件
app.use(VueAxios, axios)
// 模块六：注册路由
app.use(router)
// 模块五：注册 Vuex Store
app.use(store)

// 模块四：Axios 请求拦截器
axios.interceptors.request.use(function (config) {
    if (config.data) {
        config.data.time = Date.now()
    }
    return config
}, function (err) {
    console.error(err)
})

app.mount('#app')
