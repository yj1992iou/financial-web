<template>
    <div>
        <div class="white-box pr-0" :class="expandFilter?'pb-0':''">
            <div class="d-flex jc-between">
                <div>
                    <el-input placeholder="搜索单据编号/单据备注/结算客户名称" suffix-icon="el-icon-search" v-model="searchModel.keyWords" style="width: 240px;" class="mr-10"></el-input>
                    <!-- <el-select v-model="searchModel.schemes" class="mr-10" @change="changeSchemes">
                        <el-option v-for="item in filterList" :key="item.value" :label="item.text" :value="item.value">
                            <el-button style="width: 100%;" v-if="!item.text && !item.value" @click="alert(11)">添加方案</el-button>
                        </el-option>
                    </el-select> -->
                    <!-- <el-button :type="expandFilter?'primary':'default'" size="small" @click="expandFilter=!expandFilter">{{expandFilter?'收起过滤':'展开过滤'}}</el-button> -->
                </div>
                <div class="mr-10">
                    
                    <el-dropdown split-button trigger="click" @command="introductionConclusion">
                        <span @click.stop="introduce">引入</span>
                        <el-dropdown-menu slot="dropdown">
                            <el-dropdown-item command="2">引入查询结果</el-dropdown-item>
                        </el-dropdown-menu>
                    </el-dropdown>
                    <el-dropdown split-button trigger="click" @command="introductionConclusion">
                        <span @click.stop="templateManagement">引出</span>
                        <el-dropdown-menu slot="dropdown">
                            <el-dropdown-item command="1">按结果引出</el-dropdown-item>
                        </el-dropdown-menu>
                    </el-dropdown>
                    <el-button class="ml-10" type="default" size="small">同步</el-button>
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
            <el-row>
                <el-col :span="istTreeEdit?6:4" style="padding-right: 10px;height: 100%;">
                    <p class="d-flex jc-between" style="height: 30px;margin-bottom: 10px;">
                        <span>分类树</span>
                        <span class="edit-btn" @click="treeEdit" v-if="!istTreeEdit">编辑</span>
                        <span class="edit-btns" @click="treeEdit" v-else>完成编辑</span>
                    </p>
                    <div style="width:calc(100%);overflow: auto;" :style='{height: expandFilter?`${mainHeight-270}px`:`${mainHeight-124}px`}'>
                        <el-tree ref="tree" :default-expand-all="true" :data="treeData" node-key="id" :props="defaultProps" @node-click="handleNodeClick">
                            <div class="custom-tree-node" slot-scope="{ node, data }">
                                <p class="ellipsis" :style="{'width': activeTreeId == data.id && istTreeEdit?'calc(100% - 60px)':'calc(100%-10px)'}">{{ node.label }}</p>
                                <p class="tree-btns" v-if="activeTreeId == data.id && istTreeEdit">
                                    <span class="el-icon-circle-plus-outline" @click.stop="addTreeData(data)"></span>
                                    <span class="el-icon-edit" @click.stop="updateTreeData(data)"></span>
                                    <span class="el-icon-delete" @click.stop="deleteTreeData(data)"></span>
                                </p>
                            </div>    
                        </el-tree>
                    </div>
                </el-col>
                <el-col :span="!istTreeEdit?20:18" style="padding-left: 10px;border-left: 1px solid #e9e9e9;">
                    <div style="margin-bottom: 12px;">
                        <span class="table-top-btn table-top-btn-noborder">已选中{{selectNum}}条</span>
                        <span class="table-top-btn">上架</span>
                        <span class="table-top-btn">下架</span>
                        <span class="table-top-btn">关联门店上架</span>
                        <span class="table-top-btn">关联门店下架</span>
                    </div>
                    <bw-table :cols="tableList" ref="table" :pageSize="15" url="" :selectEcho="true" :height="expandFilter?mainHeight - 290:mainHeight - 130">
                    </bw-table>
                </el-col>
            </el-row>
        </div>
         <bw-popup :show.sync="fileShow" :width="60" title="引入数据" :showFooter="true">
            <template #customize>
                <div class="d-flex jc-between">
                    <el-radio-group v-model="fileType">
                        <el-radio :label="0">新增</el-radio>
                        <el-radio :label="1">覆盖新增</el-radio>
                    </el-radio-group>
                    <p>
                        引入文件必须符合模板格式，请下载
                        <span class="cursor-span">默认模板</span>
                    </p>
                </div>
                <bw-upload class="mt-10" v-model="files" allowFileType="xls,xlsx"></bw-upload>
            </template>
            <template #popupFooter>
                <div></div>
                <div>
                    <el-button type="primary" size="mini" @click="fileSave">开始引入</el-button>
                    <el-button type="primary" size="mini" @click="templateManagement">模板管理</el-button>
                    <el-button size="mini" @click="fileShow = false">取消</el-button>
                </div>
            </template>
        </bw-popup>
        <bw-popup :show.sync="templateShow" :width="50" title="模板下载管理" :showFooter="true">
            <template #customize>
                <pro-table :columns="templateTableList" :tableData="templatetableData" @selectedRow="selectedRow" :onlySelect="true" ref="bmTable" :ischeck="false" :isindex="false" :height="200" :ispagination="false">
                    <template #cz="val">
                        <span class="el-icon-download cursor-span"></span>
                        <span class="el-icon-delete cursor-span ml-10"></span>
                    </template>
                </pro-table>
            </template>
            <template #popupFooter>
                <el-button type="default" size="mini" @click="addTemplate">新增模板</el-button>
                <div>
                    <el-button type="primary" size="mini" @click="fileSave">下载</el-button>
                    <el-button size="mini" @click="templateShow = false">取消</el-button>
                </div>
            </template>
        </bw-popup>
        <bw-popup :show.sync="templateAddShow" :width="80" title="引入引出模板">
            <template #customize>
                <div class="d-flex jc-end">
                    <el-button type="primary" size="mini" @click="addTemplateSave">保存</el-button>
                    <el-button size="mini" @click="templateAddShow = false">退出</el-button>
                </div>
                <!-- 基本信息收缩栏 -->
                <div class="collapse white-box mt-10">
                    <p class="collapse-title">
                        <span :class="collapseActiveJbxx?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActiveJbxx=!collapseActiveJbxx"></span>
                        <span @click="collapseActiveJbxx=!collapseActiveJbxx">基本信息</span>
                    </p>
                    <div v-show="collapseActiveJbxx">
                        <bw-form ref="formlist" :cols="jbxxCol" :labelWidth="100" :model="baseInfo">
                            <template #sfmrmb>
                                <el-switch v-model="baseInfo.sfmrmb" active-color="#434cd1" inactive-color="#ccccccc">
                                </el-switch>
                            </template>
                        </bw-form>
                    </div>
                </div>
                <!-- 字段选择收缩栏 -->
                <div class="collapse white-box mt-10">
                    <p class="collapse-title">
                        <span :class="collapseActiveZdxz?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActiveZdxz=!collapseActiveZdxz"></span>
                        <span @click="collapseActiveZdxz=!collapseActiveZdxz">字段选择</span>
                    </p>
                    <div v-show="collapseActiveZdxz">
                        <pro-table :columns="zdxzCols" :tableData="zdxzTableData" :onlySelect="false" ref="bmTable" :ischeck="false" :isindex="false" :height="300" :ispagination="false">
                            <template #sfbl="val">
                                <el-switch v-model="val.data.row.sfbl" active-color="#434cd1" inactive-color="#ccccccc" active-value="0" inactive-value="1">
                                </el-switch>
                            </template>
                            <template #sfxyyryc="val">
                                <el-switch v-model="val.data.row.sfxyyryc" active-color="#434cd1" inactive-color="#ccccccc" active-value="0" inactive-value="1">
                                </el-switch>
                            </template>
                            <template #sfzd="val">
                                <el-switch v-model="val.data.row.sfzd" active-color="#434cd1" inactive-color="#ccccccc" active-value="0" inactive-value="1">
                                </el-switch>
                            </template>
                            <template #sfjczl="val">
                                <el-switch v-model="val.data.row.sfjczl" active-color="#434cd1" inactive-color="#ccccccc" active-value="0" inactive-value="1">
                                </el-switch>
                            </template>
                        </pro-table>
                    </div>
                </div>
            </template>
        </bw-popup>
        <!-- 商品类别 -->
        <bw-popup :show.sync="productCategoryShow" title="商品类别" :width="60" :showBtn="false"  :showFooter="true">
            <template #customize>
                <bw-form ref="splbFormlist" :cols="splbCols" :labelWidth="100" :model="splbModel">
                    <template #sjlb>
                        <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                            <el-option disabled class="select-th select-one-th" value="" lable="">
                                <p>名称</p>
                            </el-option>
                            <div style="min-height: 140px;">
                                <el-option v-for="item in filterList.warehouse" :label="item.label"
                                :value="item.value"  class="select-td select-one-td">
                                    <p>{{item.text}}</p>
                                </el-option>
                            </div>
                            <el-option disabled class="select-btn" value="" lable="">
                                <p @click="sjlbMore">更多</p>
                            </el-option>
                        </el-select>
                    </template>
                </bw-form>
                <bw-collapse class="mt-10" :isWhiteBox="false" :collapseActive="collapseActiveSptysx" :collapseTitle="'商品通用属性'">
                    <template #collapseSlot>
                        <div style="margin-left: 30px;margin-bottom: 10px;">
                            <el-checkbox @change="isSetSptysxChange" v-model="isSetSptysx">是否设置商品通用属性</el-checkbox>
                            <span class="el-icon-warning-outline" style="font-size: 16px;margin-left: 10px;"></span>
                        </div>
                        <div style="max-height: 290px;overflow-y: auto;">
                            <bw-form ref="splbFormlist" :cols="sptysxCols" :labelWidth="100" :model="splbModel" :key="isSetSptysx">
                                <template #spbq>
                                    <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                        <el-option disabled class="select-th select-one-th" value="" lable="">
                                            <p>名称</p>
                                        </el-option>
                                        <div style="min-height: 140px;">
                                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                                            :value="item.value"  class="select-td select-one-td">
                                                <p>{{item.text}}</p>
                                            </el-option>
                                        </div>
                                        <el-option disabled class="select-btn" value="" lable="">
                                            <p  @click="commonAdd('商品标签')">新增</p>
                                        </el-option>
                                    </el-select>
                                </template>
                                <template #jldw>
                                    <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                        <el-option disabled class="select-th select-one-th" value="" lable="">
                                            <p>单位名称</p>
                                        </el-option>
                                        <div style="min-height: 140px;">
                                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                                            :value="item.value"  class="select-td select-one-td">
                                                <p>{{item.text}}</p>
                                            </el-option>
                                        </div>
                                        <el-option disabled class="select-btn" value="" lable="">
                                            <p  @click="commonAdd('计量单位')">新增</p>
                                        </el-option>
                                    </el-select>
                                </template>
                                <template #sppp>
                                    <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                        <el-option disabled class="select-th" value="" lable="">
                                            <p>商品品牌编码</p>
                                            <p>商品品牌名称</p>
                                        </el-option>
                                        <div style="min-height: 140px;">
                                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                                            :value="item.value"  class="select-td">
                                                <p>{{item.text}}</p>
                                            </el-option>
                                        </div>
                                        <el-option disabled class="select-btn" value="" lable="">
                                            <p  @click="commonAdd('商品品牌')">新增</p>
                                        </el-option>
                                    </el-select>
                                </template>
                                <template #mrgys>
                                    <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                        <el-option disabled class="select-th" value="" lable="">
                                            <p>供应商编码</p>
                                            <p>供应商名称</p>
                                        </el-option>
                                        <div style="min-height: 140px;">
                                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                                            :value="item.value"  class="select-td">
                                                <p>{{item.text}}</p>
                                            </el-option>
                                        </div>
                                        <el-option disabled class="select-btn" value="" lable="">
                                            <p @click="mrgysMore">新增</p>
                                        </el-option>
                                    </el-select>
                                </template>
                                <template #mrck>
                                    <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                        <el-option disabled class="select-th" value="" lable="">
                                            <p>仓库编码</p>
                                            <p>仓库名称</p>
                                        </el-option>
                                        <div style="min-height: 140px;">
                                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                                            :value="item.value"  class="select-td">
                                                <p>{{item.text}}</p>
                                            </el-option>
                                        </div>
                                        <el-option disabled class="select-btn" value="" lable="">
                                            <p @click="mrckMore">新增</p>
                                        </el-option>
                                    </el-select>
                                </template>
                                <template #mrsccj>
                                    <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                        <el-option disabled class="select-th" value="" lable="">
                                            <p>部门编码</p>
                                            <p>部门名称</p>
                                        </el-option>
                                        <div style="min-height: 140px;">
                                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                                            :value="item.value"  class="select-td">
                                                <p>{{item.text}}</p>
                                            </el-option>
                                        </div>
                                        <el-option disabled class="select-btn" value="" lable="">
                                            <p @click="commonAdd('默认生产车间')">新增</p>
                                        </el-option>
                                    </el-select>
                                </template>
                            </bw-form>
                        </div>
                    </template>
                </bw-collapse>
            </template>
            <template #popupFooter>
                <div></div>
                <div>
                    <el-button type="primary" size="mini" @click="fileSave">保存</el-button>
                    <el-button size="mini" @click="productCategoryShow = false">取消</el-button>
                </div>
            </template>
        </bw-popup>
        <!-- 公共弹窗 -->
        <bw-popup :show.sync="commonShow" :width="50" :title="commonTitle" :showFooter="true">
            <template #customize>
                <bw-form ref="commonForm" :cols="commonCols" :labelWidth="100" :model="commonModel"></bw-form>
            </template>
            <template #popupFooter>
                <div></div>
                <div>
                    <el-button type="primary" size="mini" @click="commonSave">保存</el-button>
                    <el-button size="mini" @click="commonShow = false">取消</el-button>
                </div>
            </template>
        </bw-popup>
        <!-- 部门弹窗 -->
        <department ref="department" :isAddBtn="false" @selectFn="selectFn"></department>
        <!-- 供应商弹窗 -->
        <supplier ref="supplier" @save="saveSupplier"></supplier>
        <!-- 仓库弹窗 -->
        <warehouse ref="warehouse" @save="saveWarehouse"></warehouse>
        
    </div>
