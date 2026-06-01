<template>
  <div class="layout-warpper">
    <div class="layout">
      <div v-show="leftVisible" class="layout-item layout-aside layout-left-aside" :style="{
          flex: `0 0 ${asideWidthLeft}px `,
          width: `${asideWidthLeft}px`,
        }">
        <div class="layout-left-aside-content" :style="{ display: asideWidthLeft == size ? 'none' : 'block' }">
          <slot name="asideLeft"></slot>
        </div>
        <div ref="resizeLeft" class="aside-resize">
          <div ref="leftBtn" class="aside-arrow" @click="resizeLeftClick">
            <i :class="[
                { 'el-icon-arrow-right': asideWidthLeft == size },
                { 'el-icon-arrow-left': asideWidthLeft > size },
              ]"></i>
          </div>
        </div>
      </div>

      <div class="layout-item layout-main" :style="{ width: `${mainWidth}px` }">
        <div class="layout-main-row layout-main-wrapper">
          <slot name="main"></slot>
        </div>

        <div v-show="footerVisible" class="layout-main-row layout-main-footer" :style="{ flex: `0 0 ${footerPanelHeight}px` }">
          <div ref="columnResize" class="column-resize">
            <div class="footer-arrow" @click="resizeFooterClick">
              <!-- <i :class="[{'el-icon-arrow-up': footerPanelHeight <= size}, {'el-icon-arrow-down': footerPanelHeight > size}, 'arrow']"></i> -->
            </div>
          </div>
          <div class="layout-main-row-content">
            <slot name="mainFooter" :style="{ display: footerPanelHeight < size ? 'none' : 'block' }"></slot>
          </div>
        </div>
      </div>

      <div v-show="rightVisible" class="layout-item layout-aside layout-right-aside" :style="{
          flex: `0 0 ${asideWidthRight}px`,
          width: `${asideWidthRight}px`,
        }">
        <div ref="resizeRight" class="aside-resize">
          <div class="aside-arrow" @click="resizeRightClick">
            <!-- <i :class="[{'el-icon-arrow-left': asideWidthRight == size}, {'el-icon-arrow-right': asideWidthRight > size}]"></i> -->
          </div>
        </div>
        <div class="layout-right-aside-wrapper">
          <!-- <div class="layout-right-aside-header">
            <div class="layout-right-caption" :style="{'display': captionVisible?'block':'none'}">费用预览</div>
            <a class="el-icon-close close-btn" :style="{'paddingRight': captionVisible?'12px':'3px'}" @click="closeRight"></a>
          </div> -->
          <div class="layout-right-aside-content" :style="{ display: captionVisible ? 'block' : 'none' }">
            <slot name="asideRight"></slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Debounce from "../../utils/debounce";
