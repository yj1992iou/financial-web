<template>
  <x-page>
    <x-row justify="start" :gutter="0" style="background: #F2F2F2;padding-top: 10px;padding-bottom: 10px;padding-left: 40px;padding-right: 20px;margin-left: 20px;margin-right: 20px;margin-top: 10px;" :flex="true" align="middle">
      <x-col :span="12" :offset="0" :push="0" :pull="0" style="">
        <x-label text="选择轮播图：" tag="span"></x-label>
        <x-select v-model="selectedRotationCode" @change="e => XSelect_lvL_change({}, e)" :collapseTags="true" :group="false" :options="XSelect_lvL_OptionsList" maxWidth="100%" :optionFilterRule="XSelect_lvL_OptionFilterRule" vmLabelField="name" vmValueField="rotationCode" dataSource="vm" size="small" vmName="rotationList" :selectFirstItem="true" name="rotationSelect" ref='rotationSelect'></x-select>
      </x-col>
      <x-col :span="12" :offset="0" :push="0" :pull="0" style="" :flex="true" justify="end" align="middle">
        <x-button @click="e => XButton_zWz_click({}, e)" text="添加" size="small" shape="square" iconAlign="left" type="primary"></x-button>
        <x-button @click="e => XButton_fRn_click({}, e)" text="删除" size="small" shape="square" iconAlign="left" type="danger"></x-button>
      </x-col>
    </x-row>
    <x-row justify="start" :gutter="0" style="margin-top: 10px;margin-bottom: 10px;padding-left: 60px;">
      <x-label text="轮播图编码：" tag="span" style="font-weight: bold;font-size: 15px;"></x-label>
      <x-label :text="selectedRotationCode" tag="span" style="font-size: 16px;font-weight: bold;"></x-label>
    </x-row>
    <x-row justify="start" :gutter="0" style="background: #F2F2F2;margin-left: 20px;margin-right: 20px;">
      <x-row justify="start" :gutter="0">
        <x-row justify="start" :gutter="0" style="background: #FFFFFF;margin-left: 20px;margin-right: 20px;margin-top: 10px;margin-bottom: 10px;border: 1px solid #EBEEF5;">
          <x-row justify="center" :gutter="0" :flex="true" align="middle" style="margin-top: 10px;margin-bottom: 10px;margin-left: 20px;margin-right: 20px;">
            <x-col :span="12" :offset="0" :push="0" :pull="0" style="">
              <x-label text="图片管理" tag="span"></x-label>
            </x-col>
            <x-col :span="12" :offset="0" :push="0" :pull="0" style="" :flex="true" justify="end" align="middle">
              <x-button @click="e => XButton_dCk_click({}, e)" text="添加图片" size="small" shape="square" iconAlign="left" type="primary"></x-button>
            </x-col>
          </x-row>
          <x-row justify="center" :gutter="0" :flex="true" align="middle" style="margin-top: 10px;margin-bottom: 10px;margin-left: 20px;margin-right: 20px;">
            <x-table v-model="pictureList" :filterRule="{model:{rotationManage:{rotationCode:selectedRotationCode}}}" :orderRule="XTable_knZ_OrderRuleList" :autoload="true" :lazy="false" :tree="false" :treeProps="XTable_knZ_TreeProps" :value="XTable_knZ_ValueList" :border="true" pagingAlign="right" :fit="true" :showHeader="true" rowKey="id" :paging="true" :sortRule="XTable_knZ_SortRuleList" :pageNumber="XTable_knZ_PageNumber" paginationLayout="total, sizes, prev, pager, next, jumper" :pageSizes="XTable_knZ_PageSizesList" vmName="pictureList" name="pictureTable" ref='pictureTable'>
              <x-table-column prop="order" label="序号" :showContentSlot="false" :showHeaderSlot="false" headerAlign="center" align="center" :width="50"></x-table-column>
              <x-table-column prop="XTableColumn_JtB" label="新增列" :showContentSlot="true" :showHeaderSlot="true" headerAlign="center" align="center" :sortable="false" :resizable="true" :width="100">
                <template #header="$scope">
                  <x-table-column-header prop="" label="新增列" :showHeaderSlot="false" :showContentSlot="false" headerAlign="center" align="center">
                    <x-label text="缩略图" tag="span"></x-label>
                  </x-table-column-header>
                </template>
                <template #default="$scope">
                  <x-table-column-content>
                    <x-row justify="center" :gutter="0" :flex="true" align="middle" style="width: 80px;height: 80px;">
                      <x-image :src="'/rotation/view/'+$scope.row.attachmenId" fit="contain" style="display: block;" :preview="true" staticResources="innerSrc"></x-image>
                    </x-row>
                  </x-table-column-content>
                </template>
              </x-table-column>
              <x-table-column prop="title" label="标题" :showContentSlot="false" :showHeaderSlot="false" headerAlign="center" align="center" :sortable="false" :resizable="true" :width="300"></x-table-column>
              <x-table-column prop="openType" label="打开方式" :showContentSlot="false" :showHeaderSlot="false" headerAlign="center" align="center" dictName="openType" :width="150"></x-table-column>
              <x-table-column prop="url" label="打开页面链接" :showContentSlot="true" :showHeaderSlot="false" headerAlign="center" align="center" :sortable="false" :resizable="true" :width="400">
                <template #default="$scope">
                  <x-table-column-content>
                    <x-link :text="$scope.row.url" type="primary" iconAlign="left"></x-link>
                  </x-table-column-content>
                </template>
              </x-table-column>
              <x-table-column prop="state" label="启用状态" :showContentSlot="true" :showHeaderSlot="false" headerAlign="center" align="center" :sortable="false" :resizable="true">
                <template #default="$scope">
                  <x-table-column-content>
                    <x-switch v-model="$scope.row.state" @change="e => XSwitch_EAH_change($scope, e)" maxWidth="100%" label="开关" :value="false" :disabled="false"></x-switch>
                  </x-table-column-content>
                </template>
              </x-table-column>
              <x-table-column prop="XTableColumn_KCb" label="操作" :showContentSlot="true" :showHeaderSlot="false" headerAlign="center" align="center" :sortable="false" :resizable="true" :width="200">
                <template #default="$scope">
                  <x-table-column-content>
                    <x-button @click="e => XButton_xuw_click($scope, e)" text="编辑" size="small" shape="square" iconAlign="left" type="text"></x-button>
                    <x-button @click="e => XButton_IsA_click($scope, e)" text="删除" size="small" shape="square" iconAlign="left" type="text" style="color: #DE2D2D;"></x-button>
                    <x-button :disabled="$scope.row.order == 1" @click="e => XButton_cuY_click($scope, e)" text="上移" size="small" shape="square" iconAlign="left" type="text"></x-button>
                    <x-button :disabled="$scope.row.order == 1" @click="e => XButton_BkH_click($scope, e)" text="下移" size="small" shape="square" iconAlign="left" type="text"></x-button>
                  </x-table-column-content>
                </template>
              </x-table-column>
            </x-table>
          </x-row>
        </x-row>
      </x-row>
    </x-row>
    <x-dialog v-model="addRotationDialogFlag" title="添加轮播图" :modal="true" :showClose="true" :lockScroll="true">
      <x-row justify="start" :gutter="0">
        <x-form v-model="rotationManageForm" :value="XForm_Qav_Value" labelPosition="right" size="medium" traTextStatus="inp" vmName="rotationManageForm" :rules="XForm_Qav_RulesList" name="rotationForm" ref='rotationForm'>
          <x-form-item size="" label="编码" style="width: calc(50% - 10px)" prop="rotationCode">
            <x-input v-model="rotationManageForm.rotationCode" type="text" label="输入框" iconAlign="right" maxWidth="100%" size="small" :float="XInput_FRk_Float"></x-input>
          </x-form-item>
          <x-form-item size="" label="名称" style="width: calc(50% - 10px)" prop="name">
            <x-input v-model="rotationManageForm.name" type="text" label="输入框" iconAlign="right" maxWidth="100%" size="small"></x-input>
          </x-form-item>
        </x-form>
      </x-row>
      <x-row justify="center" :gutter="0" :flex="true" align="middle">
        <x-button @click="e => XButton_BZN_click({}, e)" text="确认" size="small" shape="square" iconAlign="left" type="primary"></x-button>
        <x-button @click="e => XButton_ura_click({}, e)" text="取消" size="small" shape="square" iconAlign="left"></x-button>
      </x-row>
    </x-dialog>
    <x-dialog v-model="pictureDialogFlag" title="添加/编辑图片" :modal="true" :showClose="true" :lockScroll="true">
      <x-row justify="start" :gutter="0">
        <x-form v-model="pictureForm" :value="XForm_OyR_Value" labelPosition="right" size="medium" traTextStatus="inp" vmName="pictureForm" :rules="XForm_OyR_RulesList" name="pictureForm" ref='pictureForm'>
          <x-form-item size="" label="标题" style="width: 100%" prop="title">
            <x-input v-model="pictureForm.title" type="text" label="输入框" iconAlign="right" maxWidth="100%" size="small" :int="false" :float="XInput_emR_Float"></x-input>
          </x-form-item>
          <x-form-item size="" label="打开方式" style="width: 100%" prop="openType">
            <x-select v-model="pictureForm.openType" :collapseTags="true" :group="false" :options="XSelect_aqi_OptionsList" maxWidth="100%" :optionFilterRule="XSelect_aqi_OptionFilterRule" vmLabelField="" vmValueField="" dataSource="dict" dictName="openType" :selectFirstItem="true"></x-select>
          </x-form-item>
          <x-form-item :hidden="pictureForm.openType == '0'" size="" label="打开页面链接" style="width: 100%" prop="url">
            <x-input v-model="pictureForm.url" :disabled="pictureForm.openType == &quot;0&quot;" type="text" label="输入框" iconAlign="right" maxWidth="100%" size="small" :int="false" :float="XInput_kxL_Float"></x-input>
          </x-form-item>
          <x-form-item size="" label="图片" style="width: 100%" prop="attachmenId">
            <x-upload :mainId="pictureForm.mainId" v-model="uploadFile" @onSuccess="e => XUpload_UMJ_onSuccess({}, e)" mainType="picture" limitFileSize="10" fileNum="1" timeOut="900000" :showFileList="true" :cover="true" allowFileType="png,jpeg,jpg" name="pictureUpload" ref='pictureUpload'></x-upload>
          </x-form-item>
        </x-form>
      </x-row>
      <x-row justify="center" :gutter="0" :flex="true" align="middle">
        <x-button @click="e => XButton_hOy_click({}, e)" text="保存" size="small" shape="square" iconAlign="left" type="primary"></x-button>
        <x-button @click="e => XButton_OBl_click({}, e)" text="取消" size="small" shape="square" iconAlign="left"></x-button>
      </x-row>
    </x-dialog>
  </x-page>
