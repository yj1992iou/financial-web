<template>
    <div>
        <div class="white-box pr-0">
            <div class="d-flex jc-between">
                <div>
                    <el-input placeholder="商品编码/商品名称/条形码" suffix-icon="el-icon-search" v-model="searchModel.keyWords" style="width: 240px;" class="mr-10"></el-input>
                   <el-select v-model="searchModel.status" placeholder="请选择">
                        <el-option
                        v-for="item in options"
                        :key="item.value"
                        :label="item.text"
                        :value="item.value">
                        </el-option>
                    </el-select>
                </div>
                <div class="mr-10">
                    <el-button class="ml-10" type="primary" size="small">保存</el-button>
                    <el-dropdown split-button trigger="click" @command="introductionConclusion">
                        <span @click.stop="introduce">引入</span>
                        <el-dropdown-menu slot="dropdown">
                            <el-dropdown-item command="2">引入查询结果</el-dropdown-item>
                        </el-dropdown-menu>
                    </el-dropdown>
                    <el-button class="ml-10" type="default" size="small">引出</el-button>
                    <el-button class="ml-10" type="default" size="small">刷新</el-button>
                    <el-button class="ml-10" type="default" size="small" @click="setting">设置说明</el-button>
                    <el-button class="ml-10" type="default" size="small" @click="$router.push({path:'/weighedGoodsPassScale'})">传秤记录</el-button>
                    <el-button class="ml-10" type="default" size="small" @click="passScaleFn">手动传秤</el-button>
                </div>
            </div>
        </div>
        <div class="white-box mt-10">
            <div style="margin-bottom: 12px;">
                <span class="table-top-btn table-top-btn-noborder">已选中{{selectNum}}条</span>
                <span class="table-top-btn"@click="deleteTableData"><span class="el-icon-delete mr-10"></span> 删除</span>
                <span class="table-top-btn" @click="addTableData">新增</span>
            </div>
            <pro-table :columns="tableList" :tableData="tableData" @selection-change="selectionChange" :onlySelect="false" ref="table" :ischeck="true" :isindex="false" :height="mainHeight - 130" :ispagination="false" :cellMouseEnter="cellMouseEnter" :cellMouseLeave="cellMouseLeave">
                <template #xh="val">
                    <span v-if="activeMouseId!=val.data.row.id">{{ val.data.$index+1 }}</span>
                    <p v-else class="tableIcon">
                        <span class="el-icon-circle-plus addIcons" @click="addTableData"></span>
                        <span class="el-icon-remove removeIcons" @click="removeTableData(val.data.$index)"></span>
                    </p>
                </template>
                <template #spbm="val">
                    <el-select v-model="tableData[val.data.$index].spbm" placeholder="" class="select-custom" popper-class="select-custom-more">
                        <el-option disabled class="select-th select-more-th" value="" lable="">
                            <p>商品编码</p>
                            <p>商品名称</p>
                            <p>条形码</p>
                            <p>条形规格</p>
                            <p>计量单位</p>
                            <p>商品类别</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.warehouse" :label="item.label"
                            :value="item.value"  class="select-td select-more-td">
                                <p>{{item.text}}</p>
                                <p>{{item.text}}</p>
                                <p>{{item.text}}</p>
                                <p>{{item.text}}</p>
                                <p>{{item.text}}</p>
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                        <el-option disabled class="select-btn" value="" lable="">
                            <p @click="sjlbMore">更多</p>
                        </el-option>
                    </el-select>
                </template>
                <template #plum="val">
                    <el-input v-model="tableData[val.data.$index].plum"></el-input>
                </template>
                <template #qytxmcbzq="val">
                    <el-switch v-model="tableData[val.data.$index].qytxmcbzq" active-color="#434cd1" inactive-color="#cccccc"></el-switch>
                </template>
                <template #rj="val">
                    <el-input v-model="tableData[val.data.$index].rj"></el-input>
                </template>
                <template #status="val">
                    <span :style="{'color':val.data.row.status=='启用'?'#434cd1':'red'}"> {{val.data.row.status}} </span>
                </template>
            </pro-table>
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
        <department ref="department" :isAddBtn="false" @selectFn="selectFn"></department>

        <bw-popup :show.sync="passScaleShow" :width="50" title="手动传秤" :showFooter="true">
            <template #customize>
                <div style="margin-bottom: 20px;">
                    <el-input placeholder="请输入门店每次进行搜索" suffix-icon="el-icon-search" v-model="passScale.keyWords" style="width: 200px;" class="mr-10"></el-input>
                    <el-radio-group v-model="passScale.radio">
                        <el-radio :label="1">立即传秤</el-radio>
                        <el-radio :label="2">定时传秤</el-radio>
                    </el-radio-group>
                    <el-date-picker class="ml-10" v-if="passScale.radio==2" v-model="passScale.date" type="datetime" placeholder="选择日期时间">
                    </el-date-picker>
                </div>
                <pro-table :columns="passScaleTableList" :tableData="passScaleTableData" @select-change="selectedRow" :onlySelect="true" ref="bmTable" :ischeck="false" :isindex="false" :height="200" :ispagination="false">
                    <template #cz="val">
                        <span class="el-icon-download cursor-span"></span>
                        <span class="el-icon-delete cursor-span ml-10"></span>
                    </template>
                </pro-table>
            </template>
            <template #popupFooter>
                <div></div>
                <div>
                    <el-button type="primary" size="mini" @click="passScaleSave">确定</el-button>
                    <el-button size="mini" @click="passScaleShow = false">取消</el-button>
                </div>
            </template>
        </bw-popup>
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
                status: "",
            },
            options:[
                {text:"全部",value:"全部"},
                {text:"启用",value:"启用"},
                {text:"停用",value:"停用"},
            ],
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
            zdxzTableData: [],
            // 手动传秤
            passScaleShow: false,
            passScale:{
                keyWords: "",
                radio: "",
                date: "",
            },
            passScaleTableList,
            passScaleTableData:[]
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
            this.selection.forEach((item)=>{
                const index = this.tableData.map((item)=>{return item.id}).indexOf(item.id)
                this.removeTableData(index)
            })
        },
        addTableData(){
            const obj = {
                id: guid(),
                status: "启用",
            }
            this.tableData.push({...obj})
        },
        removeTableData(index){
            this.tableData.splice(index,1);
        },
        selectionChange(data){
            this.selection = data;
        },
        setting(){
            this.$message({
                message:  '注意事项：<p>1.PLU码应当为长度为5位且大于零的整数数字（不足5位前面补零）。</p><p>2.大华秤的PLU码范围为00001-04000，超出范围的商品无法传秤，其余秤型号PLU码范围为00001-99999。</p><p>3.热键范围：顶尖（1-224），大华（1-71），容大得众（1-60），迪宝（1-137），具体范围要看秤的操作面板，默认值为0时不指定热键。</p><p>4.单位名称是KG、G、千克、克（不区分大小写）的商品分录传秤时识别为称重商品，其余单位名称的商品分录识别为计件商品。</p>',
                dangerouslyUseHTMLString: true,
                type: 'warning',
                duration: 10000,
            });
        },
        passScaleFn(){
            this.passScale = {
                radio: 1
            };
            this.passScaleShow = true
        },
        passScaleSave(){
            this.passScaleShow = false
        },
        // 单元格移入移除
        cellMouseEnter(row,col){
            this.activeMouseId= row.id
        },
        cellMouseLeave(row,col){
            this.activeMouseId= "";
        },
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
        sjlbMore(){
            this.$refs.department.showMoreBm();
        },
        selectFn(){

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