<template>
  <!-- 登录页面 -->
  <div class="bwLogin" v-if="!isIscLogin" :class="{ 'topCss':  type == '1' }">
    <div :class=" { 'aboutCss':  type == '2' , 'upDownCss':  type == '1' }">
      <!-- 色块布局 -->
      <div class='fml' :class="{ 'titleCss': type == '2' }">
        <h1 :class="type == '1' ? 'lefth1' : 'h1' ">应用开发管理平台</h1>
        <h3 :class="type == '1' ? 'lefth3' : 'h3' ">Application Development Management Platform</h3>
      </div>
      <div class="typeTwo">
        <!-- 登录信息提交 -->
        <loginForm :type="type" @update-index="updateIndexMethod"></loginForm>
      </div>

      <div class='footer fml' :style="styleFooter">
        <p>
          <!-- @&nbsp;2018-2020&nbsp;&nbsp;国网浙江省电力有限公司 &nbsp;&nbsp;版权所有 -->
        </p>
        <p>
          <!-- @&nbsp;2018-2020&nbsp;&nbsp;zhejiang huayun info &amp; tech co.,LTD. &nbsp;&nbsp;All RIghts Reserved -->
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import loginForm from "./loginForm.vue"
import canCelBox from "./canCelBox.vue"
import store from '@/store';
import { getData } from "@/utils/storage";
import templateVue from "@/mixins/template.vue"
export default {
  extends: templateVue,
  name: 'login',
  components: {
    canCelBox,
    loginForm
  },
  computed: {
    isIscLogin() {
      return window.g.isc
    }
  },
  data(){
    return {
      type: "1",//页面布局

      styleFooter:{},//底部版权样式
    }
  },
  methods: {
    updateIndexMethod(e){
      this.type = e;
    },
    async init() {
      const loading = this.$loading({
        lock: true,
        text: '系统登录中,请稍候...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)',
      });
      if (!this.$route.query.ticket) {
        // 如果没有ticket 返回isc登录页
        return window.location.href = window.g.loginUrl;
      }
      try {
        store.dispatch('user/ResetAll');
        await store.dispatch('user/loginIsc', { ticket: this.$route.query.ticket });
        loading.close();
        this.$router.push('/home');
      } catch (err) {
        loading.close();
        this.$message.error(err);
        window.location.href = window.g.loginUrl;
      }
    }
  },
  created() {
    // 如果当前用户已经登录成功，则直接跳转首页
    if(getData('bwToken')){
      this.$router.push('/home');
      return
    }
    this.isIscLogin && this.init()
  }
}
</script>
<style scoped>

.bwLogin{
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  display: flex;
  flex-direction: column;
}
/* 左右 */
.bwLogin .aboutCss{
  width: 100%;
  min-width: 600px;
  height: 100%;
  display: flex;
}
/* 上下 */
.bwLogin.topCss{
  background: url('~@/assets/systemImg/login.jpg') no-repeat fixed top;
  background-size: cover;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.topCss{

}

.bwLogin .titleCss{
  height: 100%;
  width: calc(100% - 450px);
  background: url('~@/assets/systemImg/login.jpg') no-repeat fixed top;
  background-size: cover;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.titleCss .h3{
    font-size: 18px;
    letter-spacing: 1px;
    height: 27px;
    line-height: 27px;
    margin-top: 20px;
    color: #f3f3f3;
    font-weight: 400;
    text-decoration: none;
    font-weight: normal;
    font-family: 'PingFangSC-Thin';
}
.titleCss .h1{
  font-size: 32px;
  letter-spacing: 2px;
  line-height: 45px;
  height: 45px;
  color: #f3f3f3;
  font-weight: normal;
}

.fml .lefth1 {
  font-size: 36px;
  letter-spacing: 2px;
  line-height: 45px;
  height: 45px;
  color: #f3f3f3;
  font-weight: normal;
  text-align: center;
}
.fml .lefth3 {
 font-size: 18px;
    letter-spacing: 1px;
    height: 27px;
    line-height: 27px;
    margin-top: 20px;
    color: #f3f3f3;
    font-weight: 400;
    text-decoration: none;
    font-weight: normal;
    font-family: 'PingFangSC-Thin';
    text-align: center;
}

.typeTwo{
  width: 450px;
  height: 100%;
  justify-content: center;
  display: flex;
  margin: auto;
}

.aboutCss .typeTwo{
  align-items: center;
}


.bwLogin.aboutCss{
  flex-direction: row;
}

.aboutCss .footer{
  position: absolute;
  width: 450px;
  right: 0;
  bottom: 20px;
}
.footer p{
  font-size: 12px;
  text-align: center;
}

.upDownCss .footer{
  position: absolute;
  width: 100%;
  right: 0;
  bottom: 20px;
}
.upDownCss .footer p{
  color: #f3f3f3;
}
</style>