export default {
  name: "Layout",
  props: {
    leftVisible: { type: Boolean, default: false }, // 是否显示左侧面板
    rightVisible: { type: Boolean, default: false }, // 是否显示右侧面板
    footerVisible: { type: Boolean, default: false }, // 是否显示底部面板
    leftWidth: { type: Number, default: 300 }, // 左侧面板宽
    footerHeight: { type: Number, default: 250 }, // 底部面板高
    defaultFooterOpen: { type: Boolean, default: true }, // 底部面板是否默认打开
  },
  data() {
    return {
      firstOpen: true,
      width: 0,
      height: 0,
      originLeftWidth: 300,
      originFooterHeight: this.footerHeight,
      asideWidthLeft: this.originLeftWidth,
      asideWidthRight: this.originRightWidth,
      mainWidth: 0,
      footerPanelHeight: 0,
      mainHeight: 0,
      captionVisible: true,
      footerPanelRate: 0.6, // 底部面板最大高度占比
      rightPanelRate: 0.6, // 右侧面板最大宽度占比
      fold: {
        isFoldLeft: false, // 左侧是否展开
        isFoldFooter: !this.defaultFooterOpen,
        isFoldRight: false,
      },
      size: 11, // resize大小
      win: null, // window
      myEvent: null, // 自定义事件
      timeStamp: 0, // 防抖
      debounce: null,
    };
  },
  computed: {
    originRightWidth: () => {
      return 400;
    },
  },
  watch: {
    fold: {
      handler() {
        this.$emit('fold', this.fold)
      },
      deep: true
    },
    width: {
      handler() {
        if (this.width === 0) return;
        if (this.width <= 1000) {
          this.asideWidthLeft = 210;
          this.originLeftWidth = 210;
          return;
        }
        if (this.width <= 1366) {
          this.asideWidthLeft = 230;
          this.originLeftWidth = 230;
          return;
        }
        if (this.width <= 1400) {
          this.asideWidthLeft = 240;
          this.originLeftWidth = 240;
          return;
        }
        if (this.width <= 1440) {
          this.asideWidthLeft = 280;
          this.originLeftWidth = 280;
          return;
        }
        if (this.width <= 1600) {
          this.asideWidthLeft = 300;
          this.originLeftWidth = 300;
        }
        this.asideWidthLeft = this.leftWidth;
        this.originLeftWidth = this.leftWidth;
      },
    },
    height: {
      handler() {
        if (this.height === 0) return;
        if (this.height <= 500) {
          this.originFooterHeight = 150;
        }
      },
    },
    mainHeight: {
      handler() {
        this.$nextTick(() => {
          this.$emit("main-height-change");
        });
      },
    },
    rightVisible: {
      handler() {
        // 触发resize事件
        this.$nextTick(() => {
          this.win.dispatchEvent(this.myEvent);
        });
      },
      immediate: true,
    },
    footerVisible: {
      handler() {
        if (this.footerVisible) {
          this.footerPanelHeight = !this.defaultFooterOpen
            ? this.size
            : this.originFooterHeight;
          // this.footerPanelHeight = (this.defaultFooterOpen === false || this.firstOpen === false) ? this.size : this.originFooterHeight
          // if (this.firstOpen) {
          //   this.firstOpen = false
          // }
        } else {
          this.footerPanelHeight = 0;
        }
        // 触发resize事件
        this.$nextTick(() => {
          this.win.dispatchEvent(this.myEvent);
        });
      },
      immediate: true,
    },
    asideWidthLeft: {
      handler(val) {
        if (val === this.size) {
          this.fold.isFoldLeft = true;
        } else {
          this.fold.isFoldLeft = false;
        }
      },
    },
    footerPanelHeight: {
      handler() {
        if (val === 0) return void 0;
        if (val === this.size) {
          this.fold.isFoldFooter = true;
        } else {
          this.fold.isFoldFooter = false;
        }
      },
    },
    asideWidthRight: {
      handler(val) {
        if (val === this.size) {
          this.fold.isFoldRight = true;
        } else {
          this.fold.isFoldRight = false;
        }
      },
    },
  },
  methods: {
    resizeLogic() {
      const layout = this.$el;
      // border: 2
      this.width = layout.offsetWidth - 2;
      // 主区域宽度 = layout父元素宽度 - 左边栏宽度 - 右边栏宽度
      this.mainWidth =
        this.width -
        (this.leftVisible ? this.asideWidthLeft + this.size : 0) -
        (this.rightVisible ? this.asideWidthRight + this.size : 0);
      this.height = layout.offsetHeight;
      // 主区域高度 = layout父元素高度 - 底部面板高度
      this.mainHeight =
        this.height -
        (this.footerVisible ? this.footerPanelHeight + this.size : 0);
    },
    // 左侧点击展示收起
    resizeLeftClick() {
      if (this.asideWidthLeft > this.size) {
        this.asideWidthLeft = this.size;
      } else {
        // 若左侧完全收起，点击恢复初始大小
        this.asideWidthLeft = this.originLeftWidth;
      }

      // 主区域宽度 = layout父元素宽度 - 左边栏宽度 - 右边栏宽度
      this.mainWidth =
        this.width -
        (this.leftVisible ? this.asideWidthLeft + this.size : 0) -
        (this.rightVisible ? this.asideWidthRight + this.size : 0);

      this.$nextTick(() => {
        this.win.dispatchEvent(this.myEvent);
      });
    },
    // 底部点击展示收起
    resizeFooterClick() {
      if (this.footerPanelHeight > this.size) {
        this.footerPanelHeight = this.size;
      } else {
        // 若底部完全收起，点击恢复初始大小
        this.footerPanelHeight = this.originFooterHeight;
      }
      // 主区域高度 = layout父元素高度 - 底部面板高度
      this.mainHeight =
        this.height -
        (this.footerVisible ? this.footerPanelHeight + this.size : 0);
      // 触发resize事件
      this.$nextTick(() => {
        this.win.dispatchEvent(this.myEvent);
      });
    },
    // 右侧点击展示收起
    resizeRightClick() {
      if (this.asideWidthRight > this.size) {
        this.asideWidthRight = this.size;
      } else {
        // 若右侧完全收起，点击恢复初始大小
        this.asideWidthRight = this.originRightWidth;
      }
      // 主区域宽度 = layout父元素宽度 - 左边栏宽度 - 右边栏宽度
      this.mainWidth =
        this.width -
        (this.leftVisible ? this.asideWidthLeft + this.size : 0) -
        (this.rightVisible ? this.asideWidthRight + this.size : 0);
    },
    closeRight() {
      this.$emit("update:rightVisible", false);
    },
    // 左侧边栏拖拽
    dragControllerDivLeft() {
      const resize = this.$refs.resizeLeft;
      resize.onmousedown = (e) => {
        let startX = e.clientX;
        resize.left = resize.offsetLeft;
        document.onmousemove = (eMove) => {
          // 防抖
          const debounce = this.debounce.exec();
          if (debounce === false) return;
          // 计算并应用位移量
          const endX = eMove.clientX;
          const moveLen = startX - endX;
          startX = endX;
          this.asideWidthLeft -= moveLen;
          // 最小宽度限制
          if (this.asideWidthLeft <= this.size) {
            return (this.asideWidthLeft = this.size);
          }
          // 最大宽度限制
          if (this.asideWidthLeft >= this.width) {
            return (this.asideWidthLeft = this.width);
          }

          // 主区域宽度 = layout父元素宽度 - 左边栏宽度 - 右边栏宽度
          this.mainWidth =
            this.width -
            (this.leftVisible ? this.asideWidthLeft + this.size : 0) -
            (this.rightVisible ? this.asideWidthRight + this.size : 0);
        };

        document.onmouseup = () => {
          resize.style.background = "";
          document.onmousemove = null;
          document.onmouseup = null;
          this.$nextTick(() => {
            this.win.dispatchEvent(this.myEvent);
          });
        };

        return false;
      };
    },
    // 右侧边栏拖拽
    dragControllerDivRight() {
      const resize = this.$refs.resizeRight;
      resize.onmousedown = (e) => {
        let startX = e.clientX;
        resize.left = resize.offsetLeft;
        document.onmousemove = (eMove) => {
          // 防抖
          const debounce = this.debounce.exec();
          if (debounce === false) return;
          // 计算并应用位移量
          const endX = eMove.clientX;
          const moveLen = endX - startX;
          startX = endX;
          this.asideWidthRight -= moveLen;
          // 最小宽度限制
          if (this.asideWidthRight <= this.size) {
            return (this.asideWidthRight = this.size);
          }
          // 最大宽度限制
          if (this.asideWidthRight >= this.rightPanelRate) {
            return (this.asideWidthRight = this.rightPanelRate);
          }

          if (this.asideWidthRight <= 50) {
            this.captionVisible = false;
          } else {
            this.captionVisible = true;
          }

          // 主区域宽度 = layout父元素宽度 - 左边栏宽度 - 右边栏宽度
          this.mainWidth =
            this.width -
            (this.leftVisible ? this.asideWidthLeft + this.size : 0) -
            (this.rightVisible ? this.asideWidthRight + this.size : 0);
        };

        document.onmouseup = () => {
          resize.style.background = "";
          document.onmousemove = null;
          document.onmouseup = null;
          this.$nextTick(() => {
            this.win.dispatchEvent(this.myEvent);
          });
        };

        return false;
      };
    },
    dragControllerDivFooter() {
      const resize = this.$refs.columnResize;
      resize.onmousedown = (e) => {
        let startY = e.clientY;
        resize.left = resize.offsetLeft;
        document.onmousemove = (eMove) => {
          // 防抖
          const debounce = this.debounce.exec();
          if (debounce === false) return;

          // 计算并应用位移量
          const endY = eMove.clientY;
          const moveLen = endY - startY;
          startY = endY;
          this.footerPanelHeight -= moveLen;
          // 最大高度限制
          if (this.footerPanelHeight >= this.height * this.footerPanelRate) {
            return (this.footerPanelHeight =
              this.height * this.footerPanelRate);
          }
          // 最小高度限制
          if (this.footerPanelHeight <= this.size) {
            return (this.footerPanelHeight = this.size);
          }

          // 主区域高度 = layout父元素高度 - 底部面板高度
          this.mainHeight =
            this.height -
            (this.footerVisible ? this.footerPanelHeight + this.size : 0);

          this.$nextTick(() => {
            this.win.dispatchEvent(this.myEvent);
          });
        };

        document.onmouseup = () => {
          resize.style.background = "";
          document.onmousemove = null;
          document.onmouseup = null;

          this.$nextTick(() => {
            this.win.dispatchEvent(this.myEvent);
          });
        };

        return false;
      };
    },
  },
  mounted() {
    this.debounce = new Debounce(150);
    // 开始监听事件
    this.dragControllerDivLeft();
    this.dragControllerDivRight();
    this.dragControllerDivFooter();
    window.addEventListener("resize", this.resizeLogic);
    this.win = window;
    this.myEvent = new Event("resize");

    this.$once("hook:destroyed", () => {
      window.removeEventListener("resize", this.resizeLogic);
    });
  },
};
</script>

