<template>
    <div class="con">
        <!-- 导航栏 -->
        <header class="d-flex flex-wrap align-items-center justify-content-center py-3 border-bottom">
            <ul class="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
                <li>
                    <!-- 模块六：使用 router-link 替代 a 标签 -->
                    <router-link to="/messageboard" class="nav-link px-2 link-secondary">留言板</router-link>
                </li>
                <li>
                    <router-link to="/articles" class="nav-link px-2 link-secondary">热点文章</router-link>
                </li>
            </ul>
            <!-- 个人中心导航 -->
            <ul class="nav nav-right">
                <router-link to="/mine" class="nav-link px-2 link-secondary">个人中心</router-link>
            </ul>
        </header>

        <!-- 页面主容器 -->
        <div class="container">
            <main>
                <!-- 模块六：路由出口 -->
                <router-view></router-view>
            </main>
        </div>

        <!-- 底部栏 -->
        <footer class="py-5 text-muted text-center text-small">
            <p>© 2020-2032</p>
        </footer>
    </div>
    <!-- 网页背景 -->
    <div class="top_banner">
        <img src="./assets/img/topbanner.png" alt="">
    </div>
</template>

<script>
export default {
    name: 'App'
}
</script>

<style>
@import "./assets/css/bootstrap.css";

.con {
    position: relative;
    z-index: 999;
}

/* 模块七：页面切换动画样式 */
.fade-enter-from {
    opacity: 0;
    transform: translateY(20px);
}

.fade-leave-to {
    opacity: 0;
    transform: translateY(-20px);
}

.fade-enter-active,
.fade-leave-active {
    transition: all 0.3s ease;
}

/* 导航激活样式 */
.nav-link.router-link-active {
    font-weight: bold;
}

/* 个人中心导航定位 */
.nav-right {
    position: absolute;
    right: 30px;
    top: 15px;
}

/* 页面通用样式 */
.title {
    position: relative;
    padding-left: 15px;
}

.title .line {
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 4px;
    height: 20px;
    background-color: #198754;
    border-radius: 2px;
}

.top_banner {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    opacity: 0.1;
    pointer-events: none;
}

.top_banner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
</style>
