# 畅游福建 — Vue 3 基础教程综合实战项目

> 本项目是一个基于 **Vue 3 + Vite** 的前端教学实战项目，以"福建旅游"为主题，贯穿 Vue 3 核心基础知识（模块二至模块七），帮助学习者在真实项目场景中掌握 Vue 的各项核心能力。

---

## 技术栈

| 层级 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 前端框架 | Vue 3 | ^3.5.25 | 使用 Options API |
| 构建工具 | Vite | ^7.3.1 | 开发服务器与生产构建 |
| 路由管理 | Vue Router | ^5.1.0 | HTML5 History 模式 |
| 状态管理 | Vuex | ^4.1.0 | 集中式状态管理 |
| HTTP 客户端 | Axios | ^1.18.1 | 异步请求（配合 vue-axios） |
| 动画库 | Animate.css | ^4.1.1 | CSS 动画库 |
| UI 框架 | Bootstrap | 本地打包 | 响应式布局与表单样式 |

---

## 项目结构

```
kaikai/
├── index.html                          # SPA 入口
├── package.json                        # 项目配置与依赖
├── vite.config.js                      # Vite 构建配置
├── data.json                           # json-server Mock 数据
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
└── src/
    ├── main.js                         # 应用入口（注册路由、Store、插件）
    ├── App.vue                         # 根组件（导航栏 + 路由出口 + 底部栏）
    │
    ├── router/
    │   ├── index.js                    # 路由规则定义
    │   └── permission.js               # 路由守卫与动态路由权限控制
    │
    ├── store/                          # Vuex 状态管理
    │   ├── index.js                    # Store 入口
    │   ├── state.js                    # 状态定义
    │   ├── mutations.js                # 同步修改
    │   ├── actions.js                  # 异步操作（Axios）
    │   └── getters.js                  # 计算属性（热度算法）
    │
    ├── views/                          # 页面级组件
    │   ├── MessageBoard.vue            # 留言板页面
    │   ├── Articles.vue                # 文章列表页面（嵌套路由）
    │   ├── Login.vue                   # 登录页面
    │   ├── Mine.vue                    # 个人中心（受保护路由）
    │   └── HotArticles.vue             # 热点文章卡片页面
    │
    ├── components/                     # 功能组件
    │   ├── Comments.vue                # 留言评论列表（点赞/匿名/时间戳）
    │   ├── Title.vue                   # 通用标题组件（具名插槽）
    │   ├── MessageList.vue             # 留言列表（Props 接收数据）
    │   ├── MessageForm.vue             # 留言表单（v-model 双向绑定）
    │   ├── List.vue                    # 文章列表视图（Vuex 集成）
    │   ├── Grid.vue                    # 热门景点网格视图
    │   ├── SingleArticle.vue           # 文章详情页（JS 动画钩子）
    │   ├── NotFound.vue                # 404 页面
    │   ├── Info.vue                    # 个人信息（懒加载）
    │   └── Admin.vue                   # 管理中心（懒加载）
    │
    ├── mock/
    │   └── data.json                   # 本地 Mock 数据
    │
    └── assets/
        ├── css/
        │   └── bootstrap.css           # Bootstrap 样式
        └── img/                        # 图片资源
```

---

## 模块知识点覆盖

### 模块二：数据绑定与响应式

**涉及文件：** `MessageBoard.vue`、`Comments.vue`、`Title.vue`

| 知识点 | 代码位置 | 说明 |
|--------|----------|------|
| 插值表达式 `{{ }}` | `Comments.vue` | 渲染用户名、留言内容、点赞数 |
| `v-bind` 属性绑定 | `Comments.vue` | 动态绑定 `src`、`class`、`id` |
| `v-model` 双向绑定 | `MessageBoard.vue` | 表单输入框、单选框、复选框、文本域 |
| `v-model` 修饰符 | `MessageBoard.vue` | 表单数据自动 trim 处理 |
| `v-text` / `v-html` | `SingleArticle.vue` | `v-html` 渲染富文本文章内容 |
| 计算属性 `computed` | `MessageBoard.vue` | `tip` 计算属性（getter/setter）格式化用户预览 |
| 侦听器 `watch` | `MessageBoard.vue` | 监听 `message.content` 长度，实时显示输入提示（`immediate: true`） |

```html
<!-- 计算属性 getter/setter 示例 -->
<input v-model="tip" placeholder="姓名,男性,name@email.com">

<!-- watch 侦听器示例 -->
<p :class="['list-group-item', promptSty]">{{ promptMsg }}</p>
```

