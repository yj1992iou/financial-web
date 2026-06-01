<template>
    <div>
        <div class="white-box">
            <div class="d-flex jc-end">
                <el-button type="primary" size="mini" @click="save">保存</el-button>
                <!-- <el-button type="default" size="mini" @click="saveOrAdd">保存并新增</el-button> -->
            </div>
        </div>
        <!-- 基本信息收缩栏 -->
        <div class="collapse white-box mt-10">
            <p class="collapse-title">
                <span :class="collapseActive?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseActive=!collapseActive"></span>
                <span @click="collapseActive=!collapseActive">基本信息</span>
            </p>
            <div v-show="collapseActive">
                <bw-form ref="formlist" :cols="cols" :labelWidth="100" :model="baseInfo">
                    <template #storeGroup>
                        <el-select v-model="baseInfo.storeGroup" placeholder="" class="select-custom">
                            <el-option disabled class="select-th" value="" lable="">
                                <p>编码</p>
                                <p>名称</p>
                            </el-option>
                            <div style="min-height: 140px;">
                                <el-option v-for="item in filterList.storeGroup" :label="item.text" :value="item.value"  class="select-td">
                                    <p>{{item.value}}</p>
                                    <p>{{item.text}}</p>
                                </el-option>
                            </div>
                            <el-option disabled class="select-btn" value="" lable="">
                                <p @click="addStoreGroup">新增</p>
                            </el-option>
                        </el-select>
                    </template>
                    <template #correspondingRepository>
                        <el-select v-model="baseInfo.correspondingRepository" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                            <el-option disabled class="select-th" value="" lable="">
                                <p>仓库编码</p>
                                <p>仓库名称</p>
                            </el-option>
                            <div style="min-height: 140px;">
                                <el-option v-for="item in filterList.warehouse" :label="item.text"
                                :value="item.value"  class="select-td">
                                    <p>{{item.value}}</p>
                                    <p>{{item.text}}</p>
                                </el-option>
                            </div>
                            <el-option disabled class="select-btn" value="" lable="">
                                <p @click="addWarehouse">新增</p>
                            </el-option>
                        </el-select>
                        <span class="moreIcon">...</span>
                    </template>
                    <template #affiliatedStore>
                        <el-select v-model="baseInfo.affiliatedStore" placeholder="" class="select-custom" style="width: calc(100% - 24px);">
                            <el-option disabled class="select-th" value="" lable="">
                                <p>编码</p>
                                <p>名称</p>
                            </el-option>
                            <div style="min-height: 140px;">
                                <el-option v-for="item in filterList.department" :label="item.text" :value="item.value"  class="select-td">
                                    <p>{{item.value}}</p>
                                    <p>{{item.text}}</p>
                                </el-option>
                            </div>
                        </el-select>
                        <span class="moreIcon" @click="departmentMore('jbxx')">...</span>
                    </template>
                </bw-form>
            </div>
            <bw-form ref="xzqhFormlist" :cols="addressCols" :labelWidth="100" :model="baseInfo">
                <template #administrativeDivision>
                    <el-cascader v-model="baseInfo.administrativeDivision" :options="areaJson" :props="props"></el-cascader>
                </template>
            </bw-form>
            <div>
                <div id="main" style="width: 100%;height: 370px;"></div>
            </div>
        </div>
        <!-- 门店组别新增 -->
        <bw-popup :show.sync="storeGroupShow" title="门店组别" :width="30" :showBtn="false">
            <bw-form ref="mdzbFormlist" :cols="colsMd" :labelWidth="100" :model="storeGroupModel">
                <template #sjzb>
                    <el-select v-model="storeGroupModel.sjzb" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th" value="" lable="">
                            <p>编码</p>
                            <p>名称</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.storeGroup" :label="item.text" :value="item.value"  class="select-td">
                                <p>{{item.value}}</p>
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                    </el-select>
                    <span class="moreIcon" @click="showStoreGroup()">...</span>
                </template>
            </bw-form>
            <div class="d-flex jc-end mt-16">
                <el-button type="primary" size="mini" @click="saveStoreGroup">保存</el-button>
                <!-- <el-button type="default" size="mini">保存并新增</el-button> -->
                <el-button type="default" size="mini" @click="storeGroupShow=false">取消</el-button>
            </div>
        </bw-popup>
        <!-- 门店组别更多 -->
        <bw-popup :show.sync="storeGroupMoreShow" title="门店组别" :width="60" :showBtn="false">
            <pro-table :columns="tableListMd" id="mdbm" @selectedRow="selectedRow" :onlySelect="true" ref="mdTable" :ischeck="false" :isindex="false" :height="360" :ispagination="false">
                <template #sfyz>
                    <span class="el-icon-check" style="color: aquamarine;font-weight: bold;"></span>
                </template>
            </pro-table>
            <div class="d-flex jc-end mt-16">
                <el-button type="primary" size="mini" @click="saveStoreGroupMore">保存</el-button>
                <el-button type="default" size="mini" @click="storeGroupMoreShow=false">取消</el-button>
            </div>
        </bw-popup>
        <!-- 对应仓库新增 -->
        <bw-popup :show.sync="warehouseShow" title="仓库" :width="60" :showBtn="false">
            <bw-form ref="ckFormlist" :cols="warehouseCols" :labelWidth="120" :model="warehouseModel">
                <template #ckfl>
                    <el-select v-model="warehouseModel.ckfl" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th" value="" lable="">
                            <p>编码</p>
                            <p>名称</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.warehouseClassification" :label="item.text" :value="item.value"  class="select-td">
                                <p>{{item.value}}</p>
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                        <el-option disabled class="select-btn" value="" lable="">
                            <p @click="addCkfl()">新增</p>
                        </el-option>
                    </el-select>
                    <span class="moreIcon" @click="moreCkfl()">...</span>
                </template>
                <template #yxfkc>
                    <el-tooltip class="item" effect="dark" content="开启后，商品允许负库存出库" placement="top-start">
                        <span class="el-icon-warning-outline"></span>
                    </el-tooltip>
                    <el-switch v-model="warehouseModel.yxfkc" active-value="1" inactive-value="0" active-color="#13ce66" inactive-color="#ccc"></el-switch>
                </template>
                <template #qycwgl>
                    <el-tooltip class="item" effect="dark" content="开启后，商品在此仓库的出/入需要录入仓位" placement="top-start">
                        <span class="el-icon-warning-outline"></span>
                    </el-tooltip>
                    <el-switch v-model="warehouseModel.qycwgl" active-value="1" inactive-value="0" active-color="#13ce66" inactive-color="#ccc"></el-switch>
                </template>
                <template #cg>
                    <el-select v-model="warehouseModel.cg" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th"  value="" lable="">
                            <p>职员编码</p>
                            <p>职员名称</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.staff" :label="item.text" :value="item.value"  class="select-td">
                                <p>{{item.value}}</p>
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                        <el-option disabled class="select-btn"  value="" lable="">
                            <p @click="addStaff()">新增</p>
                        </el-option>
                    </el-select>
                    <span class="moreIcon" @click="moreStaff()">...</span>
                </template>
                <template #xzqh>
                    <el-cascader v-model="warehouseModel.xzqh" :options="areaJson" :props="props"></el-cascader>
                </template>
            </bw-form>
            <div class="d-flex jc-end mt-16">
                <el-button type="primary" size="mini" @click="saveWarehouse">保存</el-button>
                <!-- <el-button type="default" size="mini" @click="saveWarehouse">保存并新增</el-button> -->
                <el-button type="default" size="mini" @click="warehouseShow=false">取消</el-button>
            </div>
        </bw-popup>
        <!-- 仓库分类新增 -->
        <bw-popup :show.sync="ckflShow" title="仓库分类" :width="30" :showBtn="false">
            <bw-form ref="formlistCkfl" :cols="colsCkfl" :labelWidth="100" :model="ckflModel">
                <template #sjfl>
                    <el-select v-model="ckflModel.sjfl" placeholder="" style="width: calc(100% - 24px);" class="select-custom">
                        <el-option disabled class="select-th" value="" lable="">
                            <p>编码</p>
                            <p>名称</p>
                        </el-option>
                        <div style="min-height: 140px;">
                            <el-option v-for="item in filterList.warehouseClassification" :label="item.text" :value="item.value"  class="select-td">
                                <p>{{item.value}}</p>
                                <p>{{item.text}}</p>
                            </el-option>
                        </div>
                    </el-select>
                    <span class="moreIcon" @click="moreCkfl()">...</span>
                </template>
            </bw-form>
            <div class="d-flex jc-end mt-16">
                <el-button type="primary" size="mini" @click="saveCkfl">保存</el-button>
                <el-button type="default" size="mini" @click="ckflShow=false">取消</el-button>
            </div>
        </bw-popup>
        <!-- 仓库分类更多 -->
        <bw-popup :show.sync="ckflMoreShow" title="仓库分类" :width="60" :showBtn="false">
            <pro-table :columns="tableListCkfl" id="bm" @selectedRow="selectedRow" :onlySelect="true" ref="ckflTable" :ischeck="false" :isindex="false" :height="300" :ispagination="false">
            </pro-table>
            <div class="d-flex jc-end mt-16">
                <el-button type="primary" size="mini" @click="saveCkflMore">保存</el-button>
                <el-button type="default" size="mini" @click="ckflMoreShow=false">取消</el-button>
            </div>
        </bw-popup>
        <!-- 仓管新增 -->
        <bw-popup :show.sync="cgShow" title="职员" :width="50" :showBtn="false">
           <!-- 基本信息收缩栏 -->
            <div class="popup-box">
                <div class="collapse white-box mt-10">
                    <p class="collapse-title">
                        <span :class="collapseCgActive?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseCgActive=!collapseCgActive"></span>
                        <span @click="collapseCgActive=!collapseCgActive">基本信息</span>
                    </p>
                    <div v-show="collapseCgActive">
                        <bw-form ref="cgFormlist" :cols="colsCg" :labelWidth="100" :model="cgModel">
                            <template #ssbm>
                                <el-select v-model="cgModel.ssbm" placeholder="" class="select-custom" style="width: calc(100% - 24px);">
                                    <el-option disabled class="select-th" value="" lable="">
                                        <p>编码</p>
                                        <p>名称</p>
                                    </el-option>
                                    <div style="min-height: 140px;">
                                        <el-option v-for="item in filterList.department" :label="item.text" :value="item.value"  class="select-td">
                                            <p>{{item.value}}</p>
                                            <p>{{item.text}}</p>
                                        </el-option>
                                    </div>
                                </el-select>
                                <span class="moreIcon" @click="departmentMore('zy')">...</span>
                            </template>
                            <template #bmfzr>
                                <el-radio-group v-model="cgModel.bmfzr">
                                    <el-radio :label="1">是</el-radio>
                                    <el-radio :label="0">否</el-radio>
                                </el-radio-group>
                            </template>
                            <template #xb>
                                <el-radio-group v-model="cgModel.xb">
                                    <el-radio :label="1">男</el-radio>
                                    <el-radio :label="0">女</el-radio>
                                </el-radio-group>
                            </template>
                        </bw-form>
                    </div>
                </div>
                <div class="collapse white-box mt-10">
                    <p class="collapse-title">
                        <span :class="collapseCxActive?'el-icon-caret-bottom':'el-icon-caret-right'"  @click="collapseCxActive=!collapseCxActive"></span>
                        <span @click="collapseCxActive=!collapseCxActive">设置车销默认值</span>
                    </p>
                    <div v-show="collapseCxActive">
                        <bw-form ref="cxFormlist" :cols="colsCx" :labelWidth="100" :model="cgModel">
                            <template #jszh>
                                <el-select v-model="cgModel.jszh" placeholder="" class="select-custom">
                                    <el-option disabled class="select-th" value="" lable="">
                                        <p>账户编码</p>
                                        <p>账户名称</p>
                                    </el-option>
                                    <div style="min-height: 140px;">
                                        <el-option v-for="item in filterList.accountCredited" :label="item.text" :value="item.value"  class="select-td">
                                            <p>{{item.value}}</p>
                                            <p>{{item.text}}</p>
                                        </el-option>
                                    </div>
                                </el-select>
                            </template>
                            <template #jsfs>
                                <el-select v-model="cgModel.jsfs" placeholder="" class="select-custom">
                                    <el-option disabled class="select-th select-one-th">
                                        <p>结算方式名称</p>
                                    </el-option>
                                    <div style="min-height: 140px;">
                                        <el-option v-for="item in filterList.paymentTerm" :label="item.text" :value="item.value" class="select-td">
                                            <p>{{item.text}}</p>
                                        </el-option>
                                    </div>
                                </el-select>
                            </template>
                        </bw-form>
                    </div>
                </div>
            </div>
            <div class="d-flex jc-end mt-16">
                <el-button type="primary" size="mini" @click="saveStaff">保存</el-button>
                <el-button type="default" size="mini" @click="cgShow=false">取消</el-button>
            </div>
        </bw-popup>
        <department ref="department" :isAddBtn="false" @selectFn="selectFn"></department>
    </div>
