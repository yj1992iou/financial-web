<template>
    <div>
        <div class="white-box pr-0" :class="expandFilter?'pb-0':''">
            <div class="d-flex jc-between">
                 <el-date-picker v-model="searchDate" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
                <div class="mr-10">
                    <el-button type="primary" size="mini">刷新</el-button>
                    <el-button type="default" size="mini" @click="goBack">返回</el-button>
                </div>
            </div>
        </div>
        <div class="white-box mt-10">
            <p>
                <span class="table-title">导入结果</span>
                <span>（记录仅保留7天，请及时下载失败清单）</span>
            </p>
            <pro-table :columns="tableList" :tableData="tabledata" :onlySelect="false" ref="table" :ischeck="false"  :isindex="false" :height="mainHeight - 130" :ispagination="false" class="mt-10">
            </pro-table>
        </div>
    </div>
</template>

<script>
import { tableList } from './config.js'
import { } from "@/api/financial/retailData.js"
import { guid } from '@/utils/auth.js'
export default {
    data() {
        return {
            searchDate: ["2026-01-01",this.dateFmt(new Date(),'yyyy-MM-dd')],
            tableList,
            tabledata: []
        }
    },
    created(){

    },
    methods:{
        

    }
}
</script>
<style lang="scss" scoped>

</style>