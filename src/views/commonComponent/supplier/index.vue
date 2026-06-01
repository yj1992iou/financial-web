<template>
    <div>
        <!-- 新增结算客户 -->
        <bw-popup :show.sync="addJskhShow" title="客户" :width="80" :showBtn="false">
            <div class="d-flex jc-end">
                <el-button type="primary" size="mini" @click="save">保存</el-button>
                <el-button type="default" size="mini">保存并新增供应商</el-button>
            </div>
            <div class="collapse">
                <p class="collapse-title">
                    <span :class="collapseActive?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActive=!collapseActive"></span>
                    <span @click="collapseActive=!collapseActive">基本信息</span>
                </p>
                <div v-show="collapseActive">
                    <bw-form :cols="jskhFromCols" :labelWidth="130" :model="jbxxModel">
                        <template #khmc>
                            <div class="d-flex jc-start">
                                <el-input style="width: calc(100% - 140px);margin-right: 10px;"></el-input>
                                <el-button type="default" class="mr-10">公开信用报告</el-button>
                                <el-tooltip class="item" effect="dark" content="查询结果来源于企业公开工商等信息，可为企业评估合作方的商业风险提供多角度分析，信息更新日为每月1日；免费使用次数限制为200次/3个月；同一企业的公开信用报告查询次数不得超过5次/月。" placement="top-start">
                                    <span class="el-icon-warning-outline" style="font-size: 20px;margin-top: 6px;"></span>
                                </el-tooltip>
                            </div>
                        </template>
                        <template #khfl>
                             <el-select v-model="jbxxModel.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                                <el-option disabled class="select-th">
                                    <p>编码</p>
                                    <p>名称</p>
                                </el-option>
                                <el-option v-for="item in khflList" :label="item.label"
                                :value="item.value" >
                                    <p class="d-flex jc-bewteen">
                                        <span>{{item.text}}</span>
                                        <span>{{item.value}}</span>
                                    </p>
                                </el-option>
                                <el-option disabled class="select-btns">
                                    <p style="width: 100%;">新增</p>
                                </el-option>
                            </el-select>
                            <span class="moreIcon">...</span>
                        </template>
                        <template #jskh>
                             <el-select v-model="jbxxModel.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                                <el-option disabled class="select-th">
                                    <p>编码</p>
                                    <p>名称</p>
                                </el-option>
                                <el-option v-for="item in khflList" :label="item.label"
                                :value="item.value" >
                                    <p class="d-flex jc-bewteen">
                                        <span>{{item.text}}</span>
                                        <span>{{item.value}}</span>
                                    </p>
                                </el-option>
                                <el-option disabled class="select-btns">
                                    <p style="width: 100%;">新增</p>
                                </el-option>
                            </el-select>
                            <span class="moreIcon">...</span>
                        </template>
                        <template #jgdj>
                             <el-select v-model="jbxxModel.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                                <el-option disabled class="select-th">
                                    <p>编码</p>
                                    <p>名称</p>
                                </el-option>
                                <el-option v-for="item in khflList" :label="item.label"
                                :value="item.value" >
                                    <p class="d-flex jc-bewteen">
                                        <span>{{item.text}}</span>
                                        <span>{{item.value}}</span>
                                    </p>
                                </el-option>
                                <el-option disabled class="select-btns">
                                    <p style="width: 100%;">新增</p>
                                </el-option>
                            </el-select>
                            <span class="moreIcon">...</span>
                        </template>
                        <template #bm>
                             <el-select v-model="jbxxModel.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                                <el-option disabled class="select-th">
                                    <p>编码</p>
                                    <p>名称</p>
                                </el-option>
                                <el-option v-for="item in khflList" :label="item.label"
                                :value="item.value" >
                                    <p class="d-flex jc-bewteen">
                                        <span>{{item.text}}</span>
                                        <span>{{item.value}}</span>
                                    </p>
                                </el-option>
                                <el-option disabled class="select-btns">
                                    <p style="width: 100%;">新增</p>
                                </el-option>
                            </el-select>
                            <span class="moreIcon">...</span>
                        </template>
                        <template #ywy>
                             <el-select v-model="jbxxModel.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                                <el-option disabled class="select-th">
                                    <p>编码</p>
                                    <p>名称</p>
                                </el-option>
                                <el-option v-for="item in khflList" :label="item.label"
                                :value="item.value" >
                                    <p class="d-flex jc-bewteen">
                                        <span>{{item.text}}</span>
                                        <span>{{item.value}}</span>
                                    </p>
                                </el-option>
                                <el-option disabled class="select-btns">
                                    <p style="width: 100%;">新增</p>
                                </el-option>
                            </el-select>
                            <span class="moreIcon">...</span>
                        </template>
                        <template #jsqx>
                             <el-select v-model="jbxxModel.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                                <el-option disabled class="select-th">
                                    <p>编码</p>
                                    <p>名称</p>
                                </el-option>
                                <el-option v-for="item in khflList" :label="item.label"
                                :value="item.value" >
                                    <p class="d-flex jc-bewteen">
                                        <span>{{item.text}}</span>
                                        <span>{{item.value}}</span>
                                    </p>
                                </el-option>
                                <el-option disabled class="select-btns">
                                    <p style="width: 100%;">新增</p>
                                </el-option>
                            </el-select>
                            <span class="moreIcon">...</span>
                        </template>
                        <template #zddkyfk>
                            <el-switch v-model="jbxxModel.zddkyfk"></el-switch>
                        </template>
                    </bw-form>
                </div>
            </div>
            <div class="collapse">
                <p class="collapse-title">
                    <span :class="collapseActiveCw?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActiveCw=!collapseActiveCw"></span>
                    <span @click="collapseActiveCw=!collapseActiveCw">财务信息</span>
                </p>
                <div v-show="collapseActiveCw">
                    <bw-form :cols="cwxxFromCols" :labelWidth="130" :model="cwxxModel">
                        <template #kpmc>
                           <el-select v-model="jbxxModel.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                                <el-option disabled class="select-th">
                                    <p>编码</p>
                                    <p>名称</p>
                                </el-option>
                                <el-option v-for="item in khflList" :label="item.label"
                                :value="item.value" >
                                    <p class="d-flex jc-bewteen">
                                        <span>{{item.text}}</span>
                                        <span>{{item.value}}</span>
                                    </p>
                                </el-option>
                                <el-option disabled class="select-btns">
                                    <p style="width: 100%;">新增</p>
                                </el-option>
                            </el-select>
                            <span class="moreIcon">...</span>
                        </template>
                        <template #spsjh>
                            <el-input v-model="cwxxModel.spsjh" style="width: calc(100% - 120px);margin-right: 10px;"></el-input><el-checkbox v-model="cwxxModel.checked">只开清单发票</el-checkbox>
                        </template>
                    </bw-form>
                </div>
            </div>
            <div class="mt-10">
                <div class="collapse-title">
                    <span class="mr-10">联系人</span>
                    <el-link class="mr-10" type="primary" icon="el-icon-news">粘贴内容自动识别</el-link>
                    <el-link class="mr-10" type="primary" icon="el-icon-position">发送邀请码</el-link>
                    <el-link class="mr-10" type="primary" icon="el-icon-close-notification">解绑协同助手</el-link>
                    <el-link class="mr-10" type="primary" icon="el-icon-circle-close">禁用协同助手</el-link>
                    <el-link class="mr-10" type="primary" icon="el-icon-paperclip">重新启用协同助手</el-link>
                </div>
                <bw-table :cols="tableList" ref="table" :pageSize="15" url="" :height="200" :selectEcho="true" class="mt-10">
                </bw-table>
            </div>
            <div class="collapse">
                <p class="collapse-title">
                    <span :class="collapseActiveFj?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActiveFj=!collapseActiveFj"></span>
                    <span @click="collapseActiveFj=!collapseActiveFj">附件</span>
                </p>
                <div v-show="collapseActiveFj">
                   <el-upload class="upload-demo" drag action="" style="width: 100%;">
                        <i class="el-icon-upload"></i>
                        <div class="el-upload__text">点击或拖拽上传</em></div>
                    </el-upload>
                </div>
            </div>
        </bw-popup>
    </div>