</template>

<script>
import { searchList, tableList, filterList, templateTableList, jbxxCol, zdxzCols, zdxzTableData,jbxxCols, splbCols, sptysxCols,spbqCols,spppCols,jldwCols,mrsccjCols } from './config.js'
import { saveSolutionInquiry, getScheme, deleteSolutionInquiry, storeSelectAll } from "@/api/financial/retailData.js"
import { guid } from '@/utils/auth.js'
import department from "@/views/commonComponent/department/index"
import supplier from "@/views/commonComponent/supplier/index"
import warehouse from "@/views/commonComponent/warehouse/index"

export default {
    components:{
        department,
        supplier,
        warehouse,
    },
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
            // 顶部功能按钮
            // 引入
            fileShow: false,
            fileType: 0,
            // 引入-模板管理
            templateShow: false,
            files: [],
            templateTableList,
            templatetableData: [
                { id: 1 }
            ],
            // 引入-模板管理-新增模板
            templateAddShow: false,
            collapseActiveJbxx: true,
            jbxxCol,
            baseInfo: {},
            collapseActiveZdxz: true,
            zdxzCols,
            zdxzTableData,
            // 左侧树
            istTreeEdit: false,
            activeTreeId: "1",
            defaultProps:{
                children: 'childList',
                label: 'name'
            },
            treeData:[
                {
                    id: 1,
                    name: "自定义数据"
                }
            ],
            productCategoryShow: false,
            splbModel: {},
            collapseActiveSptysx: true,
            isSetSptysx: false,
            jbxxCol,
            splbCols,
            sptysxCols,
            // 表格配置
            tableList,
            data: [],
            // 公共弹窗
            commonShow: false,
            commonTitle: false,
            commonCols: [],
            commonModel:{},
            spbqCols,
            spppCols,
            jldwCols,
            mrsccjCols
        }
    },
    created(){
        this.$nextTick(()=>{{
            this.$refs.tree.setCurrentKey(1);
        }})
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
        // 查询-功能按钮
        // 引入
        introduce(){
            this.fileShow = true;
        },
        introductionConclusion(command){
            this.$router.push({path: "/drawConclusion"})
        },
        // 引入-开始引入
        fileSave(){

        },
        // 引入-模板管理
        templateManagement(){
            this.templateShow = true;
        },
        addTemplate(){
            this.templateAddShow = true;
        },
        addTemplateSave(){

        },
        // 主体内容-左侧树
        treeEdit(){
            this.istTreeEdit = !this.istTreeEdit;
        },
        handleNodeClick(data){
            this.activeTreeId = data.id;
        },
        addTreeData(data){
            this.splbModel = {}
            this.productCategoryShow = true;
            this.collapseActiveSptysx = true;
            this.isSetSptysx = false;
            this.isSetSptysxChange();
        },
        updateTreeData(data){
            this.splbModel = {}
            this.productCategoryShow = true;
            this.collapseActiveSptysx = true;
            this.isSetSptysx = false;
            this.isSetSptysxChange();
        },
        deleteTreeData(data){
            
        },
        // 分类树弹窗
        sjlbMore(){
            this.$refs.department.showMoreBm();
        },
        selectFn(row){
            this.$refs.department.closeMorePopup();
        },
        // 是否设置商品通用属性
        isSetSptysxChange(){
            this.sptysxCols.forEach(item => {
                item.disabled = this.isSetSptysx;
            });
        },
        // 公共表单弹窗
        commonAdd(type){
            switch (type) {
                case "商品标签":
                    this.commonCols = this.spbqCols;
                    break;
                case "计量单位":
                    this.commonCols = this.jldwCols;
                    break;
                case "商品品牌":
                    this.commonCols = this.spppCols;
                    break;
                default:
                    this.commonCols = this.mrsccjCols;
                    break;
            }
            this.commonTitle = type
            this.commonModel = {}
            this.commonShow = true;
        },
        async commonSave(){
            await this.$refs.commonForm.verify()
        },
        // 默认供应商
        mrgysMore(){
            this.$refs.supplier.showSupplier()
        },
        
        saveSupplier(model){

        },
        // 默认仓库
        mrckMore(){
            this.$refs.warehouse.showWarehouse();
        },
        saveWarehouse(){
            this.$refs.warehouse.closeWarehouse();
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