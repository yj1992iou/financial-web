<template>
     <div class="collapse mt-10" :class="isWhiteBox?'white-box':''">
        <div class="d-flex jc-between">
          <p class="collapse-title">
              <span :class="collapseActive?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActive=!collapseActive"></span>
              <span @click="collapseActive=!collapseActive">{{ collapseTitle }}</span>
              <slot name="collapseTitleSlot"></slot>
          </p>
        </div>
        <div v-show="collapseActive">
            <slot name="collapseSlot"></slot>
        </div>
    </div>
</template>

<script>
export default {
  name: 'splitpanes',
  props: {
    collapseTitle: { type: String,default: '基本信息' },
    collapseActive: { type: Boolean,default: true },
    isWhiteBox: { type: Boolean,default: true },
  },

  provide () {
    return {
     
    }
  },

  data: () => ({
   
  }),

  computed: {
    
  },

  methods: {
    
  },

  watch: {
    
  },

  beforeDestroy () {
  },

  mounted () {
    
  }
}
</script>

<style lang="scss">

</style>
