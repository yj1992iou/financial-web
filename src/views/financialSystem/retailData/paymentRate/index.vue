<template>
    <div>
        <div class="white-box pr-0">
            <div class="d-flex jc-between">
                <div>
                    <el-input placeholder="搜索本位名称/兑换币种名称" suffix-icon="el-icon-search" v-model="searchModel.keyWords" style="width: 240px;" class="mr-10"></el-input>
                </div>
                <div class="mr-10">
                    <el-button class="ml-10" type="primary" size="small" @click="addZfhl">新增</el-button>
                    <el-button class="ml-10" type="default" size="small">刷新</el-button>
                </div>
            </div>
        </div>
        <div class="white-box mt-10">
            <div style="margin-bottom: 12px;">
                <span class="table-top-btn table-top-btn-noborder">已选中{{selectNum}}条</span>
                <span class="table-top-btn" @click="evnableDisable('启用')">启用</span>
                <span class="table-top-btn" @click="evnableDisable('禁用')">禁用</span>
            </div>
            <pro-table :columns="tableList" :tableData="tableData" @selection-change="selectionChange" :onlySelect="false" ref="table" :ischeck="true" :isindex="false" :height="mainHeight - 170" @cellclick="cellClick">
                
            </pro-table>
            <!-- 新增 -->
            <bw-popup :show.sync="zfhlShow" title="支付汇率" :width="30" :showBtn="false">
                <bw-form ref="zfhlFormList" :cols="zfhlCols" :labelWidth="100" :model="zfhlModel">
                    <template #dhbz>
                        <el-select v-model="zfhlModel.dhbz" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                            <el-option disabled class="select-th">
                                <p>币种编码</p>
                                <p>币种名称</p>
                            </el-option>
                            <div style="max-height: 180px;overflow-y: auto;">
                                <el-option v-for="item in filterList.departments" :label="item.text"
                                :value="item.value" class="select-td">
                                    <p>{{item.text}}</p>
                                    <p>{{item.value}}</p>
                                </el-option>
                            </div>
                        </el-select>
                        <span class="moreIcon" @click="bbMore">...</span>
                    </template>
                    <template #sxsj>
                        <el-date-picker v-model="zfhlModel.sxsj" type="datetime" placeholder="选择生效时间"></el-date-picker>
                    </template>
                </bw-form>
                <div class="d-flex jc-end mt-10">
                    <div>
                        <el-button type="primary" size="mini" @click="zfhlSave">保存</el-button>
                        <el-button type="default" size="mini" @click="zfhlShow=false;">取消</el-button>
                    </div>
                </div>
            </bw-popup>
            <!-- 币别更多 -->
            <bw-popup :show.sync="bbShow" title="币别" :width="50" :showBtn="false">
                <pro-table :columns="tableListBb" :tableData="tableDataBb" @selection-change="selectionChangeBb" :onlySelect="true" ref="table" :ischeck="true" :isindex="false" :height="300" :ispagination="false">
                    
                </pro-table>
                <div class="d-flex jc-end mt-10">
                    <div>
                        <el-button type="primary" size="mini" @click="bbSave">保存</el-button>
                        <el-button type="default" size="mini" @click="bbShow=false;">取消</el-button>
                    </div>
                </div>
            </bw-popup>
        </div>
    </div>
</template>

<script>
import {  tableList, tableListBb,zfhlCols } from './config.js'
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
            activeMouseId: "",
            selectNum: 0,
            selection: [],
            // 支付汇率
            zfhlCols,
            zfhlShow: false,
            zfhlModel: {},
            // 币别
            selectionBb: [],
            bbShow: false,
            tableListBb,
            tableDataBb: [],
        }
    },
    created(){
    },
    methods:{
        search(){

        },
        // 新增编辑
        addZfhl(data){
            if(data.id){
                this.zfhlModel = {...data}
            }
            this.zfhlShow = true
        },
        cellClick({row}){
           
            this.addZfhl(row)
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
        async zfhlSave(){
            await this.$refs.zfhlFormList.verify()
        },
        // 币别更多
        bbMore(){
            this.bbShow = true
        },
        selectionChangeBb(data){
            this.selectionBb = data;
        },
       
        bbSave(){
            if(!this.selectionBb.length){
                return this.bwWarnMsg("请选择要执行的数据。")
            }
        }
    }
}
</script>
<style lang="scss" scoped>

</style>