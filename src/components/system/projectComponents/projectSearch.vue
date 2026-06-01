<template>
  <div class="searchContent">
    <div class="content">
      <template v-for="(item, i) in List">
        <div :key="'itemBr' + i" :style="{ marginLeft: textWidthSlice + 'px' }" class="brTitle" v-if="item.title && isPop">{{ item.title }}</div>
        <div :key="'item' + i" v-if="!isPop ? i < flodNum : i < i + 1" class="d-flex ai-center">
          <!-- 自定义插槽 -->
          <div v-if="item.type == 'custom'">
            <div :class="['childLine', validateTips[item.prop] ? 'error' : '']">
              <div class="tips" :style="{ width: textWidthSlice + 'px' }">
                <span style="color:red" v-if="item.required">*</span>{{ item.label }}：
              </div>
              <div class="inputMinWidth">
                  <search-item :item="item" :data="model"></search-item>
                <!-- <slot :name="item.prop" :data="model"></slot> -->
              </div>
              <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
                validateTips[item.prop]
              }}</span>
            </div>
          </div>
          <!-- 季度选择器 -->
          <div
            :class="['childLine', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'quarter'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <div class="inputMinWidth">
              <quarter :defaultValue.sync="model[item.prop]" @blur="filterLine(item.prop)"></quarter>
            </div>
            <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
              validateTips[item.prop]
            }}</span>
          </div>
          <!-- 联动输入选择器 -->
          <div
            :class="['childList', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'inputList'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <div class="inputMinWidth d-flex ai-center jc-between" style="margin-left: 0px;">
              <el-input
                style="width:48%;"
                @blur="filterLine(item.prop)"
                v-int
                v-model.trim="model[item.prop][0]"
                :placeholder="item.place || '请输入'"
              ></el-input>
              <span class="skips">-</span>
              <el-input
                style="width:48%;"
                @blur="filterLine(item.prop)"
                v-int
                v-model.trim="model[item.prop][1]"
                :placeholder="item.place || '请输入'"
              ></el-input>
              <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
                validateTips[item.prop]
              }}</span>
            </div>
          </div>
          <!-- 双时间选择器 -->
          <div
            :class="['childLine', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'dateList'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <el-date-picker
              class="inputMinWidth"
              @blur="filterLine(item.prop)"
              @change="filterLine(item.prop)"
              v-model="model[item.prop]"
              type="daterange"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期">
            </el-date-picker>
            <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
              validateTips[item.prop]
            }}</span>
          </div>
          <!-- 联动时间选择器 -->
          <div
            :class="['childList', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'dateListDouble'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <div class="tipContent" style="margin-left: 0px;">
              <el-date-picker
                @blur="filterLine(item.prop)"
                @change="filterLine(item.prop)"
                v-model="model[item.prop][0]"
                type="date"
                format="yyyy-MM-dd"
                value-format="yyyy-MM-dd"
                placeholder="开始日期"
              ></el-date-picker>
              <span class="skips">-</span>
              <el-date-picker
                @blur="filterLine(item.prop)"
                @change="filterLine(item.prop)"
                v-model="model[item.prop][1]"
                type="date"
                format="yyyy-MM-dd"
                value-format="yyyy-MM-dd"
                placeholder="结束日期"
              ></el-date-picker>
              <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
                validateTips[item.prop]
              }}</span>
            </div>
          </div>
          <div
            :class="['childList', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'year'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <div class="tipContent" style="margin-left: 0px;">
              <el-date-picker
                @blur="filterLine(item.prop)"
                @change="filterLine(item.prop)"
                v-model="model[item.prop]"
                type="year"
                format="yyyy"
                value-format="yyyy"
                placeholder="开始日期"
                style="width: 94%;"
              ></el-date-picker>
              <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
                validateTips[item.prop]
              }}</span>
            </div>
          </div>
          <!-- 输入框 -->
          <div
            :class="['childLine', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'search'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <el-input
              class="inputMinWidth"
              @keyup.enter.native="search"
              @blur="filterLine(item.prop)"
              @input="filterLine(item.prop)"
              :maxlength="item.max"
              v-model.trim="model[item.prop]"
              :placeholder="item.place || '请输入内容'"
            ></el-input>
            <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
              validateTips[item.prop]
            }}</span>
          </div>
          <div
            :class="['childLine', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'autocomplete'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <el-autocomplete
                class="inputMinWidth"
                @keyup.enter.native="search"
                @focus="getSelect(item.select)"
                @blur="filterLine(item.prop)"
                @input="filterLine(item.prop)"
                :fetch-suggestions="querySearch"
                v-model.trim="model[item.prop]"
                :placeholder="item.place || '请输入内容'"
                @change="filterLine(item.prop)"
              ></el-autocomplete>
            <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
              validateTips[item.prop]
            }}</span>
          </div>

          <!-- 输入正整数框 -->
          <div
            :class="['childLine', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'number'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <el-input
              v-int
              class="inputMinWidth"
              @keyup.enter.native="search"
              :maxlength="item.max"
              @blur="filterLine(item.prop)"
              @input="filterLine(item.prop)"
              v-model.trim="model[item.prop]"
              :placeholder="item.place || '请输入内容'"
            ></el-input>
            <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
              validateTips[item.prop]
            }}</span>
          </div>
          <!-- 下拉选择框+可输入 -->
          <div
            :class="['childLine', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'selectInput'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <el-select
              class="inputMinWidth"
              @change="filterLine(item.prop)"
              v-model="model[item.prop]"
              :placeholder="item.place"
              :multiple="item.multiple ? true : false"
              :clearable="true"
              filterable
            >
              <el-option
                v-for="(items, i) in (item.select || selectUpdate[item.prop])"
                :key="'select_' + i"
                :label="items.label || items.text"
                :value="items.value"
              ></el-option>
            </el-select>
            <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
              validateTips[item.prop]
            }}</span>
          </div>
          <!-- 下拉选择框 -->
          <div
            :class="['childLine', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'select'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <el-select
              class="inputMinWidth"
              @change="filterLine(item.prop)"
              :collapse-tags="item.multiple ? true : false"
              v-loadmore="item.loadmore ? item.loadmore : ''"
              v-model="model[item.prop]"
              :placeholder="item.place"
              :multiple="item.multiple ? true : false"
              :clearable="true"
            >
              <el-option
                v-for="(items, i) in (item.select || selectUpdate[item.prop])"
                :key="'select_' + i"
                :label="items.label || items.text"
                :value="items.value"
              ></el-option>
            </el-select>
            <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
              validateTips[item.prop]
            }}</span>
          </div>
          <!-- 日期选择 -->
          <div
            :class="['childLine', validateTips[item.prop] ? 'error' : '']"
            v-if="item.type == 'date' || item.type == 'datetime'"
            :style="{ marginLeft: Number(item.marginLeft || 0) + 'px' }"
          >
            <div class="tips" :style="{ width: textWidthSlice + 'px' }">
              <span style="color:red" v-if="item.required">*</span>
              {{ item.label }}：
            </div>
            <el-date-picker
              class="inputMinWidth"
              @change="filterLine(item.prop)"
              v-model="model[item.prop]"
              :type="item.type"
              :format="item.type == 'date' ? 'yyyy-MM-dd' : 'yyyy-MM-dd HH:mm'"
              :value-format="'date' ? 'yyyy-MM-dd' : 'yyyy-MM-dd HH:mm'"
              placeholder="选择日期"
            ></el-date-picker>
            <span class="tipsRed animate__animated animate__fadeInDown fadeInDown" :style="{ left: textWidthSlice + 'px' }" v-if="validateTips[item.prop]">{{
              validateTips[item.prop]
            }}</span>
          </div>
        </div>
        <div :key="'itemBr' + i" class="br" v-if="item.br"></div>
      </template>
      <div class="btnslice" style="margin-bottom:15px">
        <el-button
          style="width: 87px;"
          size="small"
          type="primary"
          @click="search(true)"
          v-if="searchBtn && !isPop"
        >查询</el-button>
        <!-- <el-button
          style="width: 87px;margin-right:10px;"
          size="small"
          type="primary"
          @click="reset(true)"
          v-if="searchBtn && !isPop && flodNum >= List.length"
        >重置</el-button> -->
        <el-button type="primary" v-if="!isPop && flodNum < List.length" @click="loadMore" size="small" style="border:0;">{{
          showText
        }}</el-button>
        <div class="flex-1 d-flex ai-center jc-end gyh-maxWidth">
          <slot name="btns" :data="model"></slot>
        </div>
      </div>
      <div class="popup animate__animated animate__fadeInDown fadeInDown" v-if="showCan">
        <!-- 递归搜索组件生成下拉弹窗内搜索配置项 -->
        <searchContent
          :searchList="searchList"
          :model="model"
          :isPop="true"
          :selectUpdate="selectUpdate"
          :labelWidth="textWidthSlice"
          :flodNums="flodNum">
            <template #btns>
              <el-button
                style="width: 60px;border:0;margin-right:10px;"
                size="small"
                type="primary"
                @click="reset(true)"
                v-if="searchBtn && !isPop"
              >重置</el-button>
            </template>
          </searchContent>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import {
  Vue, Component, Prop, Watch,
} from 'vue-property-decorator';
import quarter from '../system/search/quarter.vue';
import searchItem from './searchItem.vue';

