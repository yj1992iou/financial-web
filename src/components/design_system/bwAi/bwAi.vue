<template>
  <!-- 自动问答ai -->
  <div class="ai-box" v-if="(aiType=='normal' || aiType=='normalGg') && !isZjAi" id="boxContent">
    <div v-for="item in resultList" :key="item.id">
      <div class="question" v-if="item.question">
        <div class="text">{{ item.question }}</div>
      </div>
      <div class="answer" v-else>
        <div class="content_result">
          <div v-if="item.answer" class="text">{{ item.answer }}</div>
          <BwThink v-if="item.refId" :ref="'bwResult' + item.refId" @print="printFn" @finish="finish" @click="clickFn" :speed="speed"></BwThink>
        </div>
      </div>
    </div>
  </div>
  <!-- 对话框ai -->
  <div class="ai-box-dialogue" v-else-if="aiType=='dialogue' && !isZjAi" id="boxContents">
    <div class="">
      <div v-for="item in resultList" :key="item.id">
        <div class="question" v-if="item.question">
          <div class="text">{{ item.question }}</div>
        </div>
        <div class="answer" v-else>
          <div class="content_result">
            <div v-if="item.answer" class="text">{{ item.answer }}</div>
            <BwThink v-if="item.refId" :ref="'bwResult' + item.refId" @print="printFn" @finish="finish" @click="clickFn" :speed="speed"></BwThink>
          </div>
        </div>
      </div>
    </div>
    <div>
      <div class="d-flex jc-start question-box">
        <span>可以尝试提问：</span>
        <div class="d-flex jc-start">
          <p v-for="(item,index) in questionList" @click="insertQuestion(item)" :key="'question_'+index" :title="item">{{ item }}</p>
        </div>
      </div>
      <div :class="['bottom_input']">
        <el-input type="textarea" v-model="searchStr" :rows="4" resize="none" id="searchInput"></el-input>
        <div class="submit">
          <svg @click="submit" t="1743575918967" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1522" width="128" height="128"><path d="M523.73504 319.29344h-204.8c-16.896 0-30.72-13.824-30.72-30.72s13.824-30.72 30.72-30.72h204.8c16.896 0 30.72 13.824 30.72 30.72s-13.824 30.72-30.72 30.72zM605.65504 452.41344h-286.72c-16.896 0-30.72-13.824-30.72-30.72s13.824-30.72 30.72-30.72h286.72c16.896 0 30.72 13.824 30.72 30.72s-13.824 30.72-30.72 30.72z" fill="#FFFFFF" p-id="1523"></path><path d="M512 512m-389.7856 0a389.7856 389.7856 0 1 0 779.5712 0 389.7856 389.7856 0 1 0-779.5712 0Z" fill="#3889FF" p-id="1524"></path><path d="M751.43168 315.33056L268.78976 500.45952a5.24288 5.24288 0 0 0-0.9216 9.33888l119.52128 75.48928c1.75104 1.10592 3.9936 1.0752 5.71392-0.07168l140.50304-93.67552c4.80256-3.20512 10.50624 2.56 7.24992 7.33184l-85.36064 125.19424a5.25312 5.25312 0 0 0 1.536 7.40352l121.53856 76.75904a5.25312 5.25312 0 0 0 7.59808-2.29376l171.9296-383.54944a5.24288 5.24288 0 0 0-6.66624-7.05536zM383.87712 619.27424l-12.43136 45.57824c-1.81248 6.656 5.59104 11.99104 11.33568 8.17152l37.28384-24.86272a7.46496 7.46496 0 0 0 0.63488-11.93984l-24.86272-20.71552a7.44448 7.44448 0 0 0-11.96032 3.76832z" fill="#FFFFFF" p-id="1525"></path></svg>
        </div>
      </div>
    </div>
  </div>
  <!-- 浙江ai小助手 -->
  <div v-else id="boxContentZj">
    <div id="zjai" style="display: none;" :style="{'height': mainHeight?mainHeight - 60 + 'px':'900px'}"></div>
  </div>
</template>

