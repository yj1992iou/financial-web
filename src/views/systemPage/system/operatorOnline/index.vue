<template>
  <div>
    <!-- 存放树形组件角色分配 -->
      <bw-search :cols="searchList" :model="model" :flodNum="2"  :flod="true" @search="search"></bw-search>
      
      <bw-table :cols="tableList" ref="table" :pageSize="15" url="/sys/operatorOnline/load.do" :where="where" :height="mainHeight - 110">
        <template #btns="val">
          <el-button size="small" type="text" v-permission="'operatorOnline_forceLogout'" @click="operatorOnline_forceLogout(val)">强退</el-button>
        </template>
      </bw-table>
  </div>
</template>

<script>
import {  logout } from '@/api/systemAdmin';
import { searchList, tableList } from "./custom"
import templateVue from "@/mixins/template.vue"
export default {
  extends: templateVue,
  data(){
    return{
      searchList, tableList ,
      where:{},
      searchModel : {
        fdIp: '',
        fdOperatorName: '',
        fdStatus: '',
        fdTokenStatus: '',
      },

      filterBtn : {
        operatorOnline_abandon: { fdTokenStatus: '1' },
        operatorOnline_forceLogout: { fdStatus: '1' },
      },

      model : {},
      }
  },
  methods:{
    operatorOnline_forceLogout(val) {
    // 强退事件
    this.$confirm('将对当前登录用户进行强制退出，是否继续？', "提示信息").then(() => {
      logout({ id: val.data.id }).then((res) => {
        this.$message.success(res.msg);
        this.$refs.table.init()
      });
    }).catch(() => {});
  },

  reset() {
    // 重置事件
    this.searchModel = {
      fdIp: '',
      fdOperatorName: '',
      fdStatus: '',
      fdTokenStatus: '',
    };
    this.model = {};
    this.$refs.table.init()
  },

  operatorOnline_abandon(val) {
    // 注销令牌事件
  },

  search(val) {
    // 搜索事件
    this.searchModel = val;
    this.where = val;
    this.$refs.table.init()
  }
  },

  mounted(){
    this.$refs.table.init()
  }
}
</script>

<style lang="scss" scoped>
.department{
  width: 100%;
  height: 100%;
  justify-content: space-between;
  display: flex;
  .left{
    width: 20%;
    height: 100%;
  }
  .right{
    width: 75%;
    height: 100%;
  }
}
</style>
