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
        <!-- 基本信息收缩栏 -->
        <div class="collapse white-box mt-10">
            <p class="collapse-title">
                <span :class="collapseActiveJbxx?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActiveJbxx=!collapseActiveJbxx"></span>
                <span @click="collapseActiveJbxx=!collapseActiveJbxx">基本信息</span>
            </p>
            <div v-show="collapseActiveJbxx">
                <bw-form ref="formlist" :cols="cols" :labelWidth="100" :model="baseInfo">
                <template #jskh>
                    <el-select v-model="baseInfo.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th">
                            <p>客户编号</p>
                            <p>客户名称</p>
                        </el-option>
                        <el-option v-for="item in filterList.customer" :label="item.text"
                        :value="item.value"  class="select-td">
                                <p>{{item.text}}</p>
                                <p>{{item.value}}</p>
                        </el-option>
                        <el-option disabled class="select-btns">
                            <p @click="addJskh">新增</p>
                            <hr>
                            <p @click="showJskhOrBm('jskh')">更多</p>
                        </el-option>
                    </el-select>
                    <span class="moreIcon" @click="showJskhOrBm('jskh')">...</span>
                </template>
                <template #bm>
                    <el-select v-model="baseInfo.bm" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th">
                            <p>部门编码</p>
                            <p>部门名称</p>
                        </el-option>
                        <div style="max-height: 180px;overflow-y: auto;">
                            <el-option v-for="item in filterList.department" :label="item.text"
                            :value="item.value" class="select-td">
                                    <p>{{item.text}}</p>
                                    <p>{{item.value}}</p>
                            </el-option>
                        </div>
                        <el-option disabled class="select-btns">
                            <p @click="addBm" style="width: 100%;">新增</p>
                        </el-option>
                    </el-select>
                    <span class="moreIcon" @click="showJskhOrBm('bm')">...</span>
                </template>
                <template #ywy>
                    <el-select v-model="baseInfo.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th">
                            <p>客户编号</p>
                            <p>客户名称</p>
                        </el-option>
                        <el-option v-for="item in filterList.customer" :label="item.label"
                        :value="item.value"  class="select-td">
                                <p>{{item.text}}</p>
                                <p>{{item.value}}</p>
                        </el-option>
                        <el-option disabled class="select-btns">
                            <p @click="addJskh">新增</p>
                            <hr>
                            <p>更多</p>
                        </el-option>
                    </el-select>
                    <span class="moreIcon">...</span>
                </template>
                <template #bb>
                    <el-select v-model="baseInfo.jskh" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th">
                            <p>客户编号</p>
                            <p>客户名称</p>
                        </el-option>
                        <el-option v-for="item in filterList.customer" :label="item.label"
                        :value="item.value"  class="select-td">
                                <p>{{item.text}}</p>
                                <p>{{item.value}}</p>
                        </el-option>
                        <el-option disabled class="select-btns">
                            <p @click="addJskh">新增</p>
                            <hr>
                            <p>更多</p>
                        </el-option>
                    </el-select>
                    <span class="moreIcon">...</span>
                </template>
            </bw-form>
            </div>
        </div>
        <!-- 收款信息收缩栏 -->
        <div class="collapse white-box mt-10">
            <p class="collapse-title d-flex jc-start">
                <span :class="collapseActiveSkxx?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActiveSkxx=!collapseActiveSkxx" class="form-icon"></span>
                <span @click="collapseActiveSkxx=!collapseActiveSkxx">收款信息</span>
                 <el-form :label-position="'right'" :inline="true" label-width="140px" :model="formLabelAlign" style="margin-top: -2px;" class="collapse-formList">
                    <el-form-item label="优惠金额：">
                        <el-input v-model="formLabelAlign.name" @focus.stop.prevent></el-input>
                    </el-form-item>
                    <el-form-item label="优惠金额本位币：">
                        <el-input v-model="formLabelAlign.region" disabled></el-input>
                    </el-form-item>
                </el-form>
            </p>
            <div v-show="collapseActiveSkxx">
                <pro-table :columns="tableListSkxx" :tableData="skxxTableData" ref="skxxTable" :pageSize="15" :ischeck="false" :isindex="false" :cellMouseEnter.native="cellMouseEnter" :cellMouseLeave.native="cellMouseLeave" :height="null" :ispagination="false">
                    <template #xh="val">
                        <p v-if="!val.data.row.isEdit">{{ val.data.row.xh }}</p>
                        <p v-else class="tableIcon">
                            <span class="addIcon" @click="addSkxx">+</span>
                            <span class="removeIcon" @click="removeSkxx(val.data.row)">-</span>
                        </p>
                    </template>
                    <template #skzh="val">
                        <span style="display: none;">{{currentRowId}}</span>
                        <div v-if="val.data.row.isEdit || !val.data.row.isEdit && currentRowId==val.data.row.id">
                            <el-select v-model="val.data.row.skzh" placeholder="" style="width: calc(100% - 24px);" class="select-custom" @focus="currentRowId=val.data.row.id" @change="changeSelect">
                                <el-option disabled class="select-th">
                                    <p>账户编码</p>
                                    <p>账户名称</p>
                                </el-option>
                                <div class="select-body">
                                    <el-option v-for="item in filterList.accountCredited" :label="item.text"
                                :value="item.value" class="select-td">
                                        <p>{{item.text}}</p>
                                        <p>{{item.value}}</p>
                                    </el-option>
                                </div>
                            </el-select>
                            <span class="moreIcon" @click="moreAccount(val.data.row,'skzh')">...</span>
                        </div>
                        <p v-else>{{ getText(val.data.row.skzh,filterList.accountCredited)}}</p>
                    </template>
                    <template #skfs="val">
                        <div v-if="val.data.row.isEdit || !val.data.row.isEdit && currentRowId==val.data.row.id">
                            <el-select v-model="val.data.row.skfs" placeholder="" style="width: calc(100% - 24px);" class="select-custom" @focus="currentRowId=val.data.row.id" @change="changeSelect">
                                <el-option disabled class="select-th select-one-th">
                                    <p>结算方式名称</p>
                                </el-option>
                                <div class="select-body">
                                    <el-option v-for="item in filterList.paymentTerm" :label="item.text"
                                :value="item.value" class="select-td">
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                            </el-select>
                            <span class="moreIcon" @click="moreAccount(val.data.row,'skfs')">...</span>
                        </div>
                        <p v-else>{{ val.data.row.skfs }}</p>
                    </template>
                    <template #skje="val">
                        <el-input v-if="val.data.row.isEdit || !val.data.row.isEdit && currentRowId==val.data.row.id" v-model="val.data.row.skje" maxLength="18"></el-input>
                        <p v-else>{{ val.data.row.skje }}</p>
                    </template>
                    <template #sxf="val">
                        <el-input v-if="val.data.row.isEdit || !val.data.row.isEdit && currentRowId==val.data.row.id" v-model="val.data.row.skje" maxLength="18"></el-input>
                        <p v-else>{{ val.data.row.skje }}</p>
                    </template>
                    <template #jyhpjh="val">
                        <el-input v-if="val.data.row.isEdit || !val.data.row.isEdit && currentRowId==val.data.row.id" v-model="val.data.row.skje" maxLength="100"></el-input>
                        <p v-else>{{ val.data.row.skje }}</p>
                    </template>
                    <template #bz="val">
                        <el-input v-if="val.data.row.isEdit || !val.data.row.isEdit && currentRowId==val.data.row.id" v-model="val.data.row.skje" maxLength="100"></el-input>
                        <p v-else>{{ val.data.row.skje }}</p>
                    </template>
                </pro-table>
            </div>
        </div>
        <!-- 源单信息收缩栏 -->
        <div class="collapse white-box mt-10">
            <div class="collapse-title d-flex jc-start">
                <span :class="collapseActiveYdxx?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActiveYdxx=!collapseActiveYdxx" class="form-icon"></span>
                <span @click="collapseActiveYdxx=!collapseActiveYdxx">源单信息</span>
                <div class="ml-10" style="margin-top: -2px;">
                    <el-button type="default" size="mini" @focus.stop.prevent>选择源单</el-button>
                    <el-button type="default" size="mini" @focus.stop.prevent>自动核销</el-button>
                </div>
            </div>
            <div v-show="collapseActiveYdxx">
                <bw-table :cols="tableList" ref="table" :pageSize="15" url="" :selectEcho="true">
                </bw-table>
            </div>
        </div>
        <!-- 附件收缩栏 -->
        <div class="collapse white-box mt-10">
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
        <!-- 操作日志 -->
        <bw-popup :show.sync="rzShow" title="操作日志" :width="40" :showBtn="false">
            <bw-form :cols="rzCols" :labelWidth="100" :model="rzModel"></bw-form>
        </bw-popup>
        <!-- 新增结算客户 -->
        <bw-popup :show.sync="addJskhShow" title="客户" :width="80" :showBtn="false">
            <div class="d-flex jc-end">
                <el-button type="primary" size="mini">保存</el-button>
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
        <!-- 新增部门 -->
         <bw-popup :show.sync="bmShow" title="部门" :width="30" :showBtn="false">
            <bw-form ref="bmFormList" :cols="bmCols" :labelWidth="100" :model="bmModel">
                 <template #bmSjbm>
                    <el-select v-model="bmModel.bmSjbm" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th">
                            <p>部门编码</p>
                            <p>部门名称</p>
                        </el-option>
                        <div style="max-height: 180px;overflow-y: auto;">
                            <el-option v-for="item in filterList.departments" :label="item.text"
                            :value="item.value" class="select-td">
                                <p>{{item.text}}</p>
                                <p>{{item.value}}</p>
                            </el-option>
                        </div>
                        <el-option disabled class="select-btn">
                            <p>更多</p>
                        </el-option>
                    </el-select>
                    <span class="moreIcon">...</span>
                </template>
            </bw-form>
            <div class="d-flex jc-end mt-10">
                <div>
                    <el-button type="primary" size="mini" @click="bmSave">确定</el-button>
                    <el-button type="default" size="mini" @click="bmShow=false;">取消</el-button>
                </div>
            </div>
        </bw-popup>
        <!-- 结算客户部门更多 -->
        <bw-popup :show.sync="jskhOrBmShow" :title="jskhOrBmTitle" :width="80" :showBtn="false">
            <el-row>
                <el-col :span="4" style="padding-right: 10px;">
                    <el-input></el-input>
                    <el-tree class="customer-tree" :node-key="'khflBm'" ref="jskhTree" :default-expand-all="true" :expand-on-click-node="false" :data="customerList" :highlight-current="true" :props="defaultProps" @node-click="handleNodeClick"></el-tree>
                </el-col>
                <el-col :span="20">
                    <bw-table :cols="jskhOrBmtype=='jskh'?tableListJskh:tableListBm" :serial="false" ref="jskhTable" :tableData="jskhTableData" :pageSize="15" :height="400" :selectEcho="false">
                        <template #bmBm="val">
                            <span class="cursor-span">{{val.data.bmBm}}</span>
                        </template>
                    </bw-table>
                </el-col>
            </el-row>
            <div class="d-flex jc-between mt-10">
                <el-button type="default" size="mini" style="width: 100px;" @click="addJskh">新增</el-button>
                <div>
                    <el-button type="primary" size="mini">确定</el-button>
                    <el-button type="default" size="mini" @click="jskhOrBmShow=false">取消</el-button>
                </div>
            </div>
        </bw-popup>
        <!-- 银行账户 -->
        <bw-popup :show.sync="accountShow" title="账户管理" :width="80" :showBtn="false">
            <pro-table :columns="accountType=='skzh'?tableListYhzh:tableListSkfs" :id="accountType=='skzh'?'zhbm':'id'" @selectedRow="selectedRow" :onlySelect="true" ref="yhzhTable" :ischeck="false" :isindex="false" :height="360" :ispagination="false">
            </pro-table>
            <div class="d-flex jc-end mt-10">
                <div>
                    <el-button type="primary" size="mini" @click="saveYhzh">确定</el-button>
                    <el-button type="default" size="mini" @click="accountShow=false">取消</el-button>
                </div>
            </div>
        </bw-popup>
    </div>
