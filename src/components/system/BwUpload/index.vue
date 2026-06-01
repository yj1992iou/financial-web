<template>
  <!-- 上传组件 -->
  <component :is="type" v-bind="$attrs" v-on="$listeners" :ref="type">
    <template #custom>
      <slot name="default"></slot>
    </template>
  </component>
</template>

<script>
import aliUpload from "@/components/system/BwUpload/aliUpload/index.vue";
import localUpload from "@/components/system/BwUpload/localUpload/bwUpload.vue";
import obsUpload from "@/components/system/BwUpload/obsUpload/index.vue";
import minioUpload from '@/components/system/BwUpload/minioUpload/index.vue'
import { uploadType } from "@/config"
export default {
  components:{
    aliUpload,
    localUpload,
    obsUpload,
    minioUpload
  },
  props:{
    type:{
      type: String,
      default: uploadType
    }
  },
  data(){
    return {}
  },
  methods: {
    // 清空方法
    clearFiles(){
      this.$refs[this.type] && this.$refs[this.type].clearFiles && this.$refs[this.type].clearFiles()
    }
  }
}
</script>