</template>
<script>
import { Main$RotationManage$rotationList$save } from '@/api/views/rotationManagePageApis';
import { Main$RotationPicture$pictureList$save } from '@/api/views/rotationManagePageApis';
import { Main$MoveDown } from '@/api/views/rotationManagePageApis';
import { Main$RotationPicture$pictureForm$delete } from '@/api/views/rotationManagePageApis';
import { Main$RotationPicture$pictureForm$save } from '@/api/views/rotationManagePageApis';
import { Main$RotationManage$rotationList$queryList } from '@/api/views/rotationManagePageApis';
import { Main$GetBiggestOrder } from '@/api/views/rotationManagePageApis';
import { Main$RotationManage$rotationManageForm$getById } from '@/api/views/rotationManagePageApis';
import { Main$RotationPicture$pictureList$delete } from '@/api/views/rotationManagePageApis';
import { Main$MoveUp } from '@/api/views/rotationManagePageApis';
import { Main$DeletePicture } from '@/api/views/rotationManagePageApis';
import { Main$RotationPicture$pictureForm$getById } from '@/api/views/rotationManagePageApis';
import { Main$RotationManage$rotationManageForm$save } from '@/api/views/rotationManagePageApis';
import { Main$RotationPicture$pictureList$queryList } from '@/api/views/rotationManagePageApis';
import { Main$RotationManage$rotationList$delete } from '@/api/views/rotationManagePageApis';
import { Main$RotationManage$rotationManageForm$delete } from '@/api/views/rotationManagePageApis';
import { XSelect_aqi_OptionsList, XSelect_lvL_OptionsList, XTable_knZ_OrderRuleList, XSelect_aqi_OptionFilterRule, XTable_knZ_TreeProps, XForm_OyR_RulesList, XForm_Qav_Value, XInput_emR_Float, XSelect_lvL_OptionFilterRule, XInput_FRk_Float, XTable_knZ_PageSizesList, XTable_knZ_FilterRule, XTable_knZ_PageNumber, XTable_knZ_SortRuleList, XTable_knZ_ValueList, XForm_OyR_Value, XForm_Qav_RulesList, XInput_kxL_Float } from './custom';
import templateVue from "@/mixins/template.vue"
export default {
  extends: templateVue,
  props: {

  },
  components: {

  },
  //页面级变量
  data() {
    return {
      XSelect_aqi_OptionsList,
      XSelect_lvL_OptionsList,
      XTable_knZ_OrderRuleList,
      XSelect_aqi_OptionFilterRule,
      XTable_knZ_TreeProps,
      XForm_OyR_RulesList,
      XForm_Qav_Value,
      XInput_emR_Float,
      XSelect_lvL_OptionFilterRule,
      XInput_FRk_Float,
      XTable_knZ_PageSizesList,
      XTable_knZ_FilterRule,
      XTable_knZ_PageNumber,
      XTable_knZ_SortRuleList,
      XTable_knZ_ValueList,
      XForm_OyR_Value,
      XForm_Qav_RulesList,
      XInput_kxL_Float,
      // 轮播图列表:轮播图列表下拉
      rotationList: [],
      // 轮播图图片列表:轮播图图片列表
      pictureList: [],
      // 轮播图表单:轮播图表单
      rotationManageForm: {
        // id
        id: "",
        // 名称
        name: "",
        // 轮播图编码
        rotationCode: ""
      },
      // 选中轮播图编码:
      selectedRotationCode: "",
      // 新增轮播图弹窗:
      addRotationDialogFlag: false,
      // 图片表单:图片表单
      pictureForm: {
        // Id
        id: "",
        // 标题
        title: "",
        // 打开方式
        openType: "",
        // 资源类型
        resourceType: "",
        // 打开页面链接
        url: "",
        // 启用状态
        state: false,
        // 附件编码
        attachmenId: "",
        // 附件回显id
        mainId: "",
        // 排序
        order: "",
        // 轮播图编码
        rotationManageId: ""
      },
      // 图片新增编辑弹窗:
      pictureDialogFlag: false,
      // 文件上传信息:
      uploadFile: []
    };
  },
  //页面级方法
  methods: {
    XSelect_lvL_change($scope, $event) {},
    async XButton_zWz_click($scope, $event) {
      // 调用页面方法 rotationDialog
      await this.rotationDialog();
    },
    async XButton_ura_click($scope, $event) {
      // 调用页面方法 rotationDialog
      await this.rotationDialog();
    },
    async XButton_BZN_click($scope, $event) {
      await this.$refs.rotationForm.submit();
      await this.$refs.rotationSelect.initOption();
      // 调用页面方法 rotationDialog
      await this.rotationDialog();
    },
    async XButton_fRn_click($scope, $event) {
      // 调用页面方法 deleteRotationDialog
      await this.deleteRotationDialog();
    },
    async XButton_dCk_click($scope, $event) {
      // 调用页面方法 pictureAddEditDialog
      await this.pictureAddEditDialog();
      // 调用页面方法 resetPictureForm
      await this.resetPictureForm();
    },
    async XButton_xuw_click($scope, $event) {
      // 调用页面方法 resetPictureForm
      await this.resetPictureForm();
      // 调用页面方法 pictureAddEditDialog
      await this.pictureAddEditDialog();
      await this.$refs.pictureForm.load($scope.row.id);
    },
    async XButton_hOy_click($scope, $event) {
      // 调用页面方法 setAttId
      await this.setAttId();
      await this.$refs.pictureForm.validate();
      // 调用页面方法 savePicture
      await this.savePicture();
    },
    async XButton_OBl_click($scope, $event) {
      // 调用页面方法 pictureAddEditDialog
      await this.pictureAddEditDialog();
    },
    async XButton_IsA_click($scope, $event) {
      // 调用页面方法 deletePicture
      await this.deletePicture($scope.row);
    },
    async XButton_cuY_click($scope, $event) {
      // 调用页面方法 moveUp
      await this.moveUp($scope.row.id);
      await this.$refs.pictureTable.load();
    },
    async XButton_BkH_click($scope, $event) {
      // 调用页面方法 moveDown
      await this.moveDown($scope.row.id);
      await this.$refs.pictureTable.load();
    },
    XUpload_UMJ_onSuccess($scope, $event) {},
    async XSwitch_EAH_change($scope, $event) {
      // 调用页面方法 updateState
      await this.updateState($scope.row);
    },
    // 轮播图改变
    async rotationChange(rotationCode) {
      //自定义代码块 begin
      this.selectedRotationCode = rotationCode[0];
      //自定义代码块 end
    },
    // 打开关闭轮播图弹窗
    async rotationDialog() {
      //自定义代码块 begin
      if (this.addRotationDialogFlag) {
        this.addRotationDialogFlag = false;
      } else {
        this.addRotationDialogFlag = true;
      }
      //自定义代码块 end
    },
    // 打开关闭图片新增编辑弹窗
    async pictureAddEditDialog() {
      //自定义代码块 begin
      if (this.pictureDialogFlag) {
        this.pictureDialogFlag = false;
      } else {
        this.pictureForm = {};
        // 设置mainId
        this.pictureForm.mainId = new Date().getTime();
        this.pictureDialogFlag = true;
      }
      //自定义代码块 end
    },
    // 删除轮播图
    async deleteRotationDialog() {
      // 分支 this.selectedRotationCode == '' || this.selectedRotationCode == null
      if (this.selectedRotationCode == '' || this.selectedRotationCode == null) {
        await this.$message({ message: `请先选着轮播图！`, type: 'warning', duration: 3000 });
      } else {
        await this.$confirm(`确认删除选中的轮播图！`, `删除`, { confirmButtonText: '确认', cancelButtonText: '取消', type: 'success' }); //自定义代码块 begin
        let res = await window.$model.ref('rotationManageForm').delete([this.selectedRotationCode]);
        //自定义代码块 end
        // 分支 res.code == '0'
        if (res.code == '0') {
          await this.$message({ message: `删除成功！`, type: 'success', duration: 3000 });
          await this.$refs.rotationSelect.initOption();
        } else {
          let msg = res.msg;
          await this.$message({ message: `删除失败！{{msg}}`, type: 'success', duration: 3000 });
        }
      }
    },
    // 删除图片
    async deletePicture(currentPicture) {
      await this.$confirm(`确认删除该条数据？`, `警告`, { confirmButtonText: '确认', cancelButtonText: '取消', type: 'success' });
      // 调用后端服务 Main$DeletePicture
      let res = await Main$DeletePicture({ rotationCode: this.selectedRotationCode, currentPicture: currentPicture });
      // 分支 res.code == '0'
      if (res.code == '0') {
        await this.$message({ message: `删除成功`, type: 'success', duration: 3000 });
        await this.$refs.pictureTable.load();
      } else {
        await this.$message({ message: `删除失败`, type: 'warning', duration: 3000 });
      }
    },
    // 上移
    async moveUp(id) {
      // 调用后端服务 Main$MoveUp
      let res = await Main$MoveUp({ rotationCode: this.selectedRotationCode, id: id });
      // 分支 res.code == '0'
      if (res.code == '0') {
        await this.$message({ message: `操作成功！`, type: 'success', duration: 3000 });
      } else {
        let msg = res.msg;
        await this.$message({ message: `操作失败！{{msg}}`, type: 'error', duration: 3000 });
      }
    },
    // 下移
    async moveDown(id) {
      // 调用后端服务 Main$MoveDown
      let res = await Main$MoveDown({ rotationCode: this.selectedRotationCode, id: id });
      // 分支 res.code == '0'
      if (res.code == '0') {
        await this.$message({ message: `操作成功！`, type: 'success', duration: 3000 });
      } else {
        let msg = res.msg;
        await this.$message({ message: `操作失败！{{msg}}`, type: 'error', duration: 3000 });
      }
    },
    // 图片保存
    async savePicture() {
      // 调用后端服务 Main$GetBiggestOrder
      let res = await Main$GetBiggestOrder({ rotationCode: this.selectedRotationCode });
      // 分支 res.code == '0'
      if (res.code == '0') {
        //自定义代码块 begin
        // 新增
        if (!this.pictureForm.order) {
          // 设置轮播图编码
          for (let option of this.$refs.rotationSelect.optionList) {
            if (option.rotationCode == this.selectedRotationCode) {
              this.pictureForm.rotationManageId = option.id;
            }
          }
          // 设置状态，默认启动
          this.pictureForm.state = 1;
          // 设置排序
          if (!res.data) {
            this.pictureForm.order = 1;
          } else {
            this.pictureForm.order = parseInt(res.data) + 1;
          }
        }
        // 设置资源类型
        this.pictureForm.resourceType = 'picture';
        //自定义代码块 end
        await this.$refs.pictureForm.submit();
        await this.$refs.pictureTable.load();
        // 调用页面方法 pictureAddEditDialog
        await this.pictureAddEditDialog();
      } else {
        let msg = res.msg;
        await this.$message({ message: `顺序获取失败【{{msg}}】`, type: 'error', duration: 3000 });
      }
    },
    // 重置表单
    async resetPictureForm() {
      //自定义代码块 begin
      // 重置附件信息
      this.pictureUpload = [];
      //自定义代码块 end
    },
    // 更新启用状态
    async updateState(pictureData) {
      //自定义代码块 begin
      let res = await window.$model.ref('pictureList').save([pictureData]);
      //自定义代码块 end
      // 分支 res.code == '0'
      if (res.code == '0') {
        await this.$message({ message: `操作成功！`, type: 'success', duration: 3000 });
      } else {
        await this.$message({ message: `操作失败！`, type: 'error', duration: 3000 });
      }
    },
    // 设置附件id
    async setAttId() {
      //自定义代码块 begin
      this.$set(this.pictureForm, 'attachmenId', this.uploadFile[0]?.attId)
      //自定义代码块 end
    },

  },
  created() {
    window.$BWPageStack.push({
      $model: {
        rotationList: {
          queryList: Main$RotationManage$rotationList$queryList,
          save: Main$RotationManage$rotationList$save,
          delete: Main$RotationManage$rotationList$delete,
        },
        pictureList: {
          queryList: Main$RotationPicture$pictureList$queryList,
          delete: Main$RotationPicture$pictureList$delete,
          save: Main$RotationPicture$pictureList$save,
        },
        rotationManageForm: {
          getById: Main$RotationManage$rotationManageForm$getById,
          save: Main$RotationManage$rotationManageForm$save,
          delete: Main$RotationManage$rotationManageForm$delete,
        },
        pictureForm: {
          getById: Main$RotationPicture$pictureForm$getById,
          save: Main$RotationPicture$pictureForm$save,
          delete: Main$RotationPicture$pictureForm$delete,
        },
      },
      $page: this
    })
  },
  destroyed() {
    window.$BWPageStack.push(...window.$BWPageStack.splice(-2).filter(e => e.$page != this))
  },
  //监听
  watch: {

  },
}
</script>
<style lang="scss" scoped>
/* 页面样式编辑 */
</style>
