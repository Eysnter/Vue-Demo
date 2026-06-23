<template>
    <div>
        <div class="list-group ps-5 pe-5 pt-5 pb-5">
            <!-- 模块三：v-for 列表渲染文章列表 -->
            <div class="list-group-item list-group-item-action d-flex gap-3 py-3"
                 style="cursor:pointer"
                 v-for="(item, index) in articleList" :key="item.id"
                 v-on:click="goArticle(item)">
                <img src="../assets/img/message.png" alt="twbs" width="32" height="32"
                     class="rounded-circle flex-shrink-0">
                <div class="d-flex gap-2 w-100 justify-content-between">
                    <div>
                        <h6 class="mb-0">{{ item.title }}</h6>
                        <p class="mb-0 opacity-75">{{ item.introduce }}</p>
                    </div>
                    <small class="opacity-50 text-nowrap">
                        <p>作者：{{ item.author }}</p>
                        <p>阅读量：{{ item.readNum }}</p>
                    </small>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
// 模块五：导入 Vuex 辅助函数
import { mapMutations, mapActions } from 'vuex'

export default {
    // 模块五：通过 props 接收父组件传递的文章列表
    props: ['articleList'],
    methods: {
        // 模块五：映射 Vuex mutations 和 actions
        ...mapMutations(['store']),
        ...mapActions(['getState']),
        // 模块六：编程式导航
        goArticle(item) {
            // 模块五：调用 Vuex action 更新阅读量
            this.getState(item)
            this.$router.push("/article/" + item.id)
        }
    }
}
</script>
