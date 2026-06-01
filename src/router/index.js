import Vue from 'vue'
import VueRouter from 'vue-router'
import constantRoutes from "./constantRoutes/index"
import asyncRoutes from "./asyncRoutes/index"

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location, onResolve, onReject) {
    if (onResolve || onReject) return originalPush.call(this, location, onResolve, onReject)
    return originalPush.call(this, location).catch(err => err)
}

Vue.use(VueRouter)

const routes = [
    ...constantRoutes,
    ...asyncRoutes,
]

const router = new VueRouter({
    mode: 'history',
    base: process.env.VUE_APP_BASEURL || !window.__POWERED_BY_QIANKUN__ ? process.env.BASE_URL : "/zjequipaizjgk",
    routes
})

export default router