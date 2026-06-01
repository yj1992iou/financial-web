<template>
    <div>
        <!-- 新增部门 -->
        <bw-popup :show.sync="bmShow" title="部门" :width="30" :showBtn="false">
            <bw-form ref="bmFormList" :cols="bmCols" :labelWidth="100" :model="bmModel">
                 <template #bmSjbm>
                    <el-select v-model="bmModel.bmSjbm" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th">
                            <p>部门编码</p>
                            <p>部门名称</p>
                        </el-option>
                        <div style="max-height: 180px;overflow-y: auto;">
                            <el-option v-for="item in filterList.departments" :label="item.text"
                            :value="item.value" class="select-td">
                                <p>{{item.text}}</p>
                                <p>{{item.value}}</p>
                            </el-option>
                        </div>
                        <el-option disabled class="select-btn">
                            <p>更多</p>
                        </el-option>
                    </el-select>
                    <span class="moreIcon">...</span>
                </template>
            </bw-form>
            <div class="d-flex jc-end mt-10">
                <div>
                    <el-button type="primary" size="mini" @click="bmSave">确定</el-button>
                    <el-button type="default" size="mini" @click="bmShow=false;">取消</el-button>
                </div>
            </div>
        </bw-popup>
        <!-- 结算客户部门更多 -->
        <bw-popup :show.sync="bmMoreShow" title="部门" :width="80" :showBtn="false">
            <el-row>
                <el-col :span="4" style="padding-right: 10px;">
                    <el-input v-model="filterText"></el-input>
                    <el-tree class="customer-tree" :node-key="'departmentCode'" ref="bmTree" :default-expand-all="true" :expand-on-click-node="false" :data="customerList" :highlight-current="true" :props="defaultProps" @node-click="handleNodeClick" :filter-node-method="filterNode"></el-tree>
                </el-col>
                <el-col :span="20">
                    <pro-table :columns="tableListBm" id="departmentCode" @selectedRow="selectedRow" :onlySelect="true" ref="bmTable" :ischeck="false" :isindex="false" :height="360" :ispagination="false">
                        <template #departmentCode="val">
                            <span class="cursor-span" @click="addBm(val.data.row)">{{val.data.row.departmentCode}}</span>
                        </template>
                    </pro-table>
                </el-col>
            </el-row>
            <div class="d-flex jc-between mt-10">
                <el-button type="default" size="mini" style="width: 100px;" v-show="isAddBtn" @click="addBm">新增</el-button>
                <div></div>
                <div>
                    <el-button type="primary" size="mini" @click="bmSelectSave">确定</el-button>
                    <el-button type="default" size="mini" @click="bmMoreShow=false">取消</el-button>
                </div>
            </div>
        </bw-popup>
    </div>
</template>

<script>
import { tableListJskh, bmCols,tableListBm } from './config.js'
import { setData } from "@/utils/storage";
import { guid } from "@/utils/auth.js"
import {  searchCustomer, insertDepartment, queryDepartmentTree, queryDepartmentByCode } from "@/api/financial/gathering.js"
export default {
    props:{
        isAddBtn:{
            type: Boolean,
            default: true
        }
    },
    watch: {
        filterText(val) {
            this.$refs.bmTree.filter(val);
        },
    },
    data() {
        return {
            filterText: "",
            filterList: {},
            customerList: [],
            // 部门
            bmShow: false,
            bmModel: {},
            bmCols,
            // 更多弹窗
            bmMoreShow: false,
            selectionRow: {},
            tableListJskh,
            defaultProps: {
                children: 'childList',
                label: 'departmentName'
            },
            tableListBm,
            keyWord: "",
        }
    },
    mounted(){
    },
    methods:{
        // 部门新增
        addBm(row){
            this.bmModel = {}
            this.bmShow = true;
            this.$set(this.bmCols[0],"disabled",false)
            if(row.departmentCode){
                this.bmModel = {...row}
                this.$set(this.bmCols[0],"disabled",true)
            }
        },
        // 部门新增保存
        async bmSave(){
            await this.$refs.bmFormList.verify()
            insertDepartment(this.bmModel).then((res)=>{
                this.bwMsg(res)
                this.bmShow = false;
            })
        },
        closeMorePopup(){
            this.bmShow = false;
        },
        // 部门更多
        showMoreBm(type){
            this.bmMoreShow = true;
            this.selectionRow = {};
            this.$nextTick(()=>{
                this.getCustomerClassification();
            })
        },
        selectedRow(row){
            this.selectionRow = row
        },
        // 结算客户左侧树结构
        getCustomerClassification(){
            queryDepartmentTree().then((res)=>{
                this.customerList = res.data;
                if(res.data.length){
                    this.$nextTick(()=>{
                        this.keyWord = res.data[0].departmentCode
                        this.$refs.bmTree.setCurrentKey(res.data[0].departmentCode)
                        this.searchCustomer()
                    })
                }
            })
        },
        filterNode(value, data) {
            if (!value) return true;
            return data.departmentName.indexOf(value) !== -1;
        },
        // 结算客户树结构点击事件
        handleNodeClick(node){
            this.keyWord = node.departmentCode;
            this.searchCustomer()
        },
        // 结算客户右侧列表
        searchCustomer(){
            queryDepartmentByCode({keyWord: this.keyWord}).then((res)=>{
                this.$nextTick(()=>{
                    this.$refs.bmTable.tabledata = res.data;
                })
            })
        },
        bmSelectSave(){
            if(!this.selectionRow.departmentCode){
                return this.bwWarnMsg("请选择部门")
            }
            this.bmMoreShow = false;
            this.$emit("selectFn",this.selectionRow)
        },
    }
}
</script>
<style lang="scss" scoped>
::v-deep{
    .el-upload-dragger,.el-upload{
        width: 100%;
    }
    .customer-tree{
        max-height: 300px;
        margin-top: 16px;
        overflow: auto;
    }
}
</style>