@Component({
  name: 'searchContent',
  components: {
    quarter,
    searchItem,
  },
})
export default class extends Vue {
  @Prop({}) searchList!: {}[]; // 搜索栏配置项

  @Prop({ default: false }) isPop!:boolean; // 是否是弹窗内的内容（该方法只适用于当前递归组件使用）

  @Prop({ default: () => {} }) model!: any; // 绑定对象

  @Prop({ default: 3 }) flodNums!: number; // 默认多少个配置项后隐藏

  @Prop({ default: true }) searchBtn!: boolean; // 是否开启搜索按钮

  @Prop({ default: 0 }) labelWidth!: number; // 左侧文字的宽度

  @Prop({}) validate!: any; // 校验规则

  @Prop({}) selectUpdate!: any; // 动态更新下拉选择框中的值

  // 计算展示文字的长度
  public textWidthSlice = 0;

  private getTextWidth() {
    const textList:number[] = [];
    this.List.forEach((v:any) => {
      textList.push(v.label.length);
    });
    // 获取最大的文字长度
    const max = Math.max.apply(null, textList);
    if (!this.labelWidth) {
      this.textWidthSlice = max * 15 + 5;
    } else {
      this.textWidthSlice = this.labelWidth;
    }
  }

  public showText = '更多';

  public showCan = false;

