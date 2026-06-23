<template>
    <div>
        <!-- 模块六：嵌套路由 - 文章子导航 -->
        <nav class="py-2 bg-light border-bottom">
            <div class="container d-flex flex-wrap">
                <ul class="nav me-auto">
                    <li class="nav-item">
                        <!-- 模块六：router-link 导航 -->
                        <router-link to="/articles/list" class="nav-link link-secondary px-2">
                            推荐好文
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/articles/grid" class="nav-link link-secondary px-2">
                            热门景点
                        </router-link>
                    </li>
                </ul>
            </div>
        </nav>

        <!-- 模块六：嵌套路由出口 + 模块七：Animate.css 动画 -->
        <router-view v-slot="{ Component }">
            <transition enter-active-class="animate__animated animate__fadeInRight"
                        leave-active-class="animate__animated animate__fadeOutLeft absolute">
                <component :is="Component" :articleList="articleList" />
            </transition>
        </router-view>
    </div>
</template>

<script>
import mockData from '../mock/data.json'

export default {
    name: 'Articles',
    data() {
        return {
            articleList: []
        }
    },
    // 模块四：生命周期钩子 - created
    created() {
        this.getArticle()
    },
    methods: {
        // 模块四：获取文章列表数据（使用 Mock 数据模拟）
        getArticle() {
            this.articleList = mockData.articleList

            // 实际项目中使用 axios：
            // this.axios.get('http://localhost:3000/articleList')
            //     .then(response => {
            //         if (response.status == 200) {
            //             this.articleList = response.data
            //         }
            //     })
        }
    }
}
</script>

<style>
.absolute {
    position: absolute;
}
</style>
