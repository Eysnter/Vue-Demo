<template>
    <div class="py-5">
        <h2 class="pt-2 pb-3 title">
            <div class="line"></div>
            <span> 热点文章 </span>
        </h2>

        <div class="row">
            <div v-for="article in articles" :key="article.id" class="col-md-6 col-lg-3 mb-4">
                <div class="card h-100">
                    <img :src="getImageUrl(article.image)" class="card-img-top" :alt="article.title">
                    <div class="card-body">
                        <h5 class="card-title">{{ article.title }}</h5>
                        <p class="card-text">{{ article.summary }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import mockData from '../mock/data.json'

export default {
    name: 'HotArticles',
    data() {
        return {
            articles: []
        }
    },
    created() {
        this.articles = mockData.articles
    },
    methods: {
        getImageUrl(name) {
            // 动态导入图片
            return new URL(`../assets/img/${name}`, import.meta.url).href
        }
    }
}
</script>

<style scoped>
.card {
    transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.card-img-top {
    height: 180px;
    object-fit: cover;
}
</style>
