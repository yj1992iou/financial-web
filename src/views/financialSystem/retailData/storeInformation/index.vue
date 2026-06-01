<template>
    <div>
        <div class="white-box pr-0" :class="expandFilter?'pb-0':''">
            <div class="d-flex jc-between">
                <div>
                    <el-input placeholder="搜索编码/名称" suffix-icon="el-icon-search" v-model="searchModel.keyWord" style="width: 240px;" class="mr-10" @blur="search"></el-input>
                    <!-- <el-select v-model="searchModel.schemes" class="mr-10" @change="changeSchemes">
                        <el-option v-for="item in filterList" :key="item.value" :label="item.text" :value="item.value">
                            <el-button style="width: 100%;" v-if="!item.text && !item.value" @click="alert(11)">添加方案</el-button>
                        </el-option>
                    </el-select> -->
                    <!-- <el-button :type="expandFilter?'primary':'default'" size="small" @click="expandFilter=!expandFilter">{{expandFilter?'收起过滤':'展开过滤'}}</el-button> -->
                </div>
                <div class="mr-10">
                    <el-button type="primary" size="small" @click="$router.push({path:'/storeInformationAdd'})">新增</el-button>
                    <!-- <el-button type="default" size="small" >引出</el-button> -->
                </div>
            </div>
            <div v-if="expandFilter" class="more-filter">
                <div v-if="schemes=='常用条件过滤'">
                    <bw-form ref="searchlist" class="bwsearchForm" :cols="searchList" :labelWidth="100" :model="searchFilterModel">
                        <template #jskh>
                            <el-select v-model="searchFilterModel.jskh" placeholder="" style="width: calc(100% - 24px);">
                                <el-option v-for="item in filterList" :key="item.value" :label="item.label"
                                :value="item.value" :disabled="item.disabled">
                                    <p class="d-flex jc-bewteen">
                                        <span>{{item.text}}</span>
                                        <span>{{item.value}}</span>
                                    </p>
                                </el-option>
                            </el-select>
                            <span class="moreIcon">...</span>
                        </template>
                    </bw-form>
                </div>
                <div v-else class="d-flex jc-bewteen">
                    <div class="more-scheme-left">
                        <el-button type="default" size="small" style="width: calc(100% - 20px);margin: 10px 10px 10px 0px;" @click="addScheme">新增方案</el-button>
                        <ul class="scheme-list">
                            <li v-for="(list,index) in schemeList" :class="searchModel.schemes==list.text?'active':''" :key="index" @click="schemeChange(list)">{{ list.text }}</li>
                        </ul>
                    </div>
                    <div class="more-scheme-right">
                        <div style="height: 186px;overflow-y: auto;">
                            <div class="d-flex jc-start mt-10" v-for="(list,index) in conditionList" :key="index">
                                <el-select v-model="list.searchFirst" class="mr-10">
                                    <el-option label="状态" value="状态"></el-option>
                                    <el-option label="关联客户" value="关联客户"></el-option>
                                    <el-option label="门店类型" value="门店类型"></el-option>
                                </el-select>
                                <el-select v-model="list.searchSecond" class="mr-10">
                                    <el-option label="等于" value="等于"></el-option>
                                    <el-option label="不等于" value="不等于"></el-option>
                                    <el-option label="包括" value="包括"></el-option>
                                    <el-option label="不包括" value="不包括"></el-option>
                                    <el-option label="为空" value="为空"></el-option>
                                    <el-option label="不为空" value="不为空"></el-option>
                                </el-select>
                                <el-select v-model="list.searchThird" class="mr-10">
                                    <el-option label="禁用" value="禁用"></el-option>
                                    <el-option label="可用" value="可用"></el-option>
                                </el-select>
                                <p class="mr-10" style="margin-top: 4px;">并且</p>
                                <p class="el-icon-close" style="margin-top: 8px;cursor: pointer;" @click="removeCondition(list.id)"></p>
                            </div>
                            <el-button type="text" @click="addCondition">添加条件</el-button>
                        </div>
                        <div class="d-flex jc-between" style="border-top: #e9e9e9 1px solid;padding-top: 10px;width: 100%;">
                            <div class="d-flex jc-start">
                                <label>方案名称<span style="color: red;">*</span>：</label>
                                <el-input v-model="schemes" style="width: 240px;margin-top: -4px;"></el-input>
                                <div>
                                    <el-button type="default" style="margin-top: -4px;margin-left: 10px;" @click="saveSolutionInquiry" :disabled="!conditionList.length">保存</el-button>
                                    <el-button type="default" style="margin-top: -4px;" @click="cancelSave">取消</el-button>
                                    <el-button type="default" style="margin-top: -4px;" @click="deleteScheme">删除</el-button>
                                </div>
                            </div>
                            <div>
                                <el-button type="primary" size="small" style="margin-top: -4px;">查询</el-button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="white-box mt-10">
            <el-row>
                <el-col :span="istTreeEdit?6:4" style="padding-right: 10px;height: 100%;">
                    <p class="d-flex jc-between" style="height: 30px;margin-bottom: 10px;">
                        <span>门店组别</span>
                        <span class="edit-btn" @click="treeEdit" v-if="!istTreeEdit">编辑</span>
                        <span class="edit-btns" @click="treeEdit" v-else>完成编辑</span>
                    </p>
                    <div style="width:calc(100%);overflow: auto;" :style='{height: expandFilter?`${mainHeight-270}px`:`${mainHeight-124}px`}'>
                        <el-tree ref="tree" :default-expand-all="true" :data="treeData" node-key="mdbm" :props="defaultProps" @node-click="handleNodeClick">
                            <div class="custom-tree-node" slot-scope="{ node, data }">
                                <p class="ellipsis" :style="{'width': activeTreeId == data.mdbm && istTreeEdit?'calc(100% - 60px)':'calc(100%-10px)'}">{{ node.label }}</p>
                                <p class="tree-btns" v-if="activeTreeId == data.mdbm && istTreeEdit">
                                    <span class="el-icon-circle-plus-outline" @click.stop="addStoreGroup(data)"></span>
                                    <span class="el-icon-edit" @click.stop="updateStoreGroup(data)"></span>
                                    <span class="el-icon-delete" @click.stop="deleteStoreGroup(data)"></span>
                                </p>
                            </div>    
                        </el-tree>
                    </div>
                </el-col>
                <el-col :span="istTreeEdit?18:20" style="padding-left: 10px;border-left: 1px solid #e9e9e9;">
                    <div style="margin-bottom: 12px;">
                        <span class="border-right">已选中{{selectNum}}条</span>
                        <span class="table-top-btn" @click="updateStoreStatus('可用')">启用</span>
                        <span class="table-top-btn" @click="updateStoreStatus('禁用')">禁用</span>
                        <span class="table-top-btn" @click="deleteStore">删除</span>
                    </div>
                    <bw-table :cols="tableList" ref="table" :serial="false" :pageSize="15" url="/financial/getQueryStoreInformations" :where="searchModel" @select="selectRow" :selectEcho="true" :height="expandFilter?mainHeight - 320:mainHeight - 160">
                        <template #storeCode="val">
                            <span class="cursor-span" @click="storeCodeFn(val.data)">{{ val.data.storeCode }}</span>
                        </template>
                    </bw-table>
                </el-col>
            </el-row>
        </div>
        <!-- 门店组别新增 -->
        <bw-popup :show.sync="storeGroupShow" title="门店组别" :width="30" :showBtn="false">
            <bw-form ref="mdzbFormlist" :cols="colsMd" :labelWidth="100" :model="storeGroupModel">
                <template #sjzb>
                    <el-select v-model="storeGroupModel.sjzb" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th" value="" lable="">
                            <p>编码</p>
                            <p>名称</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.storeGroup" :label="item.text" :value="item.value"  class="select-td">
                                <p>{{item.value}}</p>
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                    </el-select>
                    <span class="moreIcon" @click="showStoreGroup()">...</span>
                </template>
            </bw-form>
            <div class="d-flex jc-end mt-16">
                <el-button type="primary" size="mini" @click="saveStoreGroup">保存</el-button>
                <!-- <el-button type="default" size="mini">保存并新增</el-button> -->
                <el-button type="default" size="mini" @click="storeGroupShow=false">取消</el-button>
            </div>
        </bw-popup>
        <!-- 门店组别更多 -->
        <bw-popup :show.sync="storeGroupMoreShow" title="门店组别" :width="60" :showBtn="false">
            <pro-table :columns="tableListMd" id="mdbm" @selectedRow="selectedRow" :onlySelect="true" ref="mdTable" :ischeck="false" :isindex="false" :height="360" :ispagination="false">
                <template #sfyz>
                    <span class="el-icon-check" style="color: aquamarine;font-weight: bold;"></span>
                </template>
            </pro-table>
            <div class="d-flex jc-end mt-16">
                <el-button type="primary" size="mini" @click="saveStoreGroupMore">保存</el-button>
                <el-button type="default" size="mini" @click="storeGroupMoreShow=false">取消</el-button>
            </div>
        </bw-popup>
    </div>
