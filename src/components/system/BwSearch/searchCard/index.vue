<template>
  <!-- 搜索组件card -->
  <div class="searchCard">
    <div class="label" :style="{ width: labelWidth + 'px' }">
      <span class="required" v-if="required">*</span>
      <span class="text">{{label}}：</span>
    </div>
    <div class="content">
      <!-- 展示内容 -->
      <slot name="default"></slot>
      <!-- 报错提示 -->
      <span class="errorText" v-if="errorText">{{errorText}}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'searchCard',
  props:{
    label:{ // 显示label值
      type: String,
      default: ''
    },
    required: { // 是否为必填项
      type: Boolean,
      default: false,
    },
    errorText:{ // 报错信息
      type: String,
      default: ''
    },
    labelWidth: { // 左侧label宽度
      type: Number,
      default: 100
    }
  },
}
</script>

<style lang="scss" scoped>
.searchCard{
  position: relative;
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  .label{
    display: flex;
    align-items: center;
    justify-content: flex-end;
    .required {
      color: red;
    }
    .text{
      display: block;
      font-size: 13px;
    }
  }
  .content{
    position: relative;
    display: flex;
    width: 215px !important;
    .errorText{
      position: absolute;
      bottom: -15px;
      left: 0px;
      font-size: 12px;
    }
  }
}
</style>