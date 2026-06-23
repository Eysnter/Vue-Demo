<template>
    <!-- 模块六：登录页面 -->
    <main class="w-50 m-auto">
        <form>
            <div style="text-align:center">
                <img class="mb-3 mt-3" src="../assets/img/lock.svg" alt="" width="80">
                <h1 class="h4 mb-4">用户登录</h1>
            </div>
            <div class="mb-4">
                <!-- 模块二：v-model 双向绑定 -->
                <input v-model="username" type="text" class="form-control active" id="name" placeholder="请输入用户名" required="">
            </div>
            <div class="mb-4">
                <input v-model="password" type="password" class="form-control" placeholder="请输入密码">
            </div>
            <!-- 模块三：v-on 事件处理 -->
            <button v-on:click.prevent="login" class="w-100 btn btn-primary" type="submit">登录</button>
        </form>
    </main>
</template>

<script>
export default {
    name: 'Login',
    data() {
        return {
            username: "",
            password: ""
        }
    },
    methods: {
        // 模块四：使用 axios 进行登录请求（使用 Mock 数据模拟）
        login() {
            // Mock 登录验证
            if (this.username === 'admin' && this.password === '123456') {
                // 模块六：存储 token 和路由权限到 sessionStorage
                sessionStorage.setItem('token', 'mock-token-' + Date.now())
                sessionStorage.setItem('router', JSON.stringify(['info', 'admin']))
                // 模块六：编程式导航 - 跳转到个人中心
                this.$router.push("/mine")
            } else if (this.username && this.password) {
                // 简单演示：任意用户名密码均可登录
                sessionStorage.setItem('token', 'mock-token-' + Date.now())
                sessionStorage.setItem('router', JSON.stringify(['info']))
                this.$router.push("/mine")
            } else {
                alert('请输入用户名和密码')
            }

            // 实际项目中使用 axios 调用远程 API：
            // this.axios.post('https://www.fastmock.site/mock/.../userLogin', {
            //     username: this.username,
            //     password: this.password
            // }).then((response) => {
            //     if (response.data.data.code == 200) {
            //         sessionStorage.setItem('token', response.data.data.data.token)
            //         sessionStorage.setItem('router', JSON.stringify(response.data.data.data.router))
            //         this.$router.push("/mine")
            //     } else {
            //         alert(response.data.data.message)
            //     }
            // })
        }
    }
}
</script>
