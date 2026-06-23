<template>
    <!-- 模块六：个人中心页面 -->
    <div>
        <nav class="py-2 bg-light border-bottom">
            <div class="container d-flex flex-wrap">
                <ul class="nav me-auto">
                    <!-- 模块三：v-for 动态渲染子路由导航 -->
                    <li class="nav-item" v-for="(item, index) in childRoutes" :key="index">
                        <router-link class="nav-link link-secondary px-2" :to="item.path">
                            <div>{{ item.meta.title }}</div>
                        </router-link>
                    </li>
                    <!-- 模块三：v-on 点击事件 - 退出登录 -->
                    <li class="nav-item nav-link link-secondary px-2" @click="logOut">
                        退出登陆
                    </li>
                </ul>
            </div>
        </nav>
        <!-- 模块六：嵌套路由出口 -->
        <router-view></router-view>
    </div>
</template>

<script>
export default {
    name: 'Mine',
    data() {
        return {
            // 用一个响应式标记来触发 childRoutes 重新计算
            routeVersion: 0
        }
    },
    // 模块二：计算属性
    computed: {
        childRoutes() {
            // 依赖 routeVersion 以保证响应式更新
            this.routeVersion
            // 获取所有标记为子页面的路由
            return this.$router.getRoutes().filter((item) => {
                return item.meta.isChildPage
            })
        },
    },
    methods: {
        // 模块六：退出登录 - 清除 token 和动态路由
        logOut() {
            let flag = confirm("确定要退出吗？")
            if (flag) {
                if (sessionStorage.getItem("token") != null) {
                    sessionStorage.removeItem("token")
                }
                if (sessionStorage.getItem("router") != null) {
                    sessionStorage.removeItem("router")
                }
                // 模块六：移除动态路由（先检查是否存在）
                if (this.$router.hasRoute("info")) {
                    this.$router.removeRoute("info")
                }
                if (this.$router.hasRoute("admin")) {
                    this.$router.removeRoute("admin")
                }
                // 触发响应式更新
                this.routeVersion++
                this.$router.push("/")
            }
        },
    },
}
</script>