</template>

<script>
import { cols, tableList, tableListYd, rzCols, jskhFromCols, cwxxFromCols, tableListJskh,tableListBm,tableListSkxx,tableListYhzh,tableListSkfs } from './config.js'
import { setData } from "@/utils/storage";
import { guid } from "@/utils/auth.js"
import { listGathering, addGathering,addGatheringSave, updateGathering, getCustomerList, queryCustomerClassification, selectAll, insertDepartment, queryDepartmentTree, queryDepartmentByCode,moreAccountCredited, getPaymentTerm } from "@/api/financial/gathering.js"
export default {
    data() {
        return {
            // 可算客户下拉
            addJskhShow: false,
            collapseActive: true,
            collapseActiveCw: false,
            collapseActiveFj: false,
            jskhFromCols,
            cwxxFromCols,
            khflList: [],
            jbxxModel: {},
            cwxxModel: {},
            customerList: [],
            tableList,
        }
    },
    mounted(){
        
    },
    methods:{
        getSelectList(){
            selectAll().then((res)=>{
                this.$set(this.filterList,'customer',res.data.customer);
                const department = [...res.data.department].splice(1,res.data.department.length);
                this.$set(this.filterList,'department', department);
                this.$set(this.filterList,'departments', res.data.department);
                this.$set(this.filterList,'paymentTerm', res.data.paymentTerm);
                this.$set(this.filterList,'accountCredited', res.data.accountCredited);
            })
        },
        showSupplier(){
            this.getSelectList();
            this.addJskhShow = true
        },
        closeSupplier(){
            this.addJskhShow = false
        },
        save(){
            this.$emit('save',this.jbxxModel)
        }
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