  public flodNum:number = this.flodNums;

  private loadMore() {
    // 控制隐藏行搜索的显示和隐藏
    this.showCan = !this.showCan;
    this.showCan ? (this.showText = '收起') : (this.showText = '更多');
  }

  private List: {}[] = [];

  private validateTips: any = {}; // 校验显示文字

  private validateFun: any = {}; // 生成校验函数

  @Watch('searchList', { deep: true, immediate: true }) // 对配置项进项监听生成对应的校验规则
  private searchListValidate(n: any, o: any) {
    const arr = JSON.parse(JSON.stringify(this.searchList));
    this.isPop ? (this.List = arr.slice(this.flodNum, arr.length)) : (this.List = arr);
    this.getTextWidth();
    this.validateTips = {};
    this.validateFun = {};
    this.format();
    this.sliceValidate(n);
  }

  @Watch('flodNums')
  private flodNumUpdate(n: number, o: number) {
    this.flodNum = n;
    const arr = JSON.parse(JSON.stringify(this.searchList));
    this.isPop ? (this.List = arr.slice(this.flodNum, arr.length)) : (this.List = arr);
  }

  // 监听下拉框异步数据
  @Watch('selectUpdate', { deep: true })
  private selectUpdateMore(n: any, o: any) {
    Object.keys(n).forEach((v: any) => {
      const index = this.List.findIndex((j: any) => j.prop == v);
      if (index > -1) {
        this.$set(this.List[index], 'select', n[v]);
      }
    });
    this.$forceUpdate();
  }

