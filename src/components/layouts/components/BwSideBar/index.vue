<template>
  <el-scrollbar
    class="vab-side-bar"
    :class="{ 'is-collapse': collapse, 'side-bar-common': layout === 'common' }"
  >
    <!-- 系统展示logo -->
    <div :class="logo"></div>
    <!-- 递归展示菜单节点 -->
    <el-menu
      :active-text-color="variables['menu-color-active']"
      :background-color="variables['menu-background']"
      :collapse="collapse"
      :collapse-transition="false"
      :default-active="activeMenu"
      :default-openeds="defaultOpeneds"
      menu-trigger="click"
      mode="vertical"
      :text-color="variables['menu-color']"
      :unique-opened="false"
    >
      <template v-for="(route, index) in handleRoutes">
        <bw-menu
          :key="index + route.name"
          :item="route"
        />
      </template>
    </el-menu>
  </el-scrollbar>
</template>

<script>
  import variables from '@/assets/systemcss/config.scss'
  import bwMenu from '@/components/layouts/components/BwMenu/index.vue'
  import { mapGetters } from 'vuex'
  import { findActiveMenu } from "@/utils/routes"
  import { menuListData } from "./menuList.js"

  export default {
    name: 'bwSideBar',
    components:{
      bwMenu
    },
    props: {
      layout: {
        type: String,
        default: 'vertical',
      },
    },
    data() {
      return {
        variables,
        activeMenu: '',
        defaultOpeneds : [],
        menuListData,
      }
    },
    computed: {
      ...mapGetters({
        menuList: 'user/menuList',
        collapse: 'settings/collapse',
        extra: 'settings/extra',
        theme: 'settings/theme',
      }),
      logo(){
        if(this.collapse){ 
          if(this.theme.themeName == 'green-white'){ return 'logoGreenSmall' };
          if(this.theme.themeName == 'blue-white'){ return 'logoBlueSmall' };
          return 'logoSmall' 
        }else{
          if(this.theme.themeName == 'green-white'){ return 'logoGreen' };
          if(this.theme.themeName == 'blue-white'){ return 'logoBlue' };
          return 'logo'
        }
      },
      // 判断当前是展示所有子节点的布局还是展示其子节点的布局
      handleRoutes() {
        // return this.layout == 'comprehensive' ? this.handlePartialRoutes : this.menuList
        return this.menuListData
      },
      
      // 筛选出子节点
      handlePartialRoutes(){
        const activeMenu = this.menuList.find(
          (route) => route.id === this.extra.activeName
        )
        return activeMenu ? activeMenu.children : []
      }
    },
    watch: {
      $route: {
        handler(route) {
          this.$nextTick(()=>{
            this.activeMenu = findActiveMenu(route)
            // if(route.meta.activeMenu){
            //   this.activeMenu = route.meta.activeMenu
            // }else{
            //   this.activeMenu = route.path
            // }
          })
        },
        immediate: true,
      },
    },
  }
</script>

<style lang="scss" scoped>
  @mixin active {
    &:hover {
      color: $base-color-white;
      background-color: $base-menu-background-active !important;
    }

    &.is-active {
      color: $base-color-white;
      background-color: $base-menu-background-active !important;
    }
  }

  @mixin logoCss {
    display: inline-block;
    height: 64px;
    background-repeat: no-repeat;
    background-position-x: 50%;
    background-position-y: center;
  }

  @mixin logoCssSmall {
    @include logoCss;
      background-size: cover;
      /* width: $base-left-menu-width-min; */
      width: 40px;
      height: 40px;
      margin: 12px;
  }

  .vab-side-bar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: $base-z-index + 1;
    width: $base-left-menu-width;
    height: 100vh;
    overflow: hidden;
    background: $base-menu-background;
    box-shadow: $base-box-shadow;
    transition: $base-transition;

    .logo{
      @include logoCss;
      width: $base-left-menu-width;
      background-image: url("~@/assets/systemImg/bwLogo.png");
    }

    .logoGreen{
      @include logoCss;
      width: $base-left-menu-width;
      background-image: url("~@/assets/systemImg/bwLogoGreen.png");
    }
    .logoBlue{
      @include logoCss;
      width: $base-left-menu-width;
      background-image: url("~@/assets/systemImg/bwLogoBlue.png");
    }

    .logoSmall{
      @include logoCssSmall;
      background-image: url("~@/assets/systemImg/bwLogoSmall.png");
    }

    .logoBlueSmall{
      @include logoCssSmall;
      background-image: url("~@/assets/systemImg/bwLogoBlueSmall.png");
    }

    .logoGreenSmall{
      @include logoCssSmall;
      background-image: url("~@/assets/systemImg/bwLogoGreenSmall.png");
    }

    &.side-bar-common {
      top: $base-top-bar-height;
      height: calc(100vh - #{$base-top-bar-height});
    }

    &.is-collapse {
      width: $base-left-menu-width-min;
      border-right: 0;

      ::v-deep {
        .el-menu--collapse.el-menu {
          > .el-menu-item,
          > .el-submenu {
            text-align: center;

            .el-tag {
              display: none;
            }
          }
        }

        .el-menu-item,
        .el-submenu {
          text-align: left;
        }

        .el-menu--collapse {
          border-right: 0;

          .el-submenu__icon-arrow {
            right: 10px;
            margin-top: -3px;
          }
        }
      }
    }

    ::v-deep {
      .el-scrollbar__wrap {
        overflow-x: hidden;
      }

      .el-menu {
        border: 0;
      }

      .el-menu-item,
      .el-submenu__title {
        height: $base-menu-item-height;
        overflow: hidden;
        line-height: $base-menu-item-height;
        text-overflow: ellipsis;
        white-space: nowrap;
        vertical-align: middle;

        i {
          color: inherit;
        }
      }

      .el-menu-item {
        @include active;
      }
    }
  }
</style>