</template>

<script>
import { cols, tableList, tableListYd, rzCols, jskhFromCols, cwxxFromCols, tableListJskh, bmCols,tableListBm,tableListSkxx,tableListYhzh,tableListSkfs } from './config.js'
import { setData } from "@/utils/storage";
import { guid } from "@/utils/auth.js"
import { listGathering, addGathering,addGatheringSave, updateGathering, getCustomerList, queryCustomerClassification, searchCustomer, selectAll, insertDepartment, queryDepartmentTree, queryDepartmentByCode,moreAccountCredited, getPaymentTerm } from "@/api/financial/gathering.js"
export default {
    data() {
        return {
            // 基本信息
            collapseActiveJbxx: true,
            cols,
            baseInfo: {},
            filterList: {},
            // 收款信息
            tableListSkxx,
            collapseActiveSkxx: true,
            tableList,
            formLabelAlign: {},
            skxxTableData: [],
            currentRowId: '',
            //收款信息-银行账户
            accountShow: false,
            accountType: "",
            tableListYhzh,
            tableListSkfs,
            skxxTableRow:{},
            selectionRow: {},
            // 源单信息
            collapseActiveYdxx: false,
            ydxxTableData:[],
            tableListYd,
            // 附件
            collapseActiveFj: false,
            // 操作日志弹窗
            rzShow: false,
            rzModel:{},
            rzCols,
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
            // 部门
            bmShow: false,
            bmModel: {},
            bmCols,
            // 结算客户和部门共用弹窗
            jskhOrBmShow: false,
            jskhOrBmTitle: "",
            jskhOrBmtype: "",
            tableListJskh,
            defaultProps: {
                children: 'childList',
                label: 'khflMc'
            },
            tableListBm,
            keyWord: "",
            jskhTableData: [],
        }
    },
    mounted(){
        this.getSelectList();
        this.addGathering();
    },
    methods:{
        async addGathering(){
            const res = await addGathering({});
            console.log(111,res);
            // this.baseInfo = {...res.data}
        },
        // 基本信息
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
        // 获取页面信息基本信息，收款信息，源单信息
        getGathering(){
            listGathering({}).then((res)=>{
                res.data.paymentInfo.forEach((item,index)=>{
                    item.isEdit = false;
                    item.skzh=''
                    item.xh = index+1;
                    item.skfs = ''
                })
                // this.skxxTableData = [...res.data.paymentInfo]
                this.$nextTick(()=>{
                    this.$refs.skxxTable.tabledata = [...res.data.paymentInfo]
                })
                setData('csrfToken', JSON.stringify(res.csrfToken))
            })
        },
        // 历史单据
        historyList(){
            this.$router.push({name:"historyList"})
        },
        // 保存
        async save(){
            await this.$refs.formlist.verify();
            updateGathering({...this.baseInfo,id: 2}).then((res)=>{
                this.bwMsg('保存成功');
            })
        },
        // 保存并新增
        async saveOrAdd(){
            await this.$refs.formlist.verify()
            addGatheringSave({...this.baseInfo}).then((res)=>{
                this.bwMsg('保存成功')
            })
        },
        // 审核
        async sh(){
            await this.$refs.formlist.verify()
        },
        // 操作日志
        operationLog(){
            this.rzShow = true;
            this.rzModel = {}
        },
        // 新增结算客户
        addJskh(){
            this.addJskhShow = true;
        },
        // 结算客户更多
        showJskhOrBm(type){
            this.jskhOrBmShow = true;
            this.jskhOrBmtype = type;
            this.jskhOrBmTitle=type=='jskh'?'客户':'部门';
            this.defaultProps = type=='jskh'?{children: 'childList',label: 'khflMc'}:{children: 'childList',label: 'bmMc'};
            this.getCustomerClassification(type);
        },
        // 结算客户左侧树结构
        getCustomerClassification(){
            if(this.jskhOrBmtype =='jskh'){
                queryCustomerClassification().then((res)=>{
                    this.customerList = res.data;
                    if(res.data.length){
                        this.$nextTick(()=>{
                            this.keyWord = res.data[0].khflBm
                            this.$refs.jskhTree.setCurrentKey(res.data[0].khflBm)
                            this.searchCustomer()
                        })
                    }
                })
            }else{
                queryDepartmentTree().then((res)=>{
                    this.customerList = res.data;
                    if(res.data.length){
                        this.$nextTick(()=>{
                            this.keyWord = res.data[0].bmBm
                            this.$refs.jskhTree.setCurrentKey(res.data[0].bmBm)
                            this.searchCustomer()
                        })
                    }
                })
            }
            
        },
        // 结算客户树结构点击事件
        handleNodeClick(node){
            this.keyWord = this.jskhOrBmtype=='jskh'?node.khflBm:node.bmBm
            this.searchCustomer()
        },
        // 结算客户右侧列表
        searchCustomer(){
            if(this.jskhOrBmtype=='jskh'){
                searchCustomer({keyWord: this.keyWord}).then((res)=>{
                    this.$nextTick(()=>{
                        this.jskhTableData = res.data;
                    })
                })
            }else{
                queryDepartmentByCode({keyWord: this.keyWord}).then((res)=>{
                    this.$nextTick(()=>{
                        this.jskhTableData = res.data;
                    })
                })
            }
            
        },
        // 部门
        addBm(){
            this.bmModel = {}
            this.bmShow = true;
        },
        async bmSave(){
            await this.$refs.bmFormList.verify()
            insertDepartment(this.bmModel).then((res)=>{
                this.bwMsg(res)
                this.bmShow = false;
            })
        },
        // 收款信息
        cellMouseEnter(row){
            row.isEdit = true;
        },
        cellMouseLeave(row){
            row.isEdit = false;
        },
        resetXh(list){
            list.forEach((item,index)=>{
                item.xh = index+1
            })
            return list;
        },
        // 添加收款信息
        addSkxx(){
            const obj = {
                xh: this.$refs.skxxTable.tabledata.length+1,
                isEdit: false,
                id: guid(),
                skzh: ''
            }
            this.$refs.skxxTable.tabledata.push(obj)
        },
        // 删除收款信息
        removeSkxx(item){
            const data = this.$refs.skxxTable.tabledata;
            if(data.length>1){
                const index = data.map((item)=>{return item.id}).indexOf(item.id)
                data.splice(index,1)
                this.$refs.skxxTable.tabledata = this.resetXh(data)
            }else{
                this.tableListSkxx.forEach((item)=>{
                    this.$set(this.$refs.skxxTable.tabledata[0],item.prop,"")
                })
                this.$set(this.$refs.skxxTable.tabledata[0],"xh",1)
                this.$set(this.$refs.skxxTable.tabledata[0],"isEdit",false)
                this.$set(this.$refs.skxxTable.tabledata[0],"id",guid())
            }
        },
        // 银行账户更多
        moreAccount(item,type){
            this.accountType = type;
            this.selectionRow = {};
            this.skxxTableRow = {...item};
            this.accountShow = true;
            if(this.accountType=='skzh'){
                moreAccountCredited().then((res)=>{
                    this.$nextTick(()=>{
                        this.$refs.yhzhTable.tabledata = res.data;
                    })
                })
            }else{
                getPaymentTerm().then((res)=>{
                    this.$nextTick(()=>{
                        this.$refs.yhzhTable.tabledata = res.data;
                    })
                })
            }
            
        },
        changeSelect(){
            this.$nextTick(()=>{
                this.$forceUpdate();
            })
        },
        selectedRow(row){
            this.selectionRow = row;
        },
        saveYhzh(){
            if(this.accountType=='skzh' && !this.selectionRow.zhbm){
                return this.bwWarnMsg('请选择银行帐号')
            }
            if(this.accountType=='skfs' && !this.selectionRow.jsfsmc){
                return this.bwWarnMsg('请选择支付方式')
            }
            const index = this.$refs.skxxTable.tabledata.map((item)=>{return item.zhbm}).indexOf(this.skxxTableRow.zhbm)
            if(this.accountType=='skzh'){
                this.$set(this.$refs.skxxTable.tabledata[index],'skzh',this.selectionRow.zhbm);
            }else{
                this.$set(this.$refs.skxxTable.tabledata[index],'skfs',this.selectionRow.jsfsmc);
            }
            this.accountShow = false;
        },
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