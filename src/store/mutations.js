// 模块五：Vuex 状态管理 - mutations 定义
export default {
    store(state, overview) {
        state.overview.author = overview.author
        state.overview.introduce = overview.introduce
        state.overview.readNum = overview.readNum
    }
}
