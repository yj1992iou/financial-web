<template>
    <div>
        <div class="white-box pr-0">
            <div class="d-flex jc-end">
                <el-button type="primary" size="mini">保存</el-button>
            </div>
        </div>
        <bw-collapse class="mt-10 white-box" :isWhiteBox="false" :collapseActive="collapseActive" :collapseTitle="'商品通用属性'">
            <template #collapseSlot>
                <bw-form ref="formList" :cols="formCols" :labelWidth="180" :model="formModel">

                </bw-form>
                <el-checkbox style="margin-left: 50px;" v-model="checked">启用小程序收银台（适用于门店商城及扫码点单小程序，请联系支付通道对接人开通小程序支付功能）</el-checkbox>
            </template>
        </bw-collapse>
        <bw-collapse class="mt-10 white-box" :isWhiteBox="false" :collapseActive="collapseActives" :collapseTitle="'商品通用属性'">
            <template #collapseSlot>
                <el-radio-group v-model="radio" size="mini" style="margin-bottom: 20px;">
                    <el-radio-button label="指定门店"></el-radio-button>
                    <el-radio-button label="全部门店"></el-radio-button>
                </el-radio-group>
                <pro-table v-if="radio=='指定门店'" :columns="tableList"  :tableData="tableData" :onlySelect="false" ref="table" :ischeck="false" :isindex="false" :ispagination="false" :cellMouseEnter="cellMouseEnter" :cellMouseLeave="cellMouseLeave" :height="null">
                       <template #xh="val">
                            <span v-if="activeMouseId!=val.data.row.id">{{ val.data.$index+1 }}</span>
                            <p v-else class="tableIcon">
                                <span class="el-icon-circle-plus addIcons" @click="addTableData"></span>
                                <span class="el-icon-remove removeIcons" @click="removeTableData(val.data.$index)"></span>
                            </p>
                        </template>
                        <template #mdmc>
                            <el-select v-model="tableData[val.data.$index].mdmc" placeholder="" class="select-custom">
                                <el-option disabled class="select-th" value="" lable="">
                                    <p>编码</p>
                                    <p>名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td">
                                        <p>{{item.value}}</p>
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p @click="sjlbMore">更多</p>
                                </el-option>
                            </el-select>
                        </template>
                </pro-table>
            </template>
        </bw-collapse>
    </div>
</template>

<script>
import { formCols, tableList } from './config.js'
import { } from "@/api/financial/retailData.js"
import { guid } from '@/utils/auth.js'
export default {
    data() {
        return {
            collapseActive: true,
            collapseActives: true,
            formCols,
            tableList,
            formModel: {},
            radio: '指定门店',
            activeMouseId: "",
            checked: false,
            tableData: [
                {id:1}
            ],
            filterList: {},
        }
    },
    created(){

    },
    methods:{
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
    }
}
</script>
<style lang="scss" scoped>

</style>