```javascript
// 计算属性 - getter/setter
computed: {
    tip: {
        get() {
            let gender = this.message.gender == 0 ? "女" : "男"
            let name = this.message.unnamed ? "匿名" : this.message.name
            return name + "," + gender + "," + this.message.email
        },
        set(val) {
            let arr = val.split(",")
            this.message.name = arr[0]
            this.message.gender = arr[1] == "女" ? "0" : "1"
            this.message.email = arr[2]
        }
    }
}

// watch 侦听器 - immediate 立即执行
watch: {
    "message.content": {
        handler(newVal) {
            if (newVal.length <= 20) {
                this.promptMsg = "输入内容不少于20个字符"
                this.promptSty = "list-group-item-warning"
            } else if (newVal.length > 140) {
                this.promptMsg = "输入内容不超过140个字符"
                this.promptSty = "list-group-item-danger"
            } else {
                this.promptMsg = "您已输入" + newVal.length + "个字符"
                this.promptSty = "list-group-item-success"
            }
        },
        immediate: true
    }
}
```

---

### 模块三：事件处理与条件/列表渲染

**涉及文件：** `Comments.vue`、`Grid.vue`、`List.vue`、`Mine.vue`、`MessageBoard.vue`

| 知识点 | 代码位置 | 说明 |
|--------|----------|------|
| `v-on` 事件绑定 | `Comments.vue` | 点赞按钮 `v-on:click="support(index)"` |
| `v-on` 缩写 `@` | `MessageBoard.vue` | `v-on:click.prevent="submit"` |
| 事件修饰符 `.prevent` | `MessageBoard.vue` | 阻止表单默认提交行为 |
| `v-if` / `v-else` | `Comments.vue` | 匿名用户与实名用户的条件渲染 |
| `v-show` | `SingleArticle.vue` | 控制文章详情的显示/隐藏 |
| `v-for` 列表渲染 | `Comments.vue` | `v-for="(item, index) in messageList"` |
| `v-for` + `:key` | `Grid.vue`、`List.vue` | 渲染景点网格与文章列表 |
| 动态 class 绑定 | `Comments.vue` | `:class="['support', { supportActived: item.has_sup }]"` |

```html
<!-- v-if/v-else 条件渲染 -->
<strong v-if="!item.unnamed">{{ item.name }}</strong>
<strong v-else>匿名用户</strong>

<!-- v-for 列表渲染 + 动态 class -->
<div v-for="(item, index) in messageList" :key="item.id"
     :class="['support', { supportActived: item.has_sup }]">
</div>

<!-- v-on + 事件修饰符 -->
<form @submit.prevent="submit">
<button v-on:click.prevent="submit">提交</button>
```

---

### 模块四：Axios 与生命周期

**涉及文件：** `main.js`、`MessageBoard.vue`、`SingleArticle.vue`、`Articles.vue`、`store/actions.js`

| 知识点 | 代码位置 | 说明 |
|--------|----------|------|
| Axios 安装与注册 | `main.js` | `app.use(VueAxios, axios)` |
| 请求拦截器 | `main.js` | 给所有请求添加时间戳参数 |
| `created` 生命周期 | `MessageBoard.vue` | 页面创建时加载留言数据 |
| `created` 生命周期 | `SingleArticle.vue` | 页面创建时加载文章详情 |
| `mounted` 生命周期 | `SingleArticle.vue` | DOM 挂载后触发入场动画 |
| Vuex Actions 异步请求 | `store/actions.js` | `axios.put` 更新文章阅读量 |

```javascript
// Axios 请求拦截器
axios.interceptors.request.use(function (config) {
    if (config.data) {
        config.data.time = Date.now()
    }
    return config
}, function (err) {
    console.error(err)
})

// created 生命周期获取数据
export default {
    created() {
        this.getComments()
    },
    methods: {
        getComments() {
            this.messageList = mockData.messageList
            // 实际项目中使用 axios：
            // this.axios.get("http://localhost:3000/messageList")
            //     .then(result => {
            //         if (result.status == 200) {
            //             this.messageList = result.data
            //         }
            //     })
        }
    }
}
```

---

### 模块五：组件通信与状态管理

**涉及文件：** `MessageBoard.vue`、`Comments.vue`、`Title.vue`、`List.vue`、`store/`