</template>

<script>
import * as echarts from 'echarts'
import { cols, colsMd, tableListMd, warehouseCols, colsCkfl, tableListCkfl, colsCg, colsCx, addressCols} from './config.js'
import { guid } from "@/utils/auth.js"
import { areaJson } from "@/utils/common.js"
import department from "@/views/commonComponent/department/index"
import { addStoreGroup, saveStoreGroup, storeSelectAll, getStoreGroup, addWarehouseClassification, saveWarehouseClassification, queryWarehouseClassification, addStaff, saveStaff, addWarehouse, saveWarehouse, saveStoreInformation, queryStoreByCode, updateStoreInformation } from "@/api/financial/retailData.js"  
import { selectAll } from "@/api/financial/gathering.js"
export default {
    components:{
        department,
    },
    data() {
        return {
            // 基本信息
            collapseActive: true,
            cols,
            baseInfo: {},
            filterList: {},
            areaJson,
            addressCols,
            props: {
                label: "areaName",
                value: "areaName",
                children: "aearList"
            },
            // 门店组别
            colsMd,
            storeGroupShow: false,
            storeGroupModel: {},
            storeGroupMoreShow: false,
            tableListMd,
            selectionRow: {},
            keyWord: "",
            // 对应仓库
            warehouseCols,
            warehouseShow: false,
            warehouseModel: {},
            // 仓库分类新增
            colsCkfl,
            ckflShow: false,
            ckflModel: {},
            ckflMoreShow: false,
            tableListCkfl,
            // 仓管
            cgShow: false,
            collapseCgActive: true,
            collapseCxActive: true,
            colsCg,
            colsCx,
            cgModel: {},
        }
    },
    mounted(){
        if(!this.$route.query.storeCode){
            this.$set(this.baseInfo,'storeType','线下');
            this.$set(this.baseInfo,'businessModel','自营');
        }else{
            this.initData()
        }
        this.getStoreSelectAll();
        this.$nextTick(()=>{
            this.initMap();
        })
    },
    methods:{
        async initData(){
            const res = await queryStoreByCode({storeCode: this.$route.query.storeCode})
            this.baseInfo = {...res.data}
            if(res.data.administrativeDivision){
                this.$set(this.baseInfo,'administrativeDivision',JSON.parse(res.data.administrativeDivision))
            }
        },
        // 门店保存
        async save(){
            await this.$refs.formlist.verify();
            if(this.baseInfo.administrativeDivision){
                this.baseInfo.administrativeDivision = JSON.stringify(this.baseInfo.administrativeDivision)
            }else{
                this.baseInfo.administrativeDivision = JSON.stringify([])
            }
            let res;
            if(!this.$route.query.storeCode){
                res = await saveStoreInformation(this.baseInfo);
            }else{
                res = await updateStoreInformation(this.baseInfo);
            }
            this.bwMsg(res.msg);
        },
        // 门店新增保存
        async saveOrAdd(){
            await this.$refs.formlist.verify()
        },
        initMap(){
            let that = this;
            const map = new BMapGL.Map("main"); // 创建Map实例
            const point = new BMapGL.Point(116.404, 39.915); // 创建点坐标
            map.centerAndZoom(point, 15); // 初始化地图,设置中心点坐标和地图级别
            map.addEventListener('click', (e)=>{
                console.log('点击位置经纬度：' + e.latlng.lng + ',' + e.latlng.lat);
                // 创建地理编码实例, 并配置参数获取乡镇级数据
                var myGeo = new BMapGL.Geocoder({ extensions_town: true });
                // 根据坐标得到地址描述
                myGeo.getLocation(new BMapGL.Point(e.latlng.lng, e.latlng.lat),  function(result) {
                    if (result) {
                        map.clearOverlays(); // 清除所有标记点
                        // 创建新的点标记
                        that.$set(that.baseInfo,'longitude',e.latlng.lng);
                        that.$set(that.baseInfo,'latitude',e.latlng.lat);
                        var marker = new BMapGL.Marker(new BMapGL.Point(e.latlng.lng, e.latlng.lat));
                        // 在地图上添加点标记
                        map.addOverlay(marker);
                        that.$set(that.baseInfo,'detailedAddress', result.address);
                    }
                });
            });
        },
        // 下拉查询
        getStoreSelectAll(){
            storeSelectAll().then((res)=>{
                this.$nextTick(()=>{
                    this.$set(this.filterList, "storeGroup", res.data.storeGroup);
                    this.$set(this.filterList, "staff", res.data.staff);
                    this.$set(this.filterList, "warehouseClassification", res.data.warehouseClassification);
                    this.$set(this.filterList, "warehouse", res.data.warehouse);
                    this.$set(this.filterList, "department", res.data.department);
                })
            })
        },
        // 新增门店组别
        async addStoreGroup(){
            const res = await addStoreGroup();
            this.storeGroupShow = true;
            this.storeGroupModel = {...res.data};
        },
        // 门店组别更多
        showStoreGroup(){
            this.keyWord = ""
            this.selectionRow = {}
            this.storeGroupMoreShow = true;
            this.getStoreGroup();
        },
        getStoreGroup(){
            getStoreGroup({keyWord: this.keyWord}).then((res)=>{
                this.$nextTick(()=>{
                    this.$refs.mdTable.tabledata = res.data;
                })
            })
            
        },
        selectedRow(row){
            this.selectionRow = row;
        },
        saveStoreGroupMore(){
            if(!this.selectionRow.mdbm){
                return this.bwWarnMsg("请选择门店")
            }
            this.$set(this.storeGroupModel,"sjzb",this.selectionRow.mdbm)
            this.storeGroupMoreShow = false;
        },
        async saveStoreGroup(){
            await this.$refs.mdzbFormlist.verify();
            const res = await saveStoreGroup(this.storeGroupModel);
            this.bwMsg(res.msg);
            this.getStoreSelectAll();
            this.storeGroupShow = false;
        },
        // 对应仓库-新增
        addWarehouse(){
            addWarehouse().then((res)=>{
                this.warehouseShow = true;
                this.warehouseModel = {...res.data};
            })
            
        },
        // 对应仓库-新增保存
        async saveWarehouse(){
            await this.$refs.ckFormlist.verify()
            let xzqh = ""
            if(this.warehouseModel.xzqh){
                xzqh=JSON.stringify(this.warehouseModel.xzqh)
            }
            saveWarehouse({...this.warehouseModel,xzqh: xzqh || JSON.stringify(xzqh)}).then((res)=>{
                this.bwMsg(res.msg)
                this.warehouseShow = false;
                this.getStoreSelectAll();
            })
        },
        // 仓库分类-点击新增
        addCkfl(){
            addWarehouseClassification({}).then((res)=>{
                this.ckflModel = {...res.data};
                this.ckflShow = true;
            })
        },
        // 仓库分类-新增保存
        async saveCkfl(){
            await this.$refs.formlistCkfl.verify();
            saveWarehouseClassification({...this.ckflModel}).then((res)=>{
                this.ckflShow = false;
                this.bwMsg(res.msg);
                this.getStoreSelectAll();
            })
        },
        // 仓库分类-更多
        moreCkfl(){
            this.selectionRow = {};
            this.ckflMoreShow = true;
            queryWarehouseClassification({keyWord:""}).then((res)=>{
                this.$nextTick(()=>{
                    this.$refs.ckflTable.tabledata = res.data;
                })
            })
            
        },
        // 仓库分类-更多-保存
        saveCkflMore(){
            if(!this.selectionRow.bm){
                return this.bwWarnMsg("请选择仓库分类")
            }
            this.$set(this.warehouseModel,"ckfl", this.selectionRow.bm);
            this.ckflMoreShow = false;
        },
        // 仓管弹窗下拉
        getSelectList(){
            selectAll().then((res)=>{
                this.$set(this.filterList,'customer',res.data.customer);
                this.$set(this.filterList,'department', res.data.department);
                this.$set(this.filterList,'paymentTerm', res.data.paymentTerm);
                this.$set(this.filterList,'accountCredited', res.data.accountCredited);
            })
        },
        // 仓管-新增
        addStaff(){
            addStaff().then((res)=>{
                this.cgShow = true;
                this.cgModel = {...res.data};
            })
        },
        // 仓管-新增保存
        async saveStaff(){
            await this.$refs.cgFormlist.verify();
            const res = await saveStaff(this.cgModel);
            this.bwMsg(res.msg);
            this.cgShow = false;
            this.getStoreSelectAll();
        },
        // 仓管-更多
        moreStaff(){

        },
        // 仓管-职员新增-部门更多
        departmentMore(type){
            this.clickType = type
            this.$refs.department.showMoreBm();
        },

        // 部门弹窗选择后回调
        selectFn(row){
            if(this.clickType=="jbxx"){
                this.$set(this.baseInfo, "ssbm",row.departmentCode)
            }else{
                this.$set(this.cgModel, "ssbm",row.departmentCode)
            }
        },
    }
}
</script>
<style lang="scss" scoped>

</style>