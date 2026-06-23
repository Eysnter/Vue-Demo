<template>
    <!-- 页面容器 -->
    <div class="container">
        <main>
            <!-- 文章内容 -->
            <div class="py-5 text-center">
                <img class="d-block mx-auto" src="../assets/img/banner.png">
                <p class="lead mx-auto" style="max-width:980px;line-height:2">
                    {{ article }}
                </p>
            </div>

            <!-- 留言列表 -->
            <div class="py-5">
                <!-- 模块五：具名插槽 -->
                <Title>留言列表</Title>
                <!-- 模块五：父组件向子组件传值 + 子组件向父组件传值 -->
                <Comments v-bind:messageList="messageList" v-bind:avatar_male="avatar_male"
                    v-bind:avatar_female="avatar_female" v-on:parentSupport="support">
                </Comments>
            </div>

            <!-- 发表留言 -->
            <div class="col-md-12">
                <Title>发表留言</Title>
                <form class="needs-validation">
                    <div class="row g-3">
                        <div class="col-12">
                            <label for="name" class="form-label">姓名:</label>
                            <!-- 模块二：v-model 双向绑定 -->
                            <input type="text" class="form-control active" id="name" placeholder="您的姓名" required
                                v-model="message.name">
                        </div>

                        <div class="col-12">
                            <label for="email" class="form-label">邮箱:</label>
                            <input type="email" class="form-control" id="email" placeholder="name@email.com" required
                                v-model="message.email">
                        </div>

                        <div class="col-12">
                            <div>
                                <p class="form-label">性别:</p>
                                <div class="form-check">
                                    <!-- 模块二：v-model 绑定单选框 -->
                                    <input id="male" name="gender" type="radio" class="form-check-input" required
                                        value="1" v-model="message.gender">
                                    <label class="form-check-label" for="male">男</label>
                                </div>
                                <div class="form-check">
                                    <input id="female" name="gender" type="radio" class="form-check-input" value="0"
                                        v-model="message.gender">
                                    <label class="form-check-label" for="female">女</label>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 py-2">
                            <div class="form-check form-switch">
                                <!-- 模块二：v-model 绑定复选框 -->
                                <input class="form-check-input" type="checkbox" role="switch" id="unnamed-switch"
                                    v-model="message.unnamed">
                                <label for="unnamed-switch">匿名评论</label>
                            </div>
                        </div>

                        <div class="col-12 py-2">
                            <!-- 模块二：计算属性 tip -->
                            <input class="list-group-item list-group-item-action list-group-item-success form-control"
                                placeholder="姓名,男性,name@email.com" v-model="tip">
                        </div>

                        <div class="col-12">
                            <label class="form-label">留言内容:</label>
                            <!-- 模块二：v-model 绑定文本域 -->
                            <textarea class="form-control" name="" id="" cols="30" rows="5" placeholder="请输入您要发表的内容"
                                v-model="message.content">
                            </textarea>
                        </div>

                        <div class="col-12 py-2">
                            <!-- 模块二：watch 侦听器 -->
                            <p :class="['list-group-item', 'list-group-item-action', promptSty]">
                                {{ promptMsg }}
                            </p>
                        </div>
                    </div>
                    <hr class="my-4">
                    <!-- 模块三：v-on 事件处理 -->
                    <button class="w-100 btn btn-success btn-lg" type="submit" v-on:click.prevent="submit">提交</button>
                </form>
            </div>

        </main>
    </div>
</template>

<script>
// 模块五：导入子组件
import Comments from "../components/Comments.vue"
import Title from "../components/Title.vue"
import avatar_male from "../assets/img/male.png"
import avatar_female from "../assets/img/female.png"
import mockData from '../mock/data.json'

export default {
    name: 'MessageBoard',
    // 模块四：生命周期钩子 - created
    created() {
        this.getComments()
    },
    data() {
        return {
            // 模块二：watch 侦听器相关
            promptMsg: "",
            promptSty: "",
            avatar_male,
            avatar_female,
            article: '福建省，简称"闽"，是中华人民共和国省级行政区。省会福州，位于中国东南沿海，东北与浙江省毗邻，西北与江西省接界，西南与广东省相连，东南隔台湾海峡与台湾省相望，陆地总面积12.4万平方千米',
            messageList: [],
            // 表单数据
            message: {
                id: "",
                email: "",
                name: "",
                content: "",
                gender: 0,
                support: 0,
                has_sup: false,
                unnamed: false
            }
        }
    },
    // 模块五：注册子组件
    components: {
        Comments,
        Title,
    },
    methods: {
        // 模块五：处理点赞事件
        support(newData) {
            // 更新点赞数据
            this.messageList[newData.index] = newData.data
        },

        // 模块三：表单提交
        submit() {
            if (this.message.name.trim() == "" || this.message.email.trim() == "" || this.message.content.trim() == "") {
                alert("信息输入不全，请输入完整信息！")
                return
            }

            if (this.message.content.length < 20) {
                alert("留言内容不能少于20个字符")
                return
            }

            let messageInfo = {
                id: Date.now(),
                email: this.message.email,
                name: this.message.name,
                content: this.message.content,
                gender: this.message.gender,
                support: 0,
                has_sup: false,
                unnamed: this.message.unnamed,
                time: Date.now()
            }
            // 添加到留言列表
            this.messageList.push(messageInfo)
            // 重置表单
            this.message.id = ""
            this.message.email = ""
            this.message.name = ""
            this.message.content = ""
            this.message.gender = 0
            this.message.support = 0
            this.message.has_sup = false
            this.message.unnamed = false
        },

        // 模块四：获取评论数据（使用 Mock 数据模拟）
        getComments() {
            this.messageList = mockData.messageList

            // 实际项目中使用 axios：
            // this.axios.get("http://localhost:3000/messageList")
            //     .then(result => {
            //         if (result.status == 200) {
            //             this.messageList = result.data
            //         }
            //     })
        },
    },
    // 模块二：计算属性
    computed: {
        tip: {
            get() {
                if (this.message.name == "" && this.message.email == "") return
                let gender = this.message.gender == 0 ? "女" : "男"
                let name = this.message.unnamed == true ? "匿名" : this.message.name
                return name + "," + gender + "," + this.message.email
            },
            set(val) {
                let arr = val.split(",")
                this.message.name = arr[0]
                this.message.gender = arr[1] == "女" ? "0" : "1"
                this.message.email = arr[2]
            }
        }
    },
    // 模块二：watch 侦听器
    watch: {
        "message.content": {
            handler: function (newVal, oldVal) {
                if (newVal.length <= 20) {
                    this.promptMsg = "输入内容不少于20个字符"
                    this.promptSty = "list-group-item-warning"
                }
                else if (newVal.length > 140) {
                    this.promptMsg = "输入内容不超过140个字符"
                    this.promptSty = "list-group-item-danger"
                }
                else {
                    this.promptMsg = "您已输入" + newVal.length + "个字符"
                    this.promptSty = "list-group-item-success"
                }
            },
            immediate: true
        }
    }
}
</script>