| 知识点 | 代码位置 | 说明 |
|--------|----------|------|
| Props 父传子 | `Comments.vue` | `props: ['messageList', 'avatar_male', 'avatar_female']` |
| `$emit` 子传父 | `Comments.vue` | `this.$emit('parentSupport', newData)` |
| 具名插槽 `<slot>` | `Title.vue` | `<slot></slot>` 接收标题文本 |
| Vuex State | `store/state.js` | 集中管理文章概览数据 |
| Vuex Mutations | `store/mutations.js` | 同步修改 state |
| Vuex Actions | `store/actions.js` | 异步请求后提交 mutation |
| Vuex Getters | `store/getters.js` | 根据阅读量计算热度等级 |
| `mapState` / `mapGetters` | `SingleArticle.vue` | 在组件中映射 Vuex 状态 |
| `mapMutations` / `mapActions` | `List.vue` | 在组件中映射 Vuex 方法 |

```html
<!-- 具名插槽 -->
<Title>留言列表</Title>
<Title>发表留言</Title>

<!-- 父组件向子组件传值 + 子组件向父组件传事件 -->
<Comments v-bind:messageList="messageList"
          v-bind:avatar_male="avatar_male"
          v-bind:avatar_female="avatar_female"
          v-on:parentSupport="support">
</Comments>
```

```javascript
// Vuex Store 结构
// state.js
export default { overview: { author: "", introduce: "", readNum: "" } }

// mutations.js
export default {
    store(state, overview) {
        state.overview.author = overview.author
        state.overview.introduce = overview.introduce
        state.overview.readNum = overview.readNum
    }
}

// actions.js
export default {
    getState(context, item) {
        item.readNum += 1
        axios.put("http://localhost:3000/articleList/" + item.id, item)
            .then(data => {
                if (data.status === 200) context.commit('store', data.data)
            })
    }
}

// getters.js — 热度算法：每100阅读量1级，最高5级
export default {
    hot(state) {
        const n = Math.ceil(state.overview.readNum / 100)
        return n < 5 ? n : 5
    }
}
```

---

### 模块六：Vue Router 路由管理

**涉及文件：** `router/index.js`、`router/permission.js`、`App.vue`、`Articles.vue`、`Mine.vue`、`Login.vue`

| 知识点 | 代码位置 | 说明 |
|--------|----------|------|
| 基础路由配置 | `router/index.js` | `createRouter` + `createWebHistory` |
| `<router-link>` 导航 | `App.vue` | 导航栏链接，自动高亮当前路由 |
| `<router-view>` 出口 | `App.vue`、`Articles.vue`、`Mine.vue` | 多级路由出口 |
| 路由重定向 | `router/index.js` | `/` → `/messageboard`，`/:pathMatch(.*)` → `/404` |
| 嵌套路由（子路由） | `router/index.js` | `/articles` 下嵌套 `list` 和 `grid` |
| 动态路由参数 | `router/index.js` | `/article/:id` 文章详情页 |
| 编程式导航 | `SingleArticle.vue` | `$router.push()`、`$router.back()` |
| 导航守卫 `beforeEach` | `router/permission.js` | 检查 token，控制 `/mine` 访问权限 |
| 后置守卫 `afterEach` | `router/permission.js` | 根据路由 `meta.title` 修改页面标题 |
| 动态路由注入 | `router/permission.js` | `router.addRoute("mine", item)` 按权限添加子路由 |
| 路由懒加载 | `router/permission.js` | `component: () => import('../components/Info.vue')` |
| 路由元信息 `meta` | `router/index.js` | `meta: { title, isChildPage }` |

