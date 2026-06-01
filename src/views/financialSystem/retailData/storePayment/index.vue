<template>
    <div>
        <div class="white-box pr-0">
            <div class="d-flex jc-between">
                <div>
                    <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
                        <el-tab-pane label="通用收款设置" name="1"></el-tab-pane>
                        <el-tab-pane label="门店收款设置" name="2"></el-tab-pane>
                    </el-tabs>
                </div>
                <div class="mr-10 mt-10">
                    <el-button class="ml-10" type="primary" size="small">保存</el-button>
                    <el-button class="ml-10" type="default" size="small">刷新</el-button>
                </div>
            </div>
        </div>
        <div class="white-box mt-10">
            <pro-table v-if="activeName==1" :columns="tableList" :tableData="tableData" @selection-change="selectionChange" :onlySelect="false" ref="table" :ischeck="false" :isindex="false" :height="mainHeight - 100" :ispagination="false" :cellMouseEnter="cellMouseEnter" :cellMouseLeave="cellMouseLeave">
                <template #xh="val">
                    <span v-if="activeMouseId!=val.data.row.id">{{ val.data.$index+1 }}</span>
                    <p v-else class="tableIcon">
                        <span class="el-icon-circle-plus addIcons" @click="addTableData"></span>
                        <span class="el-icon-remove removeIcons" @click="removeTableData(val.data.$index)"></span>
                    </p>
                </template>
                <template #jsfs="val">
                    <el-select v-model="tableData[val.data.$index].jsfs" placeholder="" class="select-custom">
                        <el-option disabled class="select-th select-one-th" value="" lable="">
                            <p>结算方式名称</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                            :value="item.value"  class="select-td select-one-td">
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                        <el-option disabled class="select-btn" value="" lable="">
                            <p @click="commonAdd('结算方式')">新增</p>
                        </el-option>
                    </el-select>
                </template>
                <template #zh="val">
                    <el-select v-model="tableData[val.data.$index].jsfs" placeholder="" class="select-custom">
                        <el-option disabled class="select-th select-one-th" value="" lable="">
                            <p>账户编码</p>
                            <p>账户名称</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                            :value="item.value"  class="select-td select-one-td">
                                <p>{{item.value}}</p>
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                        <el-option disabled class="select-btn" value="" lable="">
                            <p @click="commonAdd('账户')">新增</p>
                        </el-option>
                    </el-select>
                </template>
                <template #bb="val">
                    <el-select v-model="tableData[val.data.$index].bb" placeholder="" class="select-custom">
                        <el-option disabled class="select-th" value="" lable="">
                            <p>币别编码</p>
                            <p>币别名称</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                            :value="item.value"  class="select-td">
                                <p>{{item.value}}</p>
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                        <el-option disabled class="select-btn" value="" lable="">
                            <p @click="commonAdd('币别')">新增</p>
                        </el-option>
                    </el-select>
                </template>
                <template #zflx="val">
                    <el-select v-model="tableData[val.data.$index].jsfs" filter placeholder="" class="select-custom">
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                            :value="item.value"  class="select-td select-one-td">
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                    </el-select>
                </template>
                <template #zxzffs="val">
                    <el-select v-model="tableData[val.data.$index].zxzffs" placeholder="" class="select-custom">
                        <el-option disabled class="select-th select-one-th" value="" lable="">
                            <p>编码</p>
                            <p>名称</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                            :value="item.value"  class="select-td select-one-td">
                                <p>{{item.value}}</p>
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                    </el-select>
                </template>
                
                <template #hkzf="val">
                    <el-switch v-model="tableData[val.data.$index].hkzf" active-color="#434cd1" inactive-color="#cccccc"></el-switch>
                </template>
                <template #sxh="val">
                    <el-input v-model="tableData[val.data.$index].sxh"></el-input>
                </template>
                <template #sfzz="val">
                    <el-input v-model="tableData[val.data.$index].sfzz"></el-input>
                </template>
                <template #qyzt="val">
                    <el-switch v-model="tableData[val.data.$index].qyzt" active-color="#434cd1" inactive-color="#cccccc"></el-switch>
                </template>
            </pro-table>
            <el-row v-else>
                <el-col :span="4" style="padding-right: 10px;">
                    <p class="d-flex jc-between" style="height: 30px;margin-bottom: 10px;">
                        <span>分类树</span>
                    </p>
                    <div style="width:calc(100%);overflow: auto;">
                        <el-input v-model="filterText"></el-input>
                        <el-tree ref="tree" :default-expand-all="true" :data="treeData" node-key="id" :props="defaultProps" @node-click="handleNodeClick">
                            <div class="custom-tree-node" slot-scope="{ node, data }">
                                <p class="ellipsis">{{ node.label }}</p>
                            </div>    
                        </el-tree>
                    </div>
                </el-col>
                <el-col :span="20">
                    <pro-table :columns="tableList" :tableData="tableData" @selection-change="selectionChange" :onlySelect="false" ref="table" :ischeck="false" :isindex="false" :height="mainHeight - 100" :ispagination="false" :cellMouseEnter="cellMouseEnter" :cellMouseLeave="cellMouseLeave">
                        <template #xh="val">
                            <span v-if="activeMouseId!=val.data.row.id">{{ val.data.$index+1 }}</span>
                            <p v-else class="tableIcon">
                                <span class="el-icon-circle-plus addIcons" @click="addTableData"></span>
                                <span class="el-icon-remove removeIcons" @click="removeTableData(val.data.$index)"></span>
                            </p>
                        </template>
                        <template #jsfs="val">
                            <el-select v-model="tableData[val.data.$index].jsfs" placeholder="" class="select-custom">
                                <el-option disabled class="select-th select-one-th" value="" lable="">
                                    <p>结算方式名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td select-one-td">
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p @click="commonAdd('结算方式')">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                        <template #zh="val">
                            <el-select v-model="tableData[val.data.$index].jsfs" placeholder="" class="select-custom">
                                <el-option disabled class="select-th select-one-th" value="" lable="">
                                    <p>账户编码</p>
                                    <p>账户名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td select-one-td">
                                        <p>{{item.value}}</p>
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p @click="commonAdd('账户')">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                        <template #bb="val">
                            <el-select v-model="tableData[val.data.$index].bb" placeholder="" class="select-custom">
                                <el-option disabled class="select-th" value="" lable="">
                                    <p>币别编码</p>
                                    <p>币别名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td">
                                        <p>{{item.value}}</p>
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p @click="commonAdd('币别')">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                        <template #zflx="val">
                            <el-select v-model="tableData[val.data.$index].jsfs" filter placeholder="" class="select-custom">
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td select-one-td">
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                            </el-select>
                        </template>
                        <template #zxzffs="val">
                            <el-select v-model="tableData[val.data.$index].zxzffs" placeholder="" class="select-custom">
                                <el-option disabled class="select-th select-one-th" value="" lable="">
                                    <p>编码</p>
                                    <p>名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td select-one-td">
                                        <p>{{item.value}}</p>
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                            </el-select>
                        </template>
                        
                        <template #hkzf="val">
                            <el-switch v-model="tableData[val.data.$index].hkzf" active-color="#434cd1" inactive-color="#cccccc"></el-switch>
                        </template>
                        <template #sxh="val">
                            <el-input v-model="tableData[val.data.$index].sxh"></el-input>
                        </template>
                        <template #sfzz="val">
                            <el-input v-model="tableData[val.data.$index].sfzz"></el-input>
                        </template>
                        <template #qyzt="val">
                            <el-switch v-model="tableData[val.data.$index].qyzt" active-color="#434cd1" inactive-color="#cccccc"></el-switch>
                        </template>
                    </pro-table>
                </el-col>
            </el-row>
        </div>
        <department ref="department" :isAddBtn="false" @selectFn="selectFn"></department>
         <!-- 公共弹窗 -->
        <bw-popup :show.sync="commonShow" :width="50" :title="commonTitle" :showFooter="true">
            <template #customize>
                <bw-form ref="commonForm" :cols="commonCols" :labelWidth="120" :model="commonModel">
                    <template #xshbxh>
                        <el-switch v-model="commonModel.xshbxh" active-color="#434cd1" inactive-color="#cccccc"></el-switch>
                    </template>
                    <template #hbfh>
                        <el-input v-model="commonModel.hbfh" :disabled="!commonModel.xshbxh"></el-input>
                    </template>
                    <template #zsfs>
                        <el-radio-group v-model="commonModel.zsfs">
                            <el-radio :label="0">原币 * 汇率 = 本位币</el-radio>
                            <el-radio :label="1">原币 / 汇率 = 本位币</el-radio>
                        </el-radio-group>
                    </template>
                </bw-form>
                <span v-if="commonTitle=='币别'" style="color: red;padding-left: 30px;">温馨提示：单价小数位一经改大无法改小，请一定谨慎修改。</span>
            </template>
            <template #popupFooter>
                <div></div>
                <div>
                    <el-button type="primary" size="mini" @click="commonSave">保存</el-button>
                    <el-button type="primary" size="mini" @click="commonSave">保存并新增</el-button>
                    <el-button size="mini" @click="commonShow = false">取消</el-button>
                </div>
            </template>
        </bw-popup>
    </div>