  // 重置事件
  private reset(flag:any) {
    Object.keys(this.model).forEach((v:any) => {
      if (this.model[v] instanceof Array) {
        this.$set(this.model, v, ['', '']);
        if (v == 'itemconstructionUnits' || v == 'constructionUnits' || v == 'proOrCostNameList') {
          this.$set(this.model, v, []);
        }
      } else {
        this.$set(this.model, v, '');
      }
    });
    if (flag) {
      // 当重置触发搜索时，传递一个状态属性进行区分
      this.$emit('search', this.model, true);
    }
  }

  // 搜索事件
  private search() {
    const model:any = { ...this.model };
    this.searchList.forEach((v:any) => {
      if ((v.type == 'dateList' || v.type == 'inputList') && v.values instanceof Array) {
        if (model[v.prop]) {
          // eslint-disable-next-line
          model[v.values[0]] = model[v.prop][0];
          // eslint-disable-next-line
          model[v.values[1]] = model[v.prop][1];
          delete model[v.prop];
        }
      }
    });
    this.showCan = false;
    this.showCan ? (this.showText = '收起') : (this.showText = '更多');
    this.$emit('search', model);
  }

  // 清空校验提示问题
  private clearTips() {
    Object.keys(this.validateTips).forEach((v:any) => {
      this.$set(this.validateTips, v, '');
    });
  }

  private filterLine(val: any, type?:boolean) {
    // 自定义以及默认校验触发
    this.$emit('fn', val, this.model[val], type);
    const vals = this.model[val];
    if (this.validateFun[val]) {
      // 对配置项中的规则首先进行判断
      let tipArr = '';
      for (let i = 0; i < this.validateFun[val].length; i++) {
        tipArr = this.validateFun[val][i](vals, this.model);
        if (tipArr) {
          this.$set(this.validateTips, val, tipArr);
          break;
        }
      }
      if (!tipArr) {
        this.$set(this.validateTips, val, '');
      }
    }
  }

  private format() {
    // 针对级联选择进行数据初始化
    this.searchList.forEach((v: any) => {
      if (v.type == 'dateListDouble' || v.type == 'inputList') {
        this.$set(this.model, v.prop, ['', '']);
      }
    });
  }

  private sliceValidate(arr: any) {
    // 生成对应的校验规则（必填）
    if (arr && arr.length > 0) {
      arr.forEach((e: any) => {
        const filterList: any = [];
        if (e.required) {
          let funcValidate;
          if (e.type == 'dateListDouble' || e.type == 'inputList') {
            funcValidate = (val: any) => {
              if (!val[0]) {
                return `${e.label}第一项为必填项`;
              }
              if (!val[1]) {
                return `${e.label}第二项为必填项`;
              }
              if (val[0] && val[1]) {
                return false;
              }
            };
          } else {
            funcValidate = (val: any) => {
              if (!val) {
                return `${e.label}为必填项`;
              }
              return false;
            };
          }
          filterList.push(funcValidate);
          this.$set(this.validateFun, e.prop, filterList);
        }
        if (e.type == 'dateListDouble' || e.type == 'inputList') {
          let funcValidate;
          if (e.type == 'dateListDouble') {
            funcValidate = (val: any) => {
              if (val[1] && val[0]) {
                if (new Date(val[1]).getTime() < new Date(val[0]).getTime()) {
                  return '结束时间必须大于开始时间';
                }
              } else {
                return false;
              }
            };
          } else {
            funcValidate = (val: any) => {
              if (val[1] && val[0]) {
                if (val[1] < val[0]) {
                  return '后一个值必须大于前一个值';
                }
                return false;
              }
              return false;
            };
          }
          filterList.push(funcValidate);
          this.$set(this.validateFun, e.prop, filterList);
        }
        if (this.validate) {
          // 对自定义校验规则进行判断
          const fun = this.validate[e.prop];
          if (fun) {
            filterList.push(fun);
            this.$set(this.validateFun, e.prop, filterList);
          }
        }
      });
    }
  }

