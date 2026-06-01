<template>
    <div style="height: 100%;">
        <div class="white-box d-flex jc-between">
            <div class="d-flex jc-start" style="position: relative;">
                <template v-for="(item,index) in tabLists">
                    <span @click="scrollToElement(item.id);activeTab = item.name" :class="activeTab==item.name?'activeTabs':''">{{ item.name}}</span>
                    <span class="anchor-line" v-if="index!=tabLists.length-1"></span>
                </template>
            </div>
            <div class="">
                <el-button type="primary" size="mini" @click="save">保存</el-button>
                <el-button type="default" size="mini" @click="saveAndAdd">保存并新增</el-button>
            </div>
        </div>
        <div id="content-scroll">
            <!-- 基本信息收缩栏 -->
            <bw-collapse :collapseActive="collapseActiveJbxx" :collapseTitle="'基本信息'" id="jbxxId" ref="jbxxId">
                <template #collapseSlot>
                    <bw-form ref="formlist" :cols="jbxxCols" :labelWidth="100" :model="baseInfo">
                        <template #splb>
                            <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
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
                                    <p  @click="splbAdd">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                        <template #spbq>
                            <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                <el-option disabled class="select-th select-one-th" value="" lable="">
                                    <p>标签名称</p>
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
                        <template #gys>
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
                                    <p @click="commonAdd("供应商")">新增</p>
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
                        <template #zrgcs>
                            <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                <el-option disabled class="select-th" value="" lable="">
                                    <p>责任工程师编码</p>
                                    <p>责任工程师名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td">
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p @click="commnAdd('责任工程师')">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                    </bw-form>
                </template>
            </bw-collapse>
            <!-- 商品特性收缩栏 -->
            <bw-collapse :collapseActive="collapseActiveSptx" :collapseTitle="'商品特性'" id="sptxId" ref="sptxId">
                <template #collapseSlot>
                     <bw-form ref="sptxFormlist" :cols="sptxCols" :labelWidth="120" :model="baseInfo">
                        <template v-for="item in customList">
                            <template :slot="item">
                                <el-switch v-model="baseInfo[item]" active-color="#434cd1" inactive-color="#ccc"></el-switch>
                            </template>
                        </template>
                    </bw-form>
                </template>
            </bw-collapse>
            <!-- 商品条码收缩栏 -->
             <bw-collapse :collapseActive="collapseActiveSptm" :collapseTitle="'商品条码'" id="sptmId" ref="sptmId">
                <template #collapseTitleSlot>
                    <el-button type="default" size="mini" style="margin: -2px 0 0 20px;">自动生成条码</el-button>
                    <el-button type="default" size="mini" style="margin: -2px 0 0 10px;">清空</el-button>
                    <el-button type="default" size="mini" style="margin: -2px 0 0 10px;">批量删除</el-button>
                </template>
                <template #collapseSlot>
                    <bw-table :cols="sptmTableList" :serial="false"  ref="table" :pageSize="15" url="" :selectEcho="true"></bw-table>
                </template>
            </bw-collapse>
            <!-- 价格设置收缩栏 -->
             <bw-collapse :collapseActive="collapseActiveJgsz" :collapseTitle="'价格设置'" id="jgszId" ref="jgszId">
                <template #collapseSlot>
                    <bw-table :cols="jgszTableList" :serial="false" :select="false" ref="table" :pageSize="15" url="" :selectEcho="true"></bw-table>
                </template>
            </bw-collapse>
            <!-- 库存预警收缩栏 -->
             <bw-collapse :collapseActive="collapseActiveKcyj" :collapseTitle="'库存预警'" id="jgszId" ref="jgszId">
                <template #collapseTitleSlot>
                     <el-radio-group v-model="kcyjRadio" style="margin-left: 20px;">
                        <el-radio :label="1">统一管理库存</el-radio>
                        <el-radio :label="2">分仓管理库存</el-radio>
                    </el-radio-group>
                </template>
                <template #collapseSlot>
                    <bw-form ref="formlist" :cols="kcyjCols" v-if="kcyjRadio==1" :labelWidth="100" :model="baseInfo">
                    </bw-form>
                    <bw-table v-else :cols="kcyjTableList" :serial="false" :select="false" ref="table" :pageSize="15" url="" :selectEcho="true"></bw-table>
                </template>
            </bw-collapse>
            <!-- 生产信息收缩栏 -->
            <bw-collapse :collapseActive="collapseActiveScxx" :collapseTitle="'生产信息'" id="scxxId" ref="scxxId">
                <template #collapseSlot>
                     <bw-form ref="formlist" :cols="scxxCols" :labelWidth="180" :model="baseInfo">
                        <template #mrsccj>
                            <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                <el-option disabled class="select-th" value="" lable="">
                                    <p>部门编码</p>
                                    <p>部门名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td">
                                        <p>{{item.value}}</p>
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p  @click="commonAdd('默认生产车间')">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                        <template #jhy>
                            <el-select v-model="baseInfo.spbq" placeholder="" class="select-custom">
                                <el-option disabled class="select-th" value="" lable="">
                                    <p>职员编码</p>
                                    <p>职员名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td">
                                        <p>{{item.value}}</p>
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p @click="jhyAdd()">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                        <template #checkCustom>
                            <el-checkbox style="margin-left: -160px;" v-model="baseInfo.checkCustom1" label="投料自动取整"></el-checkbox>
                            <el-checkbox v-model="baseInfo.checkCustom2" label="关键件"></el-checkbox>
                            <el-checkbox v-model="baseInfo.checkCustom3" label="倒冲仓库"></el-checkbox>
                        </template>
                    </bw-form>
                </template>
            </bw-collapse>
            <!-- 财务信息收缩栏 -->
            <bw-collapse :collapseActive="collapseActiveCwxx" :collapseTitle="'财务信息'" id="cwxxId" ref="cwxxId">
                <template #collapseSlot>
                    <bw-form ref="formlist" :cols="cwxxCols" :labelWidth="140" :model="baseInfo">
                    </bw-form>
                </template>
            </bw-collapse>
            <!-- 其他信息收缩栏 -->
            <bw-collapse :collapseActive="collapseActiveQtxx" :collapseTitle="'其他信息'" id="qtxxId" ref="qtxxId">
                <template #collapseSlot>
                     <bw-form ref="formlist" :cols="qtxxCols" :labelWidth="160" :model="baseInfo">
                        <template #mrck>
                            <el-select v-model="baseInfo.mrck" placeholder="" class="select-custom">
                                <el-option disabled class="select-th" value="" lable="">
                                    <p>职员编码</p>
                                    <p>职员名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td">
                                        <p>{{item.value}}</p>
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p @click="mrckMore">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                        <template #mrgys>
                            <el-select v-model="baseInfo.mrck" placeholder="" class="select-custom">
                                <el-option disabled class="select-th" value="" lable="">
                                    <p>职员编码</p>
                                    <p>职员名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td">
                                        <p>{{item.value}}</p>
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p @click="mrgysMore">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                        <template #cgy>
                            <el-select v-model="baseInfo.cgy" placeholder="" class="select-custom">
                                <el-option disabled class="select-th" value="" lable="">
                                    <p>职员编码</p>
                                    <p>职员名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td">
                                        <p>{{item.value}}</p>
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                                <el-option disabled class="select-btn" value="" lable="">
                                    <p @click="jhyAdd()">新增</p>
                                </el-option>
                            </el-select>
                        </template>
                        <template #zldw>
                            <el-select v-model="baseInfo.cgy" placeholder="" class="select-custom">
                                <el-option disabled class="select-th select-one-th" value="" lable="">
                                    <p>单位名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td select-one-td">
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                            </el-select>
                        </template>
                        <template #tjdw>
                            <el-select v-model="baseInfo.cgy" placeholder="" class="select-custom">
                                <el-option disabled class="select-th select-one-th" value="" lable="">
                                    <p>单位名称</p>
                                </el-option>
                                <div style="min-height: 140px;">
                                    <el-option v-for="item in filterList.warehouse" :label="item.label"
                                    :value="item.value"  class="select-td select-one-td">
                                        <p>{{item.text}}</p>
                                    </el-option>
                                </div>
                            </el-select>
                        </template>
                    </bw-form>
                </template>
            </bw-collapse>
            <!-- 图片附件收缩栏 -->
            <bw-collapse :collapseActive="collapseActiveTpfj" :collapseTitle="'图片附件'" id="sptxId" ref="sptxId">
                <template #collapseTitleSlot>
                    <span style="margin-left: 20px;color: #ccc;">支持.png，.jpg，.jpeg， .gif的图片类型，最多上传10张，建议单张图片不超过5M</span>
                </template>
                <template #collapseSlot>
                     <div style="padding-left: 20px;">
                        <el-upload
                            class="avatar-uploader"
                            action="https://jsonplaceholder.typicode.com/posts/"
                            :show-file-list="false"
                            :on-success="handleAvatarSuccess"
                            :before-upload="beforeAvatarUpload">
                            <img v-if="imageUrl" :src="imageUrl" class="avatar">
                            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                        </el-upload>
                        <p class="d-flex jc-start" style="margin: 20px 0">
                            <label for="">附件：</label>
                            <bw-upload v-model="baseInfo.files"></bw-upload>
                        </p>
                        <el-upload class="upload-demo" drag action="https://jsonplaceholder.typicode.com/posts/" style="width: 100%;">
                            <i class="el-icon-upload"></i>
                            <div class="el-upload__text">点击或拖拽上传</em></div>
                        </el-upload>
                    </div>
                </template>
            </bw-collapse>
        </div>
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
                    <el-button type="primary" size="mini" @click="productCategorySave">保存</el-button>
                    <el-button size="mini" @click="productCategoryShow = false">取消</el-button>
                </div>
            </template>
        </bw-popup>

        <!-- 公共弹窗 -->
        <bw-popup :show.sync="commonShow" :width="40" :title="commonTitle" :showFooter="true">
            <template #customize>
                <bw-form ref="commonForm" :cols="commonCols" :labelWidth="120" :model="commonModel"></bw-form>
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
import { jbxxCols, splbCols, sptysxCols, spbqCols,spppCols,jldwCols,mrsccjCols, gysCols, sptxCols, sptmTableList, jgszTableList, kcyjTableList ,kcyjCols,scxxCols,cwxxCols,qtxxCols } from './config.js'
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
            tabLists: [
                { name: "基本信息", id: 'jbxxId' },
                { name: "商品特性", id: 'sptxId' },
                { name: "商品条码", id: 'sptmId' },
                { name: "价格设置", id: 'jgszId' },
                { name: "库存预警", id: 'kcyjId' },
                { name: "生产信息", id: 'scxxId' },
                { name: "财务信息", id: 'cwxxId' },
                { name: "其他信息", id: 'qtxxId' },
                { name: "图片附件", id: 'tpfjId' },
            ],
            activeTab: "基本信息",
            // 基本信息
            collapseActiveJbxx: true,
            collapseActive: true,
            jbxxCols,
            splbCols,
            sptysxCols,
            productCategoryShow: false,
            splbModel: {},
            collapseActiveSptysx: true,
            isSetSptysx: false,
            // 商品特性
            sptxCols,
            customList: ['qycg','xlhgl','pcgl','kxs','kcg','kstdx','kwzj','kwzuj','kww','kzz','bzqgl','fzsxgl'],
            collapseActiveSptx: true,
            // 商品条码
            collapseActiveSptm: true,
            sptmTableList,
            // 价格设置
            jgszTableList,
            collapseActiveJgsz: true,
            //库存预警
            kcyjRadio: 1,
            kcyjTableList,
            kcyjCols,
            collapseActiveKcyj: true,
            // 生产信息
            scxxCols,
            collapseActiveScxx: true,
            // 财务信息
            cwxxCols,
            collapseActiveCwxx: true,
            // 其他信息
            qtxxCols,
            collapseActiveQtxx: true,
            // 图片附件
            collapseActiveTpfj: true,
            baseInfo: {},
            filterList: {},
            // 公共弹窗
            commonShow: false,
            commonTitle: false,
            commonCols: [],
            commonModel:{},
            spbqCols,
            spppCols,
            jldwCols,
            mrsccjCols,
            gysCols,
            imageUrl: "",
        }
    },
    mounted(){
        var div = document.getElementById('content-scroll');
        let that = this;
        div.addEventListener('scroll', (e)=> {
            this.tabLists.forEach((item)=>{
                let doc = document.getElementById(item.id).getBoundingClientRect()
                console.log(doc)
            })
        });
    },
    methods:{
        save(){

        },
        saveAndAdd(){

        },
        //基本信息
        // 商品类别新增
        splbAdd(){
            this.productCategoryShow = true;
            this.collapseActiveSptysx = true;
            this.isSetSptysx = false;
            this.isSetSptysxChange();
        },
        productCategorySave(){
            this.productCategoryShow = false;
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
                case "供应商":
                case "责任工程师":
                    this.commonCols = this.gysCols;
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
        },
        // 生产信息
        jhyAdd(){
            this.$refs.warehouse.addStaff();
        },
    },
}
</script>
<style lang="scss" scoped>
:v-deep{
    .avatar-uploader .el-upload {
        border: 1px dashed #d9d9d9;
        border-radius: 6px;
        cursor: pointer;
        position: relative;
        overflow: hidden;
    }
}
  .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    line-height: 178px;
    text-align: center;
    border: 1px dashed #d9d9d9;
  }
  .avatar {
    width: 178px;
    height: 178px;
    display: block;
  }
  .activeTabs{
    color: #409EFF;
  }
  #content-scroll{
    max-height: calc(100% - 60px);
    overflow-y: auto;
  }
</style>