</template>

<script>
import {  tableList, templateTableList, jbxxCol, passScaleTableList,jsfsCols,zhCols,bbCols } from './config.js'
import {  } from "@/api/financial/retailData.js"
import { guid } from '@/utils/auth';
import department from "@/views/commonComponent/department/index"
export default {
    components:{
        department,
    },
    data() {
        return {
            activeName: "1",
            filterText: "",
            // 查询条件
            searchModel: {
                keyWords: "",
                status: "",
            },
            options:[
                {text:"全部",value:"全部"},
                {text:"启用",value:"启用"},
                {text:"停用",value:"停用"},
            ],
            // 树型结构
            treeData: [],
            defaultProps:{
                children: 'children',
                label: 'label'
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
            // 公共弹窗
            commonShow: false,
            commonTitle: "",
            jsfsCols,
            zhCols,
            bbCols,
            commonCols: [],
            commonModel:{},
        }
    },
    created(){
    },
    methods:{
        // 顶部页签
        handleClick(){

        },
        search(){

        },
        // 树点击事件
        handleNodeClick(data){

        },
        addTableData(){
            const obj = {
                id: guid(),
            }
            this.tableData.push({...obj})
        },
        removeTableData(index){
            this.tableData.splice(index,1);
        },
        selectionChange(data){
            this.selection = data;
        },
  
        // 单元格移入移除
        cellMouseEnter(row,col){
            this.activeMouseId= row.id
        },
        cellMouseLeave(row,col){
            this.activeMouseId= "";
        },
        sjlbMore(){
            this.$refs.department.showMoreBm();
        },
        selectFn(){

        },
        // 公共弹窗
        commonAdd(type){
            switch (type) {
                case "结算方式":
                    this.commonCols = this.jsfsCols;
                    break;
                case "账户":
                    this.commonCols = this.zhCols;
                    break;
                default:
                    this.commonCols = this.bbCols;
                    break;
            }
            this.commonTitle = type
            this.commonModel = {}
            this.commonShow = true;
        },
        async commonSave(){
            await this.$refs.commonForm.verify()
        },
    }
}
</script>
<style lang="scss" scoped>
::v-deep{
    .el-tabs {
        height: 40px!important;
    }
}

</style>