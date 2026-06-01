<template>
    <div>
        <div class="white-box pr-0" :class="expandFilter?'pb-0':''">
            <div class="d-flex jc-between">
                  <el-input placeholder="搜索单据编号/门店/商品编号/商品名称" suffix-icon="el-icon-search" v-model="searchModel.keyWords" style="width: 240px;" class="mr-10" @blur="search"></el-input>
                <div class="mr-10">
                    <el-button type="primary" size="mini" @click="search">刷新</el-button>
                </div>
            </div>
        </div>
        <div class="white-box mt-10">
            <div style="margin-bottom: 12px;">
                <span class="table-top-btn table-top-btn-noborder">已选中{{selectNum}}条</span>
                <span class="table-top-btn"@click="deleteAll"> <span class="el-icon-delete mr-10"></span> 删除</span>
            </div>
            <pro-table :columns="tableListCc" :tableData="tabledata" :onlySelect="false" ref="table" :ischeck="true"  :isindex="false" :height="mainHeight - 130" :ispagination="false" class="mt-10" @select="select">
            </pro-table>
        </div>
    </div>
</template>

<script>
import { tableListCc } from './config.js'
import { } from "@/api/financial/retailData.js"
export default {
    data() {
        return {
            searchModel: {
                keyWords: "",
            },
            tableListCc,
            tabledata: [],
            selection: [],
        }
    },
    created(){

    },
    methods:{
        // 查询列表数据
        search(){

        },
        // 删除
        deleteAll(){
            if(!this.selection.length){
                return this.bwWarnMsg('请选择要执行的数据。')
            }
        },
        select(data){
            this.selection = data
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
</style>