<template>
    <!-- 模块三：v-for 列表渲染留言列表 -->
    <div class="d-flex text-muted mb-3" v-for="(item, index) in messageList" v-bind:key="item.id" v-bind:id="item.id">
        <div class="border-bottom col-md-12">
            <!-- 模块二：v-bind 绑定属性 -->
            <img :src="item.gender == 0 ? avatar_female : avatar_male" alt="" width="24" height="24">
            <!-- 模块三：v-if/v-else 条件渲染 -->
            <strong class="text-gray-dark" v-if="!item.unnamed">{{ item.name }}</strong>
            <strong v-else>匿名用户</strong>
            <p>{{ item.content }}</p>
            <div class="message_sup">
                <!-- 模块二：计算属性 - 渲染时间 -->
                <small> {{ parserTime(item.time) }} </small>
                <!-- 模块三：v-on 事件处理 + 模块二：v-bind 动态 class -->
                <div :class="['support', { supportActived: item.has_sup }]" v-on:click="support(index)">
                    <img src="../assets/img/support.png" alt="">
                    <span>{{ item.support }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    // 模块五：声明组件自定义事件
    emits: ['parentSupport'],
    // 模块五：通过 props 接收父组件传递的数据
    props: ['messageList', 'avatar_male', 'avatar_female'],
    methods: {
        // 模块四：解析时间戳
        parserTime(time) {
            if (!time) {
                return
            }
            let date = new Date(time);
            let Y = date.getFullYear() + '年';
            let M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '月';
            let D = date.getDate() + '日';
            return Y + M + D
        },

        // 模块五：点赞方法 - 通过 $emit 向父组件传递数据
        support(index) {
            let newData = {
                data: {
                    id: this.messageList[index].id,
                    email: this.messageList[index].email,
                    name: this.messageList[index].name,
                    content: this.messageList[index].content,
                    gender: this.messageList[index].gender,
                    support: this.messageList[index].support + 1,
                    has_sup: true,
                    unnamed: this.messageList[index].unnamed,
                    time: this.messageList[index].time,
                },
                index: index
            }
            this.$emit('parentSupport', newData)
        }
    }
}
</script>

<style>
.message_sup {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.support {
    cursor: pointer;
    display: flex;
    align-items: flex-start;
    height: 22px;
    overflow: hidden;
    margin: 10px;
}

.support span {
    margin-left: 5px;
}

.supportActived img {
    position: relative;
    top: -25px;
}
</style>
