<template>
  <div class="loginForm" :class=" { 'br-css': type == '1'  } ">
    <div class="window">
      <div class="title">
        <p class="name">用户登录</p>
        <el-dropdown class='dropType' @command="handleCommand">
          <span class="el-dropdown-link">
            选择布局<i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="1">居中布局</el-dropdown-item>
            <el-dropdown-item command="2">左右布局</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
      <div class="line">
        <el-input v-model.trim="login.username" placeholder="登录账号" prefix-icon="el-icon-user-solid"></el-input>
      </div>
      <div class="line">
        <el-input v-model.trim="login.password" placeholder="密码" type="password" prefix-icon="el-icon-lock"></el-input>
      </div>
      <el-button class="btn" @click="Login" :disabled="width == 80">{{loginText}}</el-button>
    </div>
  </div>
</template>

<script>
import { verificationCode } from "@/api/login"
import { hasRandCode } from "@/config"
import { isNull } from "@/utils/auth"
import store from '@/store';
export default {
  data(){
    return{
      login:{
        username:'',
        password: '',
        randKey: '',
        randCode: ''
      },
      width: 300,
      icon: 'el-icon-key',
      loginText: '登录',
      baseCodeUrl: "",
      hasRandCode
    }
  },
  props: {
      type: {
        type: String,
        default: ""
      }
    },
  methods:{
    handleCommand(e) {
        console.log("e", e);

        this.$emit("update-index", e)
      },
    // 登录事件
    async Login(){
      // if(isNull(this.login.username) || isNull(this.login.password)){
      //   return this.$message.error('请填写完整用户名或密码')
      // }

      // if(hasRandCode && isNull(this.login.randCode)){
      //   return this.$message.error('请填写完整验证码')
      // }
      this.width = 80;
      this.icon = 'el-icon-loading';
      this.loginText = '登录';
      try{
        store.dispatch('user/ResetAll');
        // await store.dispatch('user/Login', this.login);
        // await store.dispatch('user/getUserInfo', this.login);
        setTimeout(()=>{
          this.$router.push('/profitAnalysis')
        },500)
      }catch(err){

        this.login = {
          username:'',
          password: '',
          randKey: '',
          randCode: ''
        };
        // this.getVerificationCode();
        this.width = 300;
        this.icon = 'el-icon-key';
        this.loginText = '登录';
      }
    },
    // 验证码事件
    async getVerificationCode(){
      if(!hasRandCode) return
      let res = await verificationCode();
      this.login.randKey = res.data.key;
      this.baseCodeUrl = res.data.img
    }
  },
  async created(){
    await this.getVerificationCode();
    this.$baseEventBus.$on("loginError", () => {
      this.getVerificationCode();
      this.width = 300;
      this.icon = 'el-icon-key';
      this.loginText = '登录';
    });
  },
  mounted(){
    // 按住回车触发登陆事件
    document.onkeydown = (e) => {
      let key = 0;
      if (window.event == undefined) {
        key = e.keyCode;
      } else {
        key = window.event.keyCode;
      }
      // enter的ASCII码是13
      if (key == 13) {
        this.Login();
      }
    };
  },
  destroyed() {
    document.onkeydown = null;
  }
}
</script>



<style lang="scss" scoped>
  .br-css {
    background: rgba(0, 0, 0, 0.3);
    border-radius: 10px;
    margin: 30px 0;

    .title {
      .name {
        color: #f3f3f3;
      }
    }

    .el-dropdown-link {
      color: #f3f3f3;
    }
  }

  .loginForm {
    width: 400px;
    padding: 0px 35px;
    box-sizing: border-box;
    height: 360px;

    .title {
      height: 40px;
      line-height: 75px;
      font-size: 20px;
      margin-bottom: 30px;
      position: relative;
      text-align: center;

      .dropType {
        position: absolute;
        right: 0px;
        top: 0px;
        z-index: 999;
      }
    }

    .window {
      width: 100%;

      .line {
        display: flex;
        align-items: center;
        margin-bottom: 22px;
      }

      .btn {
        margin-top: 35px;
        width: 100%;
        color: #FFF;
        background-color: #409EFF;
        border-color: #409EFF;
      }
    }
  }
</style>