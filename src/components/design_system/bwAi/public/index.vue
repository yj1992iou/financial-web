<template>
  <div class="ai-box">
    <div v-for="item in resultList" :key="item.id">
      <div class="question" v-if="item.question">
        <div class="text">{{ item.question }}</div>
      </div>
      <div class="answer" v-else>
        <div class="content_result">
          <div v-if="item.answer" class="text">{{ item.answer }}</div>
          <BwThink v-if="item.refId" :ref="'bwResult' + item.refId" @print="printFn" @finish="finish" @click="clickFn"></BwThink>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BwThink from "./BwThink.vue";
// import BwThink from "@/components/system/BwThink/index.vue";
export default {
  components: {
    BwThink,
  },
  props:{

  },
  data(){
    return {
      resultList: [
        {
          id: 1,
          question: '',
          answer: '欢迎使用智能造价小助手~',
          refId: '',
        },
        {
          id: 2,
          question: '请对工程名称是【XX】进行预估费用测算',
          answer: '',
          refId: '',
          data: [],
        },
      ],
    }
  },
  created() {
    this.$nextTick(()=>{
      const randomId = new Date().getTime()
      this.appendData({
        id: randomId,
        refId: randomId,
        question: '',
        data: [
          { id: randomId, answer: "正在思考中,请稍后...", type: ['text', 'br'] },
        ]
      });
    })
  },
  methods: {
    printFn(){

    },
    finish(){

    },
    clickFn(){

    },
    // 插入数据
    async appendData(item){
      this.resultList.push(item);
      await this.$nextTick();
      this.$refs['bwResult' + item.refId][0].init(item.data);
    },
  }
}
</script>
<style lang="scss" scoped>
.ai-box{
  padding: 16px;
  max-height: calc(100% - 40px);
  overflow-y: auto;
}
.question{
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: 15px;
  .text{
    max-width: 60%;
    word-break: break-all;
    box-shadow: 0 5px 5px 0 #00000026;
    padding: 10px 16px;
    border-radius: 10px;
    color: #333333;
    font-size: 16px;
    background-color: #81d3f8;
    border: 1px solid #81d3f8;
  }
  .avatar{
    width: 30px;
    height: 30px;
    border-radius: 50%;
    margin-left: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.answer{
  width: 100%;
  display: flex;
  margin-bottom: 10px;
  .content_result{
    flex: 1;
    margin-top: 5px;
    margin-right: 60px;
    .text{
      width: 60%;
      border-radius: 10px;
      padding: 10px 16px;
      box-shadow: 0 4px 4px 0 #00000026;
      color: #333333;
      border: 1px solid #ebeef5;
      font-size: 16px;
    }
    ::v-deep .print_robot{
      padding: 6px 30px;
      width: 60%;
      box-sizing: border-box;
      background: rgba(230, 246, 247, 1);
      border-radius: 10px;
      border: 1px solid rgba(237, 248, 249, 1);
      font-size: 16px;
      filter: drop-shadow(2px 6px 1px rgba(0, 0, 0, 0.35));
    }
  }
}
</style>