<template>
  <div id="app">
    <router-view/>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
export default{
  data() {
    return {
      beforeUnloadTime: 0,
      gapTime: 0
    }
  },
  methods:{
    beforeunloadHandler() {
      this.beforeUnloadTime = new Date().getTime();
    },
    unloadHandler() {
      this.gapTime = new Date().getTime() - this.beforeUnloadTime;
      //判断是窗口关闭还是刷新
      if (this.gapTime <= 5) {
        //浏览器关闭
        Cookies.remove('gyhName')
      }
    }
  },
  mounted() {
    //监听页面卸载（关闭）或刷新
    window.addEventListener('beforeunload', () => this.beforeunloadHandler())
    window.addEventListener('unload', () => this.unloadHandler())
  }
}
</script>

<style lang="scss">
.el-tooltip__popper {
  max-width: 500px;
}
*{
  padding: 0px;
  margin: 0px;
}
</style>
