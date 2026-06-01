<template>
   <bw-ai ref="bwAi" :question="question" :aiType="'normal'"></bw-ai>
</template>
<script>
   export default{
      data(){
         return {
            question: '' // 请对工程名称是【国网浙江杭州200kV大陆变电站2号主变返厂改造】进行估算审查
         }
      },
      created(){
         
      },
   }
</script>