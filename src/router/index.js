// 模块六：Vue Router 路由配置
import { createWebHistory, createRouter } from "vue-router"

// 导入路由组件
import Articles from "../views/Articles.vue"
import MessageBoard from "../views/MessageBoard.vue"
import List from "../components/List.vue"
import Grid from "../components/Grid.vue"
import SingleArticle from "../components/SingleArticle.vue"
import Login from "../views/Login.vue"
import Mine from "../views/Mine.vue"
import NotFound from "../components/NotFound.vue"

// 模块六：制定路由规则
const routes = [
    // 重定向：根路径重定向到留言板
    { path: "/", redirect: "/messageboard" },
    // 动态路由匹配 - 文章详情页
    { path: "/article/:id", name: "article", component: SingleArticle, meta: { title: "热点文章" } },
    // 嵌套路由 - 文章列表页（含子路由：列表视图和网格视图）
    {
        path: "/articles", name: "hot", component: Articles,
        children: [
            // 路由重定向
            { path: "/articles", redirect: "/articles/list" },
            { path: "list", name: "list", component: List },
            { path: "grid", name: "grid", component: Grid },
        ],
        meta: { title: "热点文章" }
    },
    { path: "/messageboard", name: "messageboard", component: MessageBoard, meta: { title: "畅游福建" } },
    // 登录页面
    { path: "/login", name: "login", component: Login, meta: { title: "个人登录" } },
    // 个人中心（受路由守卫保护）
    { path: "/mine", name: "mine", component: Mine, meta: { title: "个人中心" } },
    // 404 页面
    { path: "/404", name: "404", component: NotFound, meta: { title: "404" } },
    // 模块六：通配符路由 - 未匹配的路径重定向到 404
    { path: "/:pathMatch(.*)", redirect: "/404" }
]

// 模块六：使用工厂函数创建路由
const router = createRouter({
    // 路由激活样式类名
    linkActiveClass: "link-dark",
    // HTML5 History 模式
    history: createWebHistory(),
    routes: routes
})

// 导出路由
export default router
