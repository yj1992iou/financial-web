<template>
    <div>
        <div class="white-box">
            <div class="d-flex jc-end">
                <el-button type="primary" size="mini" @click="save">保存</el-button>
                <el-button type="default" size="mini" @click="saveOrAdd">保存并新增</el-button>
                <el-button type="default" size="mini">选择源单</el-button>
                <el-button type="default" size="mini" @click="sh">审核</el-button>
                <el-button type="default" size="mini" @click="historyList">历史单据</el-button>
                <el-button type="default" size="mini" @click="operationLog">操作日志</el-button>
                <el-button type="default" size="mini" class="mr-10">选项</el-button>
                <el-dropdown type="default" size="mini" trigger="click">
                <el-button type="default" size="mini">
                    更多菜单<i class="el-icon-arrow-down el-icon--right"></i>
                </el-button>
                <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item>自定义</el-dropdown-item>
                </el-dropdown-menu>
                </el-dropdown>
            </div>
        </div>
        <el-collapse v-model="activeName" class="mt-16">
            <el-collapse-item title="基本信息" name="1">
                <bw-form ref="formlist" :cols="cols" :labelWidth="100" :model="baseInfo"></bw-form>
            </el-collapse-item>
        </el-collapse>
        <el-collapse v-model="activeNameSk" class="mt-16">
            <el-collapse-item name="1">
                 <template slot="title">
                    收款信息
                    <el-form :label-position="'right'" :inline="true" label-width="140px" :model="formLabelAlign" style="margin-top: 20px;">
                        <el-form-item label="优惠金额：">
                            <el-input v-model="formLabelAlign.name" @focus.stop></el-input>
                        </el-form-item>
                        <el-form-item label="优惠金额本位币：">
                            <el-input v-model="formLabelAlign.region"></el-input>
                        </el-form-item>
                    </el-form>
                </template>
                <bw-table :cols="tableList" ref="table" :pageSize="15" url="" :where="where" :selectEcho="true">
                </bw-table>
            </el-collapse-item>
        </el-collapse>
        <el-collapse v-model="activeNameYd" class="mt-16">
            <el-collapse-item name="1">
                <template slot="title">
                    <span class="mr-10">源单信息</span>
                    <div>
                        <el-button type="default" size="mini">选择源单</el-button>
                        <el-button type="default" size="mini">自动核销</el-button>
                    </div>
                </template>
                <bw-table :cols="tableList" ref="table" :pageSize="15" url="" :where="where" :selectEcho="true">
                </bw-table>
            </el-collapse-item>
        </el-collapse>
        <el-collapse v-model="activeNameFj" class="mt-16">
            <el-collapse-item title="附件" name="1">
                <el-upload class="upload-demo" drag action="https://jsonplaceholder.typicode.com/posts/" style="width: 100%;">
                    <i class="el-icon-upload"></i>
                    <div class="el-upload__text">点击或拖拽上传</em></div>
                    </el-upload>
            </el-collapse-item>
        </el-collapse>
        <bw-popup :show.sync="rzShow" title="操作日志" :width="40" :showBtn="false">
            <bw-form :cols="rzCols" :labelWidth="100" :model="rzModel"></bw-form>
        </bw-popup>
    </div>
</template>

<script>
import { cols, tableList, tableListYd, rzCols } from './config.js'
import { hello } from '@/api/common.js'
export default {
    data() {
        return {
            // 基本信息
            activeName: '1',
            cols,
            baseInfo: {},
            // 收款信息
            activeNamSk: '',
            tableList,
            formLabelAlign: {},
            // 源单信息
            activeNameYd: '',
            tableListYd,
            // 附件
            activeNameFj: '',
            // 操作日志弹窗
            rzShow: false,
            rzModel:{},
            rzCols,
        }
    },
    mounted(){
        hello({}).then((res)=>{
            console.log(res)
        })
    },
    methods:{
        // 历史单据
        historyList(){
            this.$router.push({name:"historyList"})
        },
        // 保存
        async save(){
            await this.$refs.formlist.verify()
        },
        // 保存并新增
        async saveOrAdd(){
            await this.$refs.formlist.verify()
        },
        // 审核
        async sh(){
            await this.$refs.formlist.verify()
        },
        // 操作日志
        operationLog(){
            this.rzShow = true;
            this.rzModel = {}
        }
    }
}
</script>
<style lang="scss" scoped>
::v-deep{
    .el-upload-dragger,.el-upload{
        width: 100%;
    }

}
</style>