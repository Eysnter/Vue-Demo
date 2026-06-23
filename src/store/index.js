// 模块五：Vuex 状态管理 - Store 入口
import { createStore } from 'vuex'
import state from './state'
import mutations from './mutations'
import actions from './actions'
import getters from './getters'

export default createStore({
    state,
    mutations,
    actions,
    getters
})
