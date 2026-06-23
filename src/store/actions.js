// 模块四：Vuex 状态管理 - actions 定义（结合 Axios 异步请求）
import axios from "axios"
export default {
    getState(context, item) {
        item.readNum += 1
        axios.put("http://localhost:3000/articleList/" + item.id, item)
            .then(data => {
                if (data.status === 200) {
                    context.commit('store', data.data)
                }
            })
    }
}
