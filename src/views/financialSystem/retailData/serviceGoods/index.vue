<template>
    <div>
        <div class="white-box pr-0" :class="expandFilter?'pb-0':''">
            <div class="d-flex jc-between">
                <div>
                    <el-input placeholder="搜索商品/商品编码/商品编码名称" suffix-icon="el-icon-search" v-model="searchModel.keyWords" style="width: 240px;" class="mr-10"></el-input>
                    <!-- <el-select v-model="searchModel.schemes" class="mr-10" @change="changeSchemes">
                        <el-option v-for="item in filterList" :key="item.value" :label="item.text" :value="item.value">
                            <el-button style="width: 100%;" v-if="!item.text && !item.value" @click="alert(11)">添加方案</el-button>
                        </el-option>
                    </el-select> -->
                    <!-- <el-button :type="expandFilter?'primary':'default'" size="small" @click="expandFilter=!expandFilter">{{expandFilter?'收起过滤':'展开过滤'}}</el-button> -->
                </div>
                <div class="mr-10">
                    <el-button type="primary" size="small" @click="$router.push({path:'/serviceGoodsAdd'})">新增商品</el-button>
                    <el-button type="primary" size="small" @click="$router.push({path:'/storeInformationAdd'})">配置服务商品</el-button>
                    <el-button type="default" size="small">刷新</el-button>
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
                                    <!-- <el-button type="default" style="margin-top: -4px;">设为默认</el-button> -->
                                    <!-- <el-button type="default" style="margin-top: -4px;">分享</el-button> -->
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
            <div style="margin-bottom: 12px;">
                <span class="border-right">已选中{{selectNum}}条</span>
                <span class="table-top-btn ml-10">启用</span>
                <span class="table-top-btn">禁用</span>
                <span class="table-top-btn">删除</span>
            </div>
            <bw-table :cols="tableList" ref="table" :pageSize="15" url="" :where="where" :selectEcho="true" :height="expandFilter?mainHeight - 290:mainHeight - 130">
            </bw-table>
        </div>
    </div>
</template>

<script>
import { searchList, tableList, filterList } from './config.js'
import { saveSolutionInquiry, getScheme, deleteSolutionInquiry, storeSelectAll } from "@/api/financial/retailData.js"
import { guid } from '@/utils/auth.js'

export default {
    
    data() {
        return {
            // 查询条件
            searchModel: {
                keyWords: "",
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
            // 表格配置
            tableList,
            data: [],
        }
    },
    created(){
        this.getScheme();
    },
    methods:{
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
        treeEdit(){
            this.istTreeEdit = !this.istTreeEdit;
        },
        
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