  public searchSelect = '';

  private getSelect(val:any) {
    this.searchSelect = val;
  }

  private querySearch(queryString:any, cb:any) {
    cb(this.searchSelect);
  }

  private verify() {
    // 触发全部校验
    this.searchList.forEach((v: any) => {
      this.filterLine(v.prop, true);
    });
    const arr = Object.keys(this.validateTips);
    let type = true;
    let errorTips: string;
    for (let i = 0; i < arr.length; i++) {
      if (this.validateTips[arr[i]]) {
        type = false;
        errorTips = this.validateTips[arr[i]];
        break;
      } else {
        type = true;
      }
    }
    return new Promise<void>((resolve, reject) => {
      if (type) {
        resolve(this.model);
      } else {
        reject(errorTips);
      }
    });
  }
}
</script>

<style lang="scss" scoped>
.inputMinWidth{
  width: 215px !important;
}
.error {
  ::v-deep .el-input__inner {
    border: 1px solid red;
  }
}
::v-deep{
  .el-date-editor.el-input, .el-date-editor.el-input__inner{
    width: 105px;
  }
}
::v-deep .el-date-editor .el-range__icon{
  line-height: 23px;
}
::v-deep .el-input__inner{
  height: 30px;
  line-height: 30px;

}
::v-deep .el-date-editor .el-range-separator{
  width: 8%;
  padding: 0px;
  font-size: 12px;
  line-height: 23px;
}
.searchContent {
  position: relative;
  .content {
    width: 100%;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    position: relative;
    .childList {
      ::v-deep .el-input .el-input__icon {
        line-height: 30px;
      }
      .tipsRed {
        position: absolute;
        color: red;
        font-size: 12px;
        top: 34px;
      }
      min-width: 250px;
      position: relative;
      margin-right: 10px;
      margin-bottom: 15px;
      display: flex;
      align-items: center;
      white-space: nowrap;
      .tips {
        text-align: right;
        margin-right: 5px;
        min-width: 115px;
      }
    }
    .childLine {
      position: relative;
      margin-right: 10px;
      margin-bottom: 15px;
      display: flex;
      min-width: 250px;
      align-items: center;
      white-space: nowrap;
      ::v-deep .el-input .el-input__icon {
        line-height: 30px;
      }
      .tipsRed {
        position: absolute;
        color: red;
        font-size: 12px;
        top: 34px;
      }
      ::v-deep .el-select .el-select__tags span {
        display: flex;
        align-items: center;
        overflow: hidden;
        .el-tag--small {
          .el-select__tags-text {
            display: block;
            width: 30px;
          }
        }
        span {
          &:first-child {
            display: block;
            width: 65%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            .el-select__tags-text {
              display: block;
              width: 100%;
            }
          }
        }
      }
      .tips {
        text-align: right;
        margin-right: 5px;
        min-width: 115px;
      }
    }
    .popup {
      @media (min-width: 1601px) and (max-width: 1920px) {
        max-width: 1125px;
      }
      @media (min-width: 1441px) and (max-width: 1600px) {
        max-width: 1125px;
      }
      @media screen and (max-width: 1440px) {
        max-width: 1125px;
      }
      box-shadow: 0 2px 12px 0 #ccc;
      position: absolute;
      box-sizing: border-box;
      padding: 20px 5px 10px 5px;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      top: 40px;
      left: -5px;
      border-radius: 5px;
      z-index: 1999;
      background: white;
      .br {
        width: 100%;
        height: 1px;
        margin-left: 20px;
        border-bottom: 1px dashed #ccc;
        margin-bottom: 10px;
      }
      .brTitle {
        width: 100%;
        font-size: 14px;
        font-weight: bold;
        margin-bottom: 8px;
      }
    }
    .btnslice {
      flex: 1;
      display: flex;
      align-items: center;
    }
  }
}
</style>