```javascript
// 路由规则定义
const routes = [
    { path: "/", redirect: "/messageboard" },
    { path: "/article/:id", name: "article", component: SingleArticle, meta: { title: "热点文章" } },
    {
        path: "/articles", name: "hot", component: Articles,
        children: [
            { path: "/articles", redirect: "/articles/list" },
            { path: "list", name: "list", component: List },
            { path: "grid", name: "grid", component: Grid },
        ],
        meta: { title: "热点文章" }
    },
    { path: "/messageboard", name: "messageboard", component: MessageBoard, meta: { title: "畅游福建" } },
    { path: "/login", name: "login", component: Login, meta: { title: "个人登录" } },
    { path: "/mine", name: "mine", component: Mine, meta: { title: "个人中心" } },
    { path: "/404", name: "404", component: NotFound, meta: { title: "404" } },
    { path: "/:pathMatch(.*)", redirect: "/404" }
]

// 导航守卫 — 登录权限控制
router.beforeEach((to, from, next) => {
    const token = sessionStorage.getItem("token")
    const rules = JSON.parse(sessionStorage.getItem("router")) || []
    if (token) {
        // 已登录：按权限动态添加子路由
        const routerRules = dynamicRoutes.filter(item => rules.includes(item.name))
        routerRules.forEach(item => {
            if (!router.hasRoute(item.name)) {
                router.addRoute("mine", item)
            }
        })
        next()
    } else {
        // 未登录：/mine 重定向到 /login
        if (to.name == "mine") next({ name: "login" })
        else next()
    }
})

// 后置守卫 — 修改页面标题
router.afterEach(to => {
    document.title = to.meta.title || "畅游福建"
})
```

---

### 模块七：动画与过渡

**涉及文件：** `App.vue`、`Articles.vue`、`SingleArticle.vue`

| 知识点 | 代码位置 | 说明 |
|--------|----------|------|
| Animate.css 动画库 | `main.js` | `import 'animate.css'` |
| CSS 过渡动画 | `Articles.vue` | `animate__fadeInRight` / `animate__fadeOutLeft` |
| JS 动画钩子 `before-enter` | `SingleArticle.vue` | 元素初始位置 `translateX(100%)` |
| JS 动画钩子 `enter` | `SingleArticle.vue` | 强制回流后设置过渡 `translateX(0)` |
| `<transition>` 组件 | `Articles.vue`、`SingleArticle.vue` | 包裹动态组件实现过渡效果 |
| `v-show` 触发动画 | `SingleArticle.vue` | `mounted` 中 `this.show = true` 触发入场 |

```html
<!-- Animate.css 过渡动画 -->
<router-view v-slot="{ Component }">
    <transition enter-active-class="animate__animated animate__fadeInRight"
                leave-active-class="animate__animated animate__fadeOutLeft absolute">
        <component :is="Component" :articleList="articleList" />
    </transition>
</router-view>

<!-- JavaScript 动画钩子 -->
<transition @before-enter="before" @enter="enter">
    <div v-show="show">...</div>
</transition>
```

```javascript
// JS 动画钩子实现
methods: {
    before(el) {
        el.style.transform = "translateX(100%)"
    },
    enter(el, done) {
        el.offsetTop                              // 强制回流
        el.style.transform = "translateX(0px)"
        el.style.transition = "all 0.5s ease"
        done()                                    // 通知动画结束
    }
}
```

---

## 页面路由总览

| 路径 | 组件 | 说明 | 权限 |
|------|------|------|------|
| `/` | → `/messageboard` | 根路径重定向 | 公开 |
| `/messageboard` | `MessageBoard` | 留言板（主页） | 公开 |
| `/articles` | `Articles` | 文章列表 | 公开 |
| `/articles/list` | `List` | 推荐好文（子路由） | 公开 |
| `/articles/grid` | `Grid` | 热门景点（子路由） | 公开 |
| `/article/:id` | `SingleArticle` | 文章详情 | 公开 |
| `/login` | `Login` | 用户登录 | 公开 |
| `/mine` | `Mine` | 个人中心 | 需登录 |
| `/mine/info` | `Info` | 个人信息（动态路由） | 需登录+权限 |
| `/mine/admin` | `Admin` | 管理中心（动态路由） | 需登录+权限 |
| `/404` | `NotFound` | 404 页面 | 公开 |
| `/*` | → `/404` | 通配符重定向 | — |

---

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 启动 Mock API（可选，用于模拟后端接口）
npx json-server --watch data.json --port 3000

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

**登录演示：**
- 任意用户名 + 任意密码 → 获得「个人信息」权限
- 用户名 `admin` + 密码 `123456` → 获得「个人信息」+「管理中心」权限

---

## 项目特点

1. **模块化教学**：每个 Vue 核心概念都在真实业务场景中落地，代码注释标注对应模块编号
2. **Options API 风格**：采用 Vue 3 Options API，适合初学者理解 Vue 的完整选项体系
3. **双数据源支持**：既可使用本地 Mock 数据独立运行，也可连接 json-server 模拟真实 API
4. **渐进式功能**：从基础数据绑定到路由守卫、动态路由注入，逐步深入
5. **响应式布局**：基于 Bootstrap 栅格系统，适配桌面端与移动端

---


