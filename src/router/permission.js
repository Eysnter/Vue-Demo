// 模块六：路由权限控制模块
import router from "./index.js"

// 模块六：动态路由规则（登录后根据权限动态添加）
const dynamicRoutes = [
    // 个人信息路由
    {
        path: "info",
        name: "info",
        // 模块六：路由的懒加载，提高性能
        component: () => import('../components/Info.vue'),
        meta: {
            // 标识是否是二级路由
            isChildPage: true,
            title: "个人信息"
        }
    },
    // 管理中心路由
    {
        path: "admin",
        name: "admin",
        component: () => import('../components/Admin.vue'),
        meta: {
            isChildPage: true,
            title: "管理中心"
        }
    }
]

// 模块六：路由前置守卫 - 判断登录权限
router.beforeEach((to, from, next) => {
    // 获取离线存储 token
    const token = sessionStorage.getItem("token")
    // 使用 JSON.parse 将 router 转变成对象类型，加 null 保护
    const rules = JSON.parse(sessionStorage.getItem("router")) || []

    if (token) {
        // 根据本地存储用户权限过滤出相应的动态路由
        const routerRules = dynamicRoutes.filter(item => rules.includes(item.name))
        // 把过滤出来的动态路由添加到路由表中（先检查是否已注册，避免重复添加）
        routerRules.forEach(item => {
            if (!router.hasRoute(item.name)) {
                // 增加到 mine 子路由下
                router.addRoute("mine", item)
            }
        })
        next()
        return
    }
    else {
        // 如果不存在 token，访问个人中心则被强制跳转登录页
        if (to.name == "mine") {
            next({ name: "login" })
            return
        }
        // 除个人中心以外的页面被放行
        else {
            next()
            return
        }
    }
})

// 模块六：路由后置守卫 - 修改页面标题
router.afterEach(to => {
    document.title = to.meta.title || "畅游福建"
})

export default router
