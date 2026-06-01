<template>
    <div>
        <div class="white-box pr-0" :class="expandFilter?'pb-0':''">
            <div class="d-flex jc-between">
                <div>
                    <el-input placeholder="搜索单据编号/单据备注/结算客户名称" suffix-icon="el-icon-search" v-model="searchModel.keyWords" style="width: 240px;" class="mr-10"></el-input>
                    <el-select v-model="searchModel.schemes" class="mr-10">
                        <el-option v-for="item in filterList" :key="item.value" :label="item.text" :value="item.value">
                            <el-button style="width: 100%;" v-if="!item.text && !item.value" @click="alert(11)">添加方案</el-button>
                        </el-option>
                    </el-select>
                    <el-button :type="expandFilter?'primary':'default'" size="small" @click="expandFilter=!expandFilter">{{expandFilter?'收起过滤':'展开过滤'}}</el-button>
                </div>
                <div class="mr-10">
                    <el-button type="primary" size="small">新增</el-button>
                    <el-button type="default" size="small">刷新</el-button>
                    <el-dropdown split-button trigger="click">
                        引入
                        <el-dropdown-menu slot="dropdown">
                            <el-dropdown-item>引入收款单</el-dropdown-item>
                            <el-dropdown-item>引入查询结果</el-dropdown-item>
                        </el-dropdown-menu>
                    </el-dropdown>
                    <el-dropdown split-button trigger="click">
                        引出
                        <el-dropdown-menu slot="dropdown">
                            <el-dropdown-item>按列表引出</el-dropdown-item>
                            <el-dropdown-item>引出结果查询</el-dropdown-item>
                            <el-dropdown-item>引出分析数据</el-dropdown-item>
                            <el-dropdown-item>按引入模板引出</el-dropdown-item>
                        </el-dropdown-menu>
                    </el-dropdown>

                </div>
            </div>
            <div v-if="expandFilter" class="more-filter">
                <div v-if="searchModel.schemes=='常用条件过滤'">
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
                        <p>
                            <label>查询范围：</label>
                             <el-cascader v-model="value" :options="searchList[0].options" @change="handleChange"></el-cascader>
                        </p>
                        <div style="height: 136px;overflow-y: auto;">
                            <div class="d-flex jc-start mt-10" v-for="(list,index) in conditionList" :key="index">
                                <el-select v-model="searchModel.schemes" class="mr-10">
                                    <el-option v-for="item in filterList" :key="item.value" :label="item.text" :value="item.value">
                                    </el-option>
                                </el-select>
                                <el-select v-model="searchModel.schemes" class="mr-10">
                                    <el-option v-for="item in filterList" :key="item.value" :label="item.text" :value="item.value">
                                    </el-option>
                                </el-select>
                                <el-input style="width: 200px;" class="mr-10"></el-input>
                                <p class="mr-10" style="margin-top: 4px;">并且</p>
                                <p class="el-icon-close" style="margin-top: 8px;cursor: pointer;" @click="removeCondition(list.id)"></p>
                            </div>
                            <el-button type="text" @click="addCondition">添加条件</el-button>
                        </div>
                        <div class="d-flex jc-between" style="border-top: #e9e9e9 1px solid;padding-top: 10px;width: 100%;">
                            <div class="d-flex jc-start">
                                <label>方案名称：</label>
                                <el-input v-model="searchModel.schemes" style="width: 240px;margin-top: -4px;"></el-input>
                                <div>
                                    <el-button type="default" style="margin-top: -4px;margin-left: 10px;">保存</el-button>
                                    <el-button type="default" style="margin-top: -4px;">取消</el-button>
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
                <el-dropdown trigger="click">
                    <span class="el-dropdown-link">
                        <i class="el-icon-delete"></i>审核<i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item>反审核</el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
                <el-dropdown trigger="click">
                    <span class="el-dropdown-link">
                        <i class="el-icon-delete"></i>删除
                    </span>
                </el-dropdown>
                <el-dropdown trigger="click">
                    <span class="el-dropdown-link">
                        <i class="el-icon-delete"></i>对账<i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item>取消对账</el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
                <el-dropdown trigger="click">
                    <span class="el-dropdown-link">
                        <i class="el-icon-delete"></i>全流程跟踪<i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item>上查</el-dropdown-item>
                        <el-dropdown-item>下查</el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
                <el-dropdown trigger="click">
                    <span class="el-dropdown-link">
                        <i class="el-icon-delete"></i>打印<i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item>打印预览</el-dropdown-item>
                        <el-dropdown-item>导出为Excel</el-dropdown-item>
                        <el-dropdown-item>打印设置</el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
                <el-dropdown trigger="click" class="no-border">
                    <span class="el-dropdown-link">
                        <i class="el-icon-delete"></i>修改单据标签<i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item>清空标签</el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
                
            </div>
            <bw-table :cols="tableList" ref="table" :pageSize="15" url="" :where="where" :selectEcho="true" :height="expandFilter?mainHeight - 360:mainHeight - 120">
                
            </bw-table>
        </div>
    </div>
</template>

<script>
import { searchList, tableList, filterList } from './config.js'
import { guid } from '@/utils/auth.js'
export default {
    data() {
        return {
            // 查询条件
            searchModel: {
                keyWords: "常用条件过滤",
                schemes: "",
            },
            searchFilterModel: {},
            filterList,
            searchList,
            expandFilter: true,
            schemeList: [
                { text: '待审核', value:'待审核', },
            ],
            conditionList:[],
            selectNum: 0,
            // 表格配置
            tableList,
        }
    },
    created(){
        // this.$set(this.searchModel, 'schemes', '常用条件过滤')
    },
    methods:{
        // 新增方案
        addScheme(){
            this.conditionList = [];
            this,$set(this.searchModel, 'scheme', '');
        },
        // 方案点击事件
        schemeChange(item){
            this.searchModel.schemes = item.value;
        },
        // 添加条件
        addCondition(){
            this.conditionList.push({id: guid()});
        },
        // 删除条件
        removeCondition(id){
            const removeIndex = this.conditionList.map(((item)=>{return item.id})).indexOf(id);
            this.conditionList.splice(removeIndex,1);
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