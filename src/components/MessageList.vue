<template>
    <div class="py-5">
        <h2 class="pt-2 pb-3 title">
            <div class="line"></div>
            <span> 留言列表 </span>
        </h2>

        <div v-for="item in messages" :key="item.id" class="d-flex text-muted mb-3">
            <div class="border-bottom col-md-12">
                <!-- 根据性别显示不同图片 -->
                <img :src="item.gender === '0' ? femaleImg : maleImg" alt="" width="24" height="24">
                <strong class="text-gray-dark">{{ item.name }}</strong>
                <small class="ms-2">{{ item.time }}</small>
                <p>{{ item.content }}</p>
                <span class="agree-btn" @click="handleAgree(item.id)">
                    👍 {{ item.agree }}
                </span>
            </div>
        </div>
    </div>
</template>

<script>
import maleImg from '../assets/img/male.png'
import femaleImg from '../assets/img/female.png'

export default {
    name: 'MessageList',
    // 通过 props 接收父组件传递的数据（模块五：父组件向子组件传值）
    props: {
        messages: {
            type: Array,
            default: () => []
        }
    },
    data() {
        return {
            maleImg,
            femaleImg
        }
    },
    methods: {
        // 通过 $emit 向父组件传递事件（模块五：子组件向父组件传值）
        handleAgree(id) {
            this.$emit('agree', id)
        }
    }
}
</script>

<style scoped>
.agree-btn {
    cursor: pointer;
    user-select: none;
    color: #6c757d;
    transition: color 0.3s;
}

.agree-btn:hover {
    color: #198754;
}
</style>
