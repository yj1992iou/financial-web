<template>
    <div>
        <div class="white-box pr-0">
            <div class="d-flex jc-between">
                <div>
                    <el-input placeholder="搜索商户号" suffix-icon="el-icon-search" v-model="searchModel.keyWords" style="width: 240px;" class="mr-10"></el-input>
                </div>
                <div class="mr-10">
                    <el-button class="ml-10" type="primary" size="small" @click="$router.push({path:'/paymentChannelSettingsAdd'})">新增</el-button>
                    <el-button class="ml-10" type="default" size="small">刷新</el-button>
                </div>
            </div>
        </div>
        <div class="white-box mt-10">
            <div style="margin-bottom: 12px;">
                <span class="table-top-btn table-top-btn-noborder">已选中{{selectNum}}条</span>
                <span class="table-top-btn" @click="evnableDisable('启用')">启用</span>
                <span class="table-top-btn" @click="evnableDisable('禁用')">禁用</span>
                <span class="table-top-btn"@click="deleteTableData">删除</span>
            </div>
            <pro-table :columns="tableList" :tableData="tableData" @selection-change="selectionChange" :onlySelect="false" ref="table" :ischeck="true" :isindex="false" :height="mainHeight - 170">
                
            </pro-table>
        </div>
    </div>
</template>

<script>
import {  tableList, templateTableList, jbxxCol, zdxzCols, passScaleTableList } from './config.js'
import {  } from "@/api/financial/retailData.js"
import { guid } from '@/utils/auth';
import department from "@/views/commonComponent/department/index"
export default {
    components:{
        department,
    },
    data() {
        return {
            // 查询条件
            searchModel: {
                keyWords: "",
            },
            // 表格
            tableList,
            filterList: {},
            tableData:[
                {
                    id:1,
                    status:'启用',
                    qytxmcbzq: true,
                    rj: "",
                }
            ],
            selectNum: 0,
            selection: [],
        }
    },
    created(){
    },
    methods:{
        search(){

        },
        // 删除
        deleteTableData(){
            if(!this.selection.length){
                return this.bwWarnMsg("请选择要执行的数据。")
            }
        },
        evnableDisable(){
            if(!this.selection.length){
                return this.bwWarnMsg("请选择要执行的数据。")
            }
        },
        selectionChange(data){
            this.selection = data;
        },
    }
}
</script>
<style lang="scss" scoped>

</style>