</template>

<script>
import { searchList, tableList, filterList } from './config.js'
import { colsMd, tableListMd } from './detail/config.js'
import { saveSolutionInquiry, getScheme, deleteSolutionInquiry, storeSelectAll, getStoreGroup, addStoreGroup, saveStoreGroup, queryStoreGroupTree, updateStoreGroup, deleteStoreGroup, updateStoreStatus, deleteStoreInformation } from "@/api/financial/retailData.js"
import { guid } from '@/utils/auth.js'
export default {
    data() {
        return {
            // 查询条件
            searchModel: {
                keyWord: "",
                schemes: "常用条件过滤",
            },
            schemes: "常用条件过滤",
            searchFilterModel: {},
            filterList,
            searchList,
            expandFilter: false,
            schemeList: [],
            conditionList:[],
            selectNum: 0,
            // 左侧树配置
            activeTreeId: "",
            treeData: [],
            colsMd,
            tableListMd,
            storeGroupShow: false,
            storeGroupModel: {},
            storeGroupMoreShow: false,
            istTreeEdit: false,
            defaultProps:{
                children: 'childList',
                label: 'mdmc'
            },
            // 表格配置
            tableList,
            data: [],
            selection: [],
            count: 0,
        }
    },
    created(){
        this.getScheme();
        this.$nextTick(()=>{
            this.queryStoreGroupTree()
        })
    },
    methods:{
        search(){
            this.$refs.table.init({keyWord: this.searchModel.keyWords});
        },
        // 查询条件修改
        changeSchemes(){
            if(this.searchModel.schemes){
                // this.schemes = this.searchModel.schemes
            }
        },
        // 新增方案
        addScheme(){
            // this.schemes = '';
            this.$set(this.searchModel, "schemes", "");
            this.conditionList = [];
        },
        // 取消保存
        cancelSave(){
            this.initSchemes()
        },
        // 方案点击事件
        schemeChange(item){
            this.searchModel.schemes = item.value;
        },
        // 添加条件
        addCondition(){
            this.conditionList.push({id: guid(),searchFirst:"状态",searchSecond:"等于",searchThird:""});
        },
        // 删除条件
        removeCondition(id){
            const removeIndex = this.conditionList.map(((item)=>{return item.id})).indexOf(id);
            this.conditionList.splice(removeIndex,1);
        },
        // 方案保存
        async saveSolutionInquiry(){
            if(!this.schemes){
                return this.bwWarnMsg('"方案名称"不能为空，请检查');
            }
            const faNameList = this.schemeList.map((item)=>{return item.text})
            if(!this.searchModel.schemes && this.schemes && faNameList.includes(this.schemes)){
                return this.bwWarnMsg('"方案名称"重复，请检查');
            }
            this.conditionList.forEach((item)=>{
                item.faMc = this.searchModel.schemes;
                item.pageCode = "storeInformation"
            })
            const res = await saveSolutionInquiry(this.conditionList)
            this.getScheme()
            this.bwMsg(res.msg)
        },
        // 获取左侧方案list
        async getScheme(){
            const res = await getScheme({pageCode: "storeInformation"})
            this.schemeList = res.data;
            this.initSchemes()
        },
        initSchemes(){
            if(this.schemeList.length){
                this.searchModel.schemes = this.schemeList[0].text;
                this.conditionList = this.schemeList[0].list;
            }
        },
        // 获取方案的查询条件
        async deleteScheme(){
            const res = await deleteSolutionInquiry({pageCode: "storeInformation",faMc: this.searchModel.schemes})
            this.bwMsg(res.msg)
        },

        // 主体内容-左侧树
        handleNodeClick(data){
            this.$set(this.searchModel,'storeGroup',data.mdbm)
            this.activeTreeId = data.mdbm;
            this.$refs.table.init();
        },
        queryStoreGroupTree(){
            queryStoreGroupTree().then((res)=>{
                this.treeData = res.data;
                this.$nextTick(()=>{
                    this.$refs.tree.setCurrentKey("");
                    if(this.activeTreeId){
                        this.$refs.tree.setCurrentKey(this.activeTreeId);
                    }
                    this.$set(this.searchModel,'storeGroup', this.activeTreeId);
                    this.$refs.table.init();
                })
            })
        },
        treeEdit(){
            this.istTreeEdit = !this.istTreeEdit;
        },
        // 下拉查询
        getStoreSelectAll(){
            storeSelectAll().then((res)=>{
                this.$nextTick(()=>{
                    this.$set(this.filterList, "storeGroup", res.data.storeGroup);
                })
            })
        },
        // 新增门店组别
        addStoreGroup(data){
            this.storeGroupModel = {};
            this.getStoreSelectAll();
            this.colsMd.forEach((item)=>{
                if(item.prop=='mdbm'){
                    item.disabled = false
                }
            })
            if(data.mdbm){
                this.$set(this.storeGroupModel,'sjzb',data.mdbm)
            }
            this.storeGroupShow = true;
        },
        updateStoreGroup(data){
            if(!data.mdbm){
                return this.bwWarnMsg("不允许编辑根节点")
            }
            this.getStoreSelectAll();
            this.colsMd.forEach((item)=>{
                if(item.prop=='mdbm'){
                    item.disabled = true
                }
            })
            this.storeGroupModel = {...data};
            this.storeGroupShow = true;
        },
        async deleteStoreGroup(data){
            if(!data.mdbm){
                return this.bwWarnMsg("不允许删除根节点")
            }
            const res = await deleteStoreGroup({"mdbm": data.mdbm});
            if(this.activeTreeId==data.mdbm){
                this.activeTreeId = ''
            }
            this.bwMsg(res.msg);
            this.queryStoreGroupTree()
        
        },
        // 门店组别更多
        showStoreGroup(){
            this.keyWord = ""
            this.selectionRow = {}
            this.storeGroupMoreShow = true;
            this.getStoreGroup();
        },
        getStoreGroup(){
            getStoreGroup({keyWord: this.keyWord}).then((res)=>{
                this.$nextTick(()=>{
                    this.$refs.mdTable.tabledata = res.data;
                })
            })
            
        },
        selectedRow(row){
            this.selectionRow = row;
        },
        saveStoreGroupMore(){
            if(!this.selectionRow.mdbm){
                return this.bwWarnMsg("请选择门店")
            }
            this.$set(this.storeGroupModel,"sjzb",this.selectionRow.mdbm)
            this.storeGroupMoreShow = false;
        },
        async saveStoreGroup(){
            await this.$refs.mdzbFormlist.verify();
            let res;
            if(this.storeGroupModel.id){
                res = await updateStoreGroup(this.storeGroupModel);

            }else{
                res = await saveStoreGroup(this.storeGroupModel);
            }
            this.bwMsg(res.msg);
            this.storeGroupShow = false;
            this.queryStoreGroupTree();
        },
        // 右侧主体内容
        storeCodeFn(val){
            this.$router.push({
                path: "/storeInformationAdd",
                query:{
                    storeCode : val.storeCode
                }
            })
        },
        selectRow(arr, row){
            this.selection = row
        },
        async updateStoreStatus(status){
            if(!this.selection.length){
                return this.bwWarnMsg('请选择要执行的数据.')
            }
            const res = await updateStoreStatus({ids: this.selection.map((item)=> item.storeCode),status: status})
            this.bwMsg(res.msg)
            this.$refs.table.init();
        },
        async deleteStore(){
            if(!this.selection.length){
                return this.bwWarnMsg('请选择要执行的数据.')
            }
            const res = await deleteStoreInformation({ids: this.selection.map((item)=> item.storeCode)})
            this.bwMsg(res.msg)
            this.$refs.table.init();
        }
    }
}
</script>
<style lang="scss" scoped>
.el-icon-delete{
    color: red;
    margin-right: 4px;
    font-weight: bold;
}
.scheme-list{
    li{
        width: calc(100% - 30px);
        padding: 4px 0px 4px 10px;
        overflow: hidden;
        font-size: 14px;
        &:hover{
            background-color: #e9e9e9;
        }
        &.active{
            color: #434cd1;
            background-color: #e8effd;
        }
    }
}
::v-deep{
    .el-dropdown{
        margin-left: 10px;
    }
    .bwsearchForm .formLine{
        width: 22%;
        justify-content: start;
    }
}
</style>