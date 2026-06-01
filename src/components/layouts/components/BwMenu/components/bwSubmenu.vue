<template>
  <!-- 此类型适用于有子集的菜单 -->
  <el-submenu
    ref="subMenu"
    :index="itemOrMenu.id"
    :popper-append-to-body="false"
  >
    <template slot="title">
      <i :class="itemOrMenu.icon" v-if="itemOrMenu.icon"></i>
      <!-- 满足我们自定义的渲染方式 -->
      <template v-if="theme.layout == 'Column'">
        <i :class="iconRoute(itemOrMenu.code)"></i>
      </template>
      <span :title="itemOrMenu.name">
        {{ itemOrMenu.name }}
      </span>
    </template>
    <slot />
  </el-submenu>
</template>

<script>
  import { mapGetters } from 'vuex'
  import asyncRoutes from '@/router/asyncRoutes/index'
  export default {
    name: 'VabSubmenu',
    computed: {
      ...mapGetters({
        theme: 'settings/theme',
      }),
    },
    methods:{
      iconRoute(code){
        let model;
        asyncRoutes.forEach(v=>{
          model = v.children.find(v=> v.meta.code == code);
        })
        if(model){
          return model.meta.icon
        }
        return ''
      }
    },
    props: {
      itemOrMenu: {
        type: Object,
        default() {
          return null
        },
      },
    },
  }
</script>
