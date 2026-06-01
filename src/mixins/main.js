import { uploadUrl } from '@/config';
import { bwPermission } from '@/utils/auth';
import store from '@/store';
import { index } from 'mathjs';
export const mixin = {
  data() {
    return {
      navHeight: 60,
      //浏览器高度和宽度
      winWidth: window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth,
      winHeight: window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight,
      //内容区域高度
      mainHeight: (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) - this.navHeight,
    }
  },
  computed:{
    themeSlice(){
      return store.getters['settings/theme']
    },
  },
  watch:{
    themeSlice:{
      handler(){
        this.initHeightMain()
      },
      deep: true
    }
  },
  methods: {
    // 校验权限的公共方法
    bwPermission,
    // 添加事件兼容方法
    addEvent: function(element, type, handler) {
      if (element.addEventListener) {
        element.addEventListener(type, handler, false)
      } else if (element.attachEvent) {
        element.attachEvent('on' + type, function() {
          handler.call(element)
        })
      } else {
        element['on' + type] = handler
      }
    },
    // 移除事件兼容方法
    removeEvent: function(element, type, handler) {
      if (element.removeEventListener) {
        element.removeEventListener(type, handler, false)
      } else if (element.datachEvent) {
        element.detachEvent('on' + type, handler)
      } else {
        element['on' + type] = null
      }
    },
    // 生成GUID
    guid() {
      return 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0,
          v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
      });
    },
    showMask(msg) {
      window.maskLoading = this.$loading({
        lock: true,
        text: msg ? msg : '数据加载中...',
        // spinner: 'el-icon-loading',
        background: "rgba(0, 0, 0, 0.7)"
      })
    },
    dispatchEvent(fnName, value) {
      fnName && (this)[fnName](value);
    },
    hideMask() {
      if (window.maskLoading) {
        window.maskLoading.close();
        setTimeout(function() {
          window.maskLoading = null;
        }, 50)
      }
    },
    restForm: function(form) {
      setTimeout(function() {
        if (form) {
          if (form.clearValidate) {
            form.clearValidate()
          }
        }
      }, 50)
    },
    asynExport(id) {
      window.asynExport && window.asynExport({
        id
      }, `${uploadUrl}download.do`);
    },
    initHeightMain(){
      this.computedHeight();
      var h = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
      var w = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
      this.winHeight = h;
      this.winWidth = w;
      this.mainHeight = (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) - this.navHeight;
    },
    computedHeight(){
      let model = {
        Top: {
          all: 160,
          showTabs: 135,
          bread: 110,
          notAll: 85
        },
        Column: {
          all: 160,
          showTabs: 125,
          bread: 115,
          notAll: 80
        },
        Left: {
          all: 160,
          showTabs: 127,
          bread: 110,
          notAll: 77
        }
      }
      let layout = this.themeSlice.layout
      if(this.themeSlice.showTabs && this.themeSlice.bread){ this.navHeight = model[layout].all; return };
      if(this.themeSlice.showTabs){ this.navHeight = model[layout].showTabs; return };
      if(this.themeSlice.bread){ this.navHeight = model[layout].bread; return };
      this.navHeight = model[layout].notAll;
      return 
    },
    bwMsg(msg){
      this.$message.success(msg)
    },
    bwWarnMsg(msg){
      this.$message.warning(msg)
    },
    bwErrorMsg(msg){
      this.$message.error(msg)
    },
    // 日期格式化
    dateFmt(str, dateFmt) {
      if (!str) {
        return "";
      }
      var date;
      if (!dateFmt) {
        dateFmt = "yyyy-MM-dd";
      }
      if (typeof str === "object") {
        date = str;
      } else {
        var time = str.replace(/-/g, "/");
        date = new Date(time);
      }
      var Y = date.getFullYear();
      var M = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
      var D = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
      var h = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
      var m = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      var s = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
      return dateFmt
        .replace("yyyy", parseFloat(Y))
        .replace("MM", M)
        .replace("dd", D)
        .replace("HH", h)
        .replace("mm", m)
        .replace("ss", s);
    },
    getText(item,list){
      if(!item){
        return ""
      }
      const index = list.map((item)=>{return item.value}).indexOf(item);
    return list[index].text
    },
    goBack(){
      this.$router.back()
    },
    // 锚点跳转
    scrollToElement(elementId) {
      const element = document.getElementById(elementId);
      if (element) {
          element.scrollIntoView({ behavior: 'smooth' }); // 平滑滚动到元素
      }
    },
  },
  created(){
    this.computedHeight();
    this.initHeightMain();
  },
  mounted: function() {
    // 监听浏览器resize  页面高度响应
    this.addEvent(window, 'resize', this.initHeightMain)
  },
  destroyed(){
    this.removeEvent(window, 'resize', this.initHeightMain);
    this.$destroy();
  }
}