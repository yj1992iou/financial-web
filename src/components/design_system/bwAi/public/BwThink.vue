<template>
  <!-- 特殊的业务需要的打字机 -->
  <div class="print_robot">
    <template v-for="item in printList">
      <vue-markdown v-if="item.type && item.type.includes('md')" class="resultMd" :source="item.answer"  />
      <span v-if="item.answer && item.type && !item.type.includes('md')" :key="item.id" :class="['init', ...[item.type || '']]" @click="clickFn(item)">{{ item.answer }}</span>
      <br v-if="item.type && item.type.includes('br')" />
    </template>
    <i class="el-icon-loading" v-show="ending"></i>
  </div>
</template>

<script>
import VueMarkdown from "vue-markdown";
export default {
  components: {
    VueMarkdown
  },
  props: {
    // 格式化函数
    format: {
      type: Function,
      default: null
    },
    speed: {
      type: Number,
      default: 30
    },
  },
  data(){
    return {
      // 打印机输出的字符串
      currentValue: "",
      // 动态组装打印对象集合
      printList: [],
      // 输出集合的原数据
      outPutList: [],
      // 输出的状态
      outPutStatus: false,
      // 输出的索引
      outPutIndex: -1,
      // 当前的输出对象
      currentOutPut: {},
      // 结束状态
      ending: false,
    }
  },
  methods: {
    clickFn(item){
      if(item.type && item.type.includes('click')){
        this.$emit('click', item)
      }
    },
    // 插入数据 【兼容结尾类型数据】
    async appendData(item){
      this.ending = true;
      this.outPutStatus = false;
      const ids = this.outPutList.map((list)=>{return list.id})
      if(ids.includes(item[0].id)){
        this.outPutList[ids.indexOf(item[0].id)].answer+=item[0].answer
      }else{
        this.outPutList.push(...item);
      }
      // 如果输出的状态是false表示打字机已经停止打印了
      if(this.outPutStatus == false){
        await this.print()
      }
    },
    // 开始输出打字
    init(text){
      this.ending = true;
      this.outPutIndex = -1;
      this.currentValue = "";
      this.outPutList = [...text];
      this.printList = [];
      this.print();
    },
    // 设置打字速度
    async setSpeed(){
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve();
        }, this.speed);
      }) 
    },
    // 打字机输出
    async print(){
      // 标记为正在输出
      this.outPutStatus = true;
      // 输出索引+1
      this.outPutIndex += 1;
      const targetCurrent = this.outPutList[this.outPutIndex];
      // 输出结束
      if(targetCurrent && targetCurrent.is_design_end || !targetCurrent){
        this.outPutStatus = false;
        this.ending = false;
        this.$emit("finish", targetCurrent)
        return
      }
      let model = {
        id: targetCurrent.id || "",
        type: targetCurrent.type || [],
        answer: ""
      };
      this.currentOutPut = model;
      this.printList.push(model);
      // 开始输入值
      for(let i = 0; i < (targetCurrent.answer || '').length; i++){
        await this.setSpeed();
        // 如果存在格式化操作，需要进行格式化
        let answer = targetCurrent.answer[i];
        if(this.format){
          answer = await this.format(targetCurrent.answer[i], targetCurrent.answer);
        }
        model.answer += answer;
        this.$emit("print", model.answer);
      }
      if(this.outPutIndex < this.outPutList.length - 1){
        await this.print();
      }else{
        this.outPutStatus = false;
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.print_robot{
  width: 100%;
  ::v-deep .init{
    font-size: 14px;
    font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
  }
  ::v-deep .think{
    color: rgba(0,0,0, .5);
  }
  ::v-deep .bold{
    font-weight: bold;
  }
  ::v-deep .link{
    color: #007aff;
    cursor: pointer;
  }
  ::v-deep .error{
    color: #ff3b30;
    cursor: help;
  }
  ::v-deep .code{
    display: block;
    width: 100%;
    background: #f5f5f5;
    padding: 10px;
    border-radius: 5px;
  }
  ::v-deep .title{
    display: block;
    width: 100%;
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 10px;
  }
  ::v-deep .resultMd{
    margin-top: 10px;
    p {
      font-size: 13px;
    }
    img {
      display: block;
      width: 200px;
      height: 200px;
    }
  }
  ::v-deep .click{
    cursor: pointer;
    color: #007aff !important;
    margin: 0px 5px;
  }
  ::v-deep .quote{
    color: #1296db;
    cursor: help;
    color: #999;
    margin-right: 10px;
  }
}
::v-deep table{
  width: 100%;
  border-collapse: collapse;
  margin: 10px 0px;
}
::v-deep th{
  border: 1px solid #dddddd !important;
  text-align: center !important;
  padding: 8px !important;
  font-size: 13px !important;
}
::v-deep tr{
  border: 1px solid #dddddd !important;
  text-align: left !important;
  padding: 8px !important;
  font-size: 13px;
  height: 40px;
  text-indent: 10px;
}
::v-deep th{
  background-color: #1890ff;
  color: white;
}
::v-deep th:nth-of-type(3){
  width: 60%;
}
::v-deep li,::v-deep p,::v-deep ul{
  font-size: 13px!important;
}
::v-deep ol{
  padding-left: 48px!important;
}
</style>