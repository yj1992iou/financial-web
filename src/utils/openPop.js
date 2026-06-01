import Vue from 'vue'
import router from '@/router'
import store from '@/store';
async function createDialog(Component, data, propParams) {
  return new Promise((resolve, reject) => {
    if (!Component) { reject() }
    // 初始化配置参数
    let component = Object.assign({}, Component)

    // 创建构造器创建实例挂载
    let DialogC = Vue.extend({
      router,
      components: {
        popSlotComponent: component
      },
      // 此处需要计算当前token是否过期，然后销毁弹窗,防止出现跳转到登录页 但是弹窗依旧存在的情况
      computed: {
        computedToken(){
          return store.state.user.token
        }
      },
      data() {
        return {
          show: true,
          title: data.title || '',
          width: data.width || 60,
          fullscreen: data.fullscreen,
          drag: data.drag,
          top: data.top,
          propParams: propParams
        }
      },
      methods: {
        close(type = false) {
          this.show = false
          resolve(type)
        }
      },
      template: '<x-dialog v-model="show" :fullscreen="fullscreen" :top="top" :title="title" :width="width" :drag="drag"><popSlotComponent v-bind="propParams" @close="close"/></x-dialog>',
    })

    let dialog = new DialogC();
    
    // 判断当token为空时，需要销毁当前弹窗
    dialog.$watch('computedToken', function(n, o){
      if(!n){
        this.show = false
      }
    },{ deep: true, immediate: true })

    dialog.$watch('show', function (n, o) {
      if (!n) {
        resolve('cancel')
        dialog.$destroy()
        dialog = null
      }
    })

    dialog.$mount()
  })
}

export { createDialog }