<script>
import BwThink from "./public/BwThink.vue";
import { guid } from '@/utils/auth';
export default {
  components: {
    BwThink,
  },
  props:{
    aiType: {
      type: String,
      default: "normal" // normal(需求管理)/normalGg(估概算审查) / dialogue(对话) / zjai
    },
    Authorization: {
      type: String,
      default: 'Bearer app-Z7K8q1QubdpDluM1qfGFnjTr',
    },
    aiQuery: {
      type: Object,
      default: () => ({
        "query":{},
        "inputs": {
          "agentBaseUrl": 'http://10.1.17.40:18088/zjequipaizjgk/',
          "requirementCode": 'xq001',
          // projectId: '111',
          // phase: '可研',
          // attId: '5aa0a9f32c2644258e2991057185da1f',
        },
      })
    },
    resultList: {
      type: Object,
      default: () => ([])
    },
    speed: {
      type: Number,
      default: 30,
    },
    question: {
      type: String,
      default: '',
    },
    agentCode:{
      type: String,
      default: '',
    },
  },
  data(){
    return {
      questionList: ['安装费用包含哪些', '更换主变压器工程，电压等级为750kV，设备形式为三绕组，700MVA，对应的设备费用、平均造价及参考区间为多少'],
      searchStr: '',
      isZjAi: window.g.isZjAi || process.env.VUE_APP_URL || process.env.NODE_ENV === "production",
      isFinished: true,
      senderBox: null,
    }
  },
  created() {
    this.$nextTick(()=>{
      if(this.isZjAi){
        this.init()
      }
    })
  },
  methods: {
    init(){
      if(!this.isZjAi){
        if(this.aiType=='normal'){
          const randomId = new Date().getTime()
            this.appendData({
              id: randomId,
              refId: randomId,
              question: '',
              data: [
                { id: randomId, answer: "正在思考中，请稍后...", type: ['text', 'br'] },
              ]
            });
            this.queryAIModel({
              "response_mode": "streaming",
              "user": "abc-123",
              ...this.aiQuery,
            }, randomId)
        }else if(this.aiType=='dialogue'){
          this.addEvent(window, 'keydown', (e)=>{
            if(e.keyCode==18){
              this.submit()
            }
          });
          this.resultList = [
            {
              id: 1,
              answer: '欢迎使用智能造价小助手~',
            },
          ]
        }else{
          const randomId = new Date().getTime()
          this.resultList = [
            {
              id: 1,
              answer: '欢迎使用智能造价小助手~',
            },
            {
              id: 2,
              question: '请对工程名称是【国网浙江杭州200kV大陆变电站2号主变返厂改造】进行估算审查',
            },
          ]
          this.appendData({
            id: randomId,
            refId: randomId,
            question: '',
            data: [
              { id: randomId, answer: "正在思考中，请稍后...", type: ['text', 'br'] },
            ]
          });
          this.queryAIModel({
            "response_mode": "streaming",
            "user": "abc-123",
            ...this.aiQuery,
          }, randomId)
        }
      }else{
        const data  = JSON.parse(sessionStorage.getItem('hy-user-info'))
        // data.sseId = guid()
        // sessionStorage.setItem('hy-user-info', JSON.stringify(data))
        const params = {
          userId: data.userId,
          userName: data.userName,
          userNo: data.userName,
          dept: '1909841FD58426163B93C72E50F4FB69',  //  *
          org: '1096FA0035D17535E05379FB50152672', // 
          sseId: data.sseId,
          commonToken: data.userToken,
          bureauTitle: data.bureauTitle,
          departmentTitle: data.departmentTitle,
          userTitle: data.userTitle,
        }
        if(!sessionStorage.getItem('isAgentCode')){
          // this.$Get('/sysMessage/user/conn',{...params,sseId: guid()})
          // sessionStorage.setItem('isAgentCode', true)
        }
        AIAssistant.config({
          container: '#zjai',
          title: '欢迎使用智能造价小助手',
          closable: false,
          debug: true,
          fullIframe: true,
          questionGuide: '', // 针对用户提问的引导文本
          agentCode: 'bw-equip-agent001', // 智能体编码
          className: 'bwAi',
          metadata:{
            // input:"{\"requirementCode\":\"xq001\",\"requirementName\":\"项目需求001\",\"solutionScale\":\"方案规模：(1)在220kV大陆变35kV母线加装电抗器(油浸式)1组,容量为20Mvar。(2)新增电抗器开关柜一面,布置于第一35kV配电装置室内。(3)新增35kV电抗器保护测控装置一台、35kV线路保护测控装置一台、电度表1块(由局出资),就地放置于电抗器开关柜内;敷设相应二次控制电缆。\",\"equipInfoList\":[{\"equipmentName\":\"电抗器\",\"modType\":\"更换电抗器工程\", \"voltageLevel\":\"35kV\",\"equipmentModel\":\"油浸式\",\"unit\":\"组\",\"quantity\":\"1\"},{\"equipmentName\":\"开关柜\", \"modType\" :\"更换开关柜工程\", \"voltageLevel\":\"35kV\",\"equipmentModel\":\"\",\"unit\":\"面\",\"quantity\":\"1\"},{\"equipmentName\":\"电抗器保护测控装置\", \"modType\":\"更换电抗器保护测控装置工程\", \"voltageLevel\":\"35kV\",\"equipmentModel\":\"\",\"unit\":\"台\",\"quantity\":\"1\"},{\"equipmentName\":\"线路保护测控装置\", \"modType\":\"更换线路保护测控装置工程\", \"voltageLevel\":\"5kV\",\"equipmentModel\":\"\",\"unit\":\"台\",\"quantity\":\"1\"},{\"equipmentName\":\"电度表\", \"modType\":\"更换电度表工程\",\"voltageLevel\":\"\",\"equipmentModel\":\"\",\"unit\":\"块\",\"quantity\":\"1\"}]}"
          },
          mode: 'business', //business (业务模式，会话历史、点赞等功能不可用) ,framework(框架模式，agentCode不可用)
        })
        
        AIAssistant.ask('安装费用包含哪些', (data)=>{
          console.log(11111,data)
        },{agentCode: 'bw-equip-agent002',mode:"framework"})
      }
    },
    printFn(item){
      this.isFinished = false;
      this.scrollTableToBottom();
      this.$emit('print', item);
    },
    finish(){
      this.isFinished = true;
    },
    clickFn(){

    },
    scrollTableToBottom(){
      let boxContent = document.getElementById("boxContent");
      let boxContents = document.getElementById("boxContents");
      let boxContentZj = document.getElementById("boxContentZj");
      if (boxContent) {
        requestAnimationFrame(() => {
          boxContent.scrollTop = boxContent.scrollHeight;
        });
      }
      if (boxContents) {
        requestAnimationFrame(() => {
          boxContents.scrollTop = boxContents.scrollHeight;
        });
      }
      if (boxContentZj) {
        requestAnimationFrame(() => {
          boxContentZj.scrollTop = boxContentZj.scrollHeight;
        });
      }
    },
    // 查询AI数据
    async queryAIModel(queryModel, refId) {
      let that = this;
      const url = "/dify/chat-messages";
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: this.Authorization,
        },
        body: JSON.stringify(queryModel),
      };
      try {
          const response = await fetch(url, options);
          if (!response.body) {
            throw new Error('ReadableStream is not available in this browser.');
          }
          const reader = response.body.getReader();
          const textDecoder = new TextDecoder('utf-8');
          let result = '';
          // 读取流并拼接数据
          const readStream = async () => {
            let { done, value } = await reader.read();
            if (done) {
              try {
                let dataArr = result.split("data: ");

                dataArr.forEach(item => {
                  if (item) {
                    let data;
                    if(item.indexOf('event: ping')!=-1){
                      data = JSON.parse(item.replace(/event: ping/g, ''));
                    }else{
                      data = JSON.parse(item);
                    }
                    if (data.event == 'message_end') {
                      that.supplementData({
                        refId,
                        data: [
                          { id: new Date().getTime() + 'end', is_design_end: true,answer: '' }
                        ]
                      })
                    }
                    if (data.event == 'message') {
                      console.log(1111,data)
                      data.answer && that.supplementData({
                        refId,
                        data: [
                          { id:  data && data.message_id || new Date().getTime() + Math.random(), answer: data.answer, type: ['md','text'] }
                        ]
                      })
                    }
                  }
                });
                that.supplementData({
                  refId,
                  data: [
                    { id: new Date().getTime() + 'end', is_design_end: true }
                  ]
                })
              } catch (e) {
                console.error('JSON 解析失败:', e);
              }
              return;
            }
            result += textDecoder.decode(value, { stream: true });
            await readStream(); // 继续读取下一块数据
          };
          await readStream();
        } catch (error) {
          console.error('Error:', error);
        }
    },
    submit(){
      if(!this.searchStr || !this.isFinished) return
      this.insertQuestion(this.searchStr)
    },
    // 插入数据
    async insertQuestion(question){
      let randomId = new Date().getTime();
      this.appendData(
        {
          id: randomId,
          refId: randomId,
          question: question,
        }
      );
      this.appendData(
          {
            id: randomId,
            refId: randomId,
            question: '',
            data: [
              { id: 0, answer: "正在思考中,请稍后:", type: ['text', 'br'] },
            ]
          }
        );
        
        // 触发查询请求
        this.queryAIModel({
          "response_mode": "streaming",
          "user": "abc-123",
          ...this.aiQuery,
          "query": question,
        }, randomId);
        this.searchStr = "";
    },
    // 插入数据
    async appendData(item){
      this.resultList.push(item);
      await this.$nextTick();
      this.$refs['bwResult' + item.refId][0].init(item.data);
    },
    // 补充数据
    async supplementData(item){
      await this.$nextTick();
      this.$refs['bwResult' + item.refId][0].appendData(item.data);
    },
  }
}
</script>
<style lang="scss" scoped>
.ai-box{
  padding: 16px;
  height: calc(100% - 40px);
  overflow-y: auto;
  background: linear-gradient(to bottom, #fff,#d3f0f1);
}
.ai-box-dialogue{
  padding: 16px;
  background: linear-gradient(to bottom, #fff,#d3f0f1);
  height: calc(100% - 40px);
  overflow: hidden;
  >div:nth-of-type(1){
    height: calc(100% - 220px);
    margin-bottom: 10px;
    overflow-y: auto;
  }
}
.question{
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: 15px;
  // margin-top: 10px;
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
    margin-top: 0px;
    .text{
      width: 60%;
      border-radius: 10px;
      padding: 10px 16px;
      box-sizing: border-box;
      box-shadow: 0 4px 4px 0 rgb(115, 113, 113);
      color: #333333;
      border: 1px solid #ebeef5;
      font-size: 16px;
    }
    ::v-deep .print_robot{
      padding: 10px 16px;
      width: 60%;
      box-sizing: border-box;
      background: #fff;
      border-radius: 10px;
      border: 1px solid #ebeef5;
      font-size: 16px;
      filter: drop-shadow(2px 6px 1px rgba(0, 0, 0, 0.35));
    }
  }
}
// 问题列表
.question-box{
  border: solid 1px #dcdfe6;
  margin-bottom: 10px;
  position: relative;
  padding: 10px;
  height: 94px;
  border-radius: 10px;
  box-sizing: border-box;
  width: 100%;
  >span{
    margin-top: 4px;
    display: inline-block;
    width: 150px;
  }
  >div{
    flex-wrap: wrap;
    overflow-y: auto;
  }
  >div>p{
    background: #fff;
    border: solid 1px #ebeef5;
    cursor: pointer;
    margin-right: 13px;
    padding: 2px 12px;
    border-radius: 10px;
    height: fit-content;
    margin-bottom: 6px;
    width: 170px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
// 头部样式
.bottom_input{
  width: 100%;
  position: relative;
  box-sizing: border-box;
  border-radius: 10px;
  .el-textarea{
    border-radius: 10px;
    ::v-deep .el-textarea__inner{
      padding-right: 100px;
      box-sizing: border-box;
      &:focus{
        border-color: #009688;
      }
    }
  }
  .submit{
    position: absolute;
    cursor: pointer;
    right: 28px;
    top: 56%;
    transform: translateY(-50%);
    .icon{
      width: 40px;
    }
  }
}
</style>