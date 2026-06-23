// 模块五：Vuex 状态管理 - getters 定义（计算属性）
export default {
    hot(state) {
        // 每100阅读量为1级热度，最高5级
        const n = Math.ceil(state.overview.readNum / 100)
        return n < 5 ? n : 5
    }
}
