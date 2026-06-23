<template>
    <div class="col-md-12">
        <h2 class="pt-2 pb-3 title">
            <div class="line"></div>
            <span> 发表留言 </span>
        </h2>
        <form @submit.prevent="submitForm">
            <div class="row g-3">
                <div class="col-12">
                    <label for="name" class="form-label">姓名:</label>
                    <!-- 模块二：v-model 双向绑定 -->
                    <input type="text" class="form-control" id="name" placeholder="您的姓名"
                           v-model="form.name" required>
                </div>

                <div class="col-12">
                    <label for="email" class="form-label">邮箱:</label>
                    <input type="email" class="form-control" id="email" placeholder="name@email.com"
                           v-model="form.email" required>
                </div>

                <div class="col-12">
                    <div>
                        <p class="form-label">性别:</p>
                        <div class="form-check">
                            <!-- 模块二：v-model 绑定单选框 -->
                            <input id="male" name="gender" type="radio" class="form-check-input"
                                   v-model="form.gender" value="1" required>
                            <label class="form-check-label" for="male">男</label>
                        </div>
                        <div class="form-check">
                            <input id="female" name="gender" type="radio" class="form-check-input"
                                   v-model="form.gender" value="0">
                            <label class="form-check-label" for="female">女</label>
                        </div>
                    </div>
                </div>

                <div class="col-12 py-2">
                    <div class="form-check form-switch">
                        <!-- 模块二：v-model 绑定复选框 -->
                        <input class="form-check-input" type="checkbox" role="switch" id="unnamed-switch"
                               v-model="form.isAnonymous">
                        <label class="form-check-label" for="unnamed-switch">匿名评论</label>
                    </div>
                </div>

                <div class="col-12 py-2">
                    <!-- 匿名时显示匿名提示，否则显示姓名和邮箱 -->
                    <input class="list-group-item list-group-item-action list-group-item-success form-control"
                           :placeholder="form.isAnonymous ? '匿名用户' : (form.name || '姓名') + ',' + (form.gender === '1' ? '男' : '女') + ',' + (form.email || 'name@email.com')"
                           readonly>
                </div>

                <div class="col-12">
                    <label class="form-label">留言内容:</label>
                    <!-- 模块二：v-model 绑定文本域 -->
                    <textarea class="form-control" cols="30" rows="5" placeholder="请输入您要发表的内容"
                              v-model="form.content" required></textarea>
                </div>

                <div class="col-12 py-2">
                    <p class="list-group-item list-group-item-action"
                       :class="form.content.length >= 20 ? 'list-group-item-success' : 'list-group-item-warning'">
                        {{ form.content.length >= 20 ? '内容长度满足要求' : '输入内容不少于20个字符 (当前: ' + form.content.length + ')' }}
                    </p>
                </div>
            </div>
            <hr class="my-4">
            <!-- 模块三：v-on 事件处理 -->
            <button class="w-100 btn btn-success btn-lg" type="submit"
                    :disabled="form.content.length < 20">提交</button>
        </form>
    </div>
</template>

<script>
export default {
    name: 'MessageForm',
    data() {
        return {
            form: {
                name: '',
                email: '',
                gender: '1',
                isAnonymous: false,
                content: ''
            }
        }
    },
    methods: {
        // 模块三：表单事件处理
        submitForm() {
            if (this.form.content.length < 20) {
                alert('留言内容不能少于20个字符')
                return
            }

            // 构造新留言数据
            const newMessage = {
                id: Date.now(),
                name: this.form.isAnonymous ? '匿名用户' : this.form.name,
                email: this.form.email,
                gender: this.form.gender,
                content: this.form.content,
                time: new Date().toISOString().split('T')[0],
                agree: 0
            }

            // 通过 $emit 向父组件传递新留言（模块五：子组件向父组件传值）
            this.$emit('submit', newMessage)

            // 重置表单
            this.form = {
                name: '',
                email: '',
                gender: '1',
                isAnonymous: false,
                content: ''
            }
        }
    }
}
</script>
