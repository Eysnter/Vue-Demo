<template>
    <!-- 模块七：JavaScript 动画钩子函数 -->
    <transition @before-enter="before" @enter="enter">
        <div class="container my-5 whitebg" v-show="show">
            <div class="row p-4 pt-lg-5 pb-lg-5 align-items-center rounded-3 border shadow-lg">
                <div class="col-lg-12 p-3 p-lg-5 pt-lg-3">
                    <h1 class="display-4 mb-4 fw-bold lh-1">
                        {{ articleInfo.title }}
                    </h1>

                    <!-- 模块五：Vuex 状态展示 -->
                    <div class="bg-light p-2 pt-4 mt-4 mb-4 rounded" v-if="overview.introduce">
                        <p class="d-flex justify-content-between">
                            <small>{{ overview.introduce }}</small>
                            <small style="min-width: 150px; text-align: right;">
                                作者：{{ overview.author }}
                                / 热度
                                <!-- 模块三：v-for 渲染热度图标 -->
                                <img v-for="(item, index) in hot" :key="index" src="../assets/img/hot.svg" width="12">
                            </small>
                        </p>
                    </div>

                    <!-- 模块二：v-html 渲染富文本内容 -->
                    <p class="lead" style="line-height: 1.8" v-html="articleInfo.content"></p>
                    <div class="d-grid gap-2 d-md-flex justify-content-end mb-4 mb-lg-3">
                        <!-- 模块三：v-on 事件处理 -->
                        <button type="button" class="btn btn-success btn-lg px-4" v-on:click="back">返回</button>
                    </div>
                </div>
            </div>
        </div>
    </transition>
</template>

<script>
// 模块五：导入 Vuex 辅助函数
import { mapState, mapGetters } from "vuex"
import mockData from '../mock/data.json'

export default {
    created() {
        this.getArticle()
    },
    data() {
        return {
            articleInfo: {},
            show: false,
        }
    },
    // 模块四：生命周期钩子 - mounted
    mounted() {
        this.show = true
    },
    methods: {
        // 模块六：编程式导航 - 返回文章列表
        back() {
            if (window.history.length > 1) {
                this.$router.back()
            } else {
                this.$router.push("/articles/list")
            }
        },
        // 模块四：获取文章数据（使用 Mock 数据模拟）
        getArticle() {
            const id = parseInt(this.$route.params.id)
            const article = mockData.article.find(a => a.id === id)
            if (article) {
                this.articleInfo = article
            }

            // 实际项目中使用 axios：
            // this.axios.get("http://localhost:3000/article/" + this.$route.params.id)
            //     .then((response) => {
            //         if (response.status === 200) {
            //             this.articleInfo = response.data
            //         }
            //     })
        },
        // 模块七：JavaScript 动画钩子 - before-enter
        before(el) {
            el.style.transform = "translateX(100%)"
        },
        // 模块七：JavaScript 动画钩子 - enter
        enter(el, done) {
            el.offsetTop
            el.style.transform = "translateX(0px)"
            el.style.transition = "all 0.5s ease"
            done()
        }
    },
    // 模块五：Vuex 计算属性映射
    computed: {
        ...mapState(['overview']),
        ...mapGetters(['hot'])
    }
}
</script>

<style scoped>
.lead {
    text-indent: 2em;
}
</style>