<style lang="scss" scoped>
.layout-warpper {
  height: 100%;
  width: 100%;
  display: flex;
  padding: 0px;
  flex-direction: column;
  flex: 1;
  .layout {
    flex: 1;
    display: flex;
    flex-direction: row;
    height: 100%;
    overflow: hidden;
    .layout-item {
      flex: 1;
      overflow: hidden;
      &.layout-aside {
        flex: 0 0 420px;
      }
    }
    .layout-left-aside {
      position: relative;
      .layout-left-aside-content {
        margin-right: 10px;
        border: 1px solid #ebeef5;
        height: 100%;
      }
      .aside-resize {
        right: 0;
      }
    }
    .aside-resize {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 10px;
      cursor: e-resize;
      .aside-arrow {
        text-align: center;
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        width: 100%;
        height: 70px;
        line-height: 70px;
        margin: auto;
        cursor: pointer;
        background: #67c23a;
        i {
          font-size: 12px;
          text-align: center;
          color: #eee;
          margin-left: -1px;
        }
      }
    }
    .layout-main {
      display: flex;
      flex-direction: column;
      &-wrapper {
        height: 100%;
        flex: 1;
        overflow: hidden;
        border: 1px solid #ebeef5;
        /*>div {*/
        /*  height: 100%;*/
        /*}*/
      }
      &-footer {
        border: 1px solid #dcdfe6;
        position: relative;
        overflow: hidden;
        .column-resize {
          border-bottom: 1px solid #dcdfe6;
          background: #e5e6e6;
          cursor: n-resize;
          .footer-arrow {
            text-align: center;
            width: 70px;
            height: 5px;
            line-height: 5px;
            background: #67c23a;
            margin: 0 auto;
            cursor: pointer;
            .arrow {
              width: 70px;
              height: 5px;
            }
          }
        }
        .layout-main-row-content {
          // 5px
          height: calc(100% - 6px);
        }
      }
    }
    .layout-right-aside {
      position: relative;
      .aside-resize {
        left: 0;
        border-right: 1px solid #dcdfe6;
      }
      .layout-right-aside-wrapper {
        margin-left: 20px;
        height: 100%;
      }
      border-left: 1px solid #dcdfe6;
      &-header {
        position: relative;
        z-index: 1;
        margin-left: -20px;
        background-color: #fff;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 28px;
        padding-left: 12px;
        border-bottom: 1px solid #dcdfe6;
        .layout-right-caption {
          padding-left: 20px;
          width: 0;
          font-size: 1.17em;
          font-weight: normal;
          white-space: nowrap;
        }
        .close-btn {
          position: absolute;
          right: 0;
          padding-right: 12px;
          background: #fff;
          cursor: pointer;
          font-size: 1.2em;
        }
      }
      &-content {
        height: calc(100% - 28px);
        padding-bottom: 12px;
      }
    }
  }
}
</style>