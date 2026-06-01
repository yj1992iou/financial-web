<template>
  <div class="__miniTable" :class="issinglecheck ? 'hideHeadCheck' : tableclass">
    <el-table
      :class="border ? 'groupTable' : 'noBorderTable'"
      header-row-class-name="rowClass"
      @sort-change="sortChange"
      :row-key="id"
      ref="protable"
      :highlight-current-row="highlightcurrentrow"
      :data="tabledata"
      border="border"
      size="mini"
      :isSetCurrent='isSetCurrent'
      :stripe="theme === 'dark' ? false : true"
      style="width: 100%;min-height:180px;"
      :height="clientHeight"
      v-loading="loading"
      element-loading-text="拼命加载中"
      element-loading-spinner="el-icon-loading"
      :tree-props="treeprops"
      :load="load"
      :default-expand-all="defaultexpandall"
      :cell-class-name="cellclassnamefn"
      :row-class-name="rowclassnamefn"
      @cell-mouse-enter="cellMouseEnter"
      @cell-mouse-leave="cellMouseLeave"
      :span-method="arraySpanMethod"
      @cell-click="cellClick"
      @selection-change="selectionChange"
      @select="handleSelection"
      @select-all="selectAll"
      @row-click="rowClick"
      :pageIndex="pageIndex"
      @expand-change="expandChang"
      @current-change="handleCurrentChange"
    >
      <el-table-column v-if="ischeck" align="center" width="70" type="selection" :fixed="fixed"></el-table-column>
      <el-table-column width="55" align="center" header-align="center" fixed v-if="onlySelect">
          <template slot-scope="scope">
            <el-radio
              v-model="radio"
              :label="scope.row[id]"
              @change.native="getCurrentRow(scope.row)"
            ></el-radio>
          </template>
      </el-table-column>
      <el-table-column
        v-if="isindex"
        show-overflow-tooltip
        :formatter="typeIndex"
        align="center"
        :width="computedWidth"
        label="序号"
        :fixed="fixed"
      >
        <template slot="header">
          <span>序号</span>
        </template>
      </el-table-column>
      <template v-for="item in columns">
        <el-table-column
          v-if="item.value || item.prop === '__operateSlot'"
          :render-header="item.renderHeader || null"
          :key="item.value || item.prop"
          :prop="item.value || item.prop"
          :label="item.name || item.label"
          :fixed="item.fixed"
          :align="item.align || 'center'"
          header-align="center"
          :min-width="item.width || 150"
        >
          <template v-slot="scope">
            <slot name="__operateSlot" :data="scope"></slot>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.type === 'custom'"
          :render-header="item.renderHeader || null"
          :key="item.value || item.prop"
          :prop="item.value || item.prop"
          :label="item.name || item.label"
          :fixed="item.fixed"
          :align="item.align || 'center'"
          header-align="center"
          :min-width="item.width || 150"
        >
          <template v-slot="scope">
            <slot :name="item.value || item.prop" :data="scope"></slot>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.type === 'slotColumns'"
          :render-header="item.renderHeader || null"
          :key="item.value || item.prop"
          :prop="item.value || item.prop"
          :label="item.name || item.label"
          :fixed="item.fixed"
          :align="item.align || 'center'"
          header-align="center"
          :min-width="item.width || 150"
        >
          <template v-slot="scope">
            <slot :name="item.value || item.prop" :data="scope"></slot>
          </template>
        </el-table-column>
        <pro-column
          v-else-if="item.children && item.children.length > 0"
          :item="item"
          :key="item.value || item.prop"
        >
          <el-table-column
           v-if="item.type == 'custom'"
          :render-header="item.renderHeader || null"
          :key="item.value || item.prop"
          :prop="item.value || item.prop"
          :label="item.name || item.label"
          :fixed="item.fixed"
          :align="item.align || 'center'"
          header-align="center"
          :min-width="item.width || 150"
        >
          <template v-slot="scope">
            <slot :name="item.value || item.prop" :data="scope"></slot>
          </template>
        </el-table-column>
        <el-table-column
          v-else
          show-overflow-tooltip
          :formatter="formatter"
          :key="item.value || item.prop"
          :prop="item.value || item.prop"
          :label="item.name || item.label"
          :fixed="item.fixed"
          :align="item.align || 'center'"
          header-align="center"
          :sortable="sortFun(item.name || item.label) ? 'custom' : false"
          :min-width="item.width || 150"
        >

        </el-table-column>
        </pro-column>

        <el-table-column
          v-else
          show-overflow-tooltip
          :formatter="formatter"
          :key="item.value || item.prop"
          :prop="item.value || item.prop"
          :label="item.name || item.label"
          :fixed="item.fixed"
          :align="item.align || 'center'"
          header-align="center"
          :sortable="sortFun(item.name || item.label) ? 'custom' : false"
          :min-width="item.width || 150"
        >
          <!-- <template slot-scope="scope">
            <el-tooltip class="item" effect="dark" :open-delay="1000" :content="scope.row[item.value || item.prop]"  placement="top-start">
              <span>{{scope.row[item.value || item.prop]}}</span>
            </el-tooltip>
          </template> -->
        </el-table-column>

      </template>
    </el-table>
    <el-pagination
      style="text-align: right; margin-top: 10px"
      background
      v-if="ispagination"
      @size-change="sizeChange"
      @current-change="currentChange"
      :total="pagination.totalRow"
      :current-page="pagination.pageIndex"
      :page-sizes="pagesizes"
      :page-size="pagination.pageSize"
      layout="total, sizes, prev, pager, next, jumper"
    ></el-pagination>
    <div class="allCheck" v-if="isallcheck">
      <el-checkbox-group v-model="allcheck">
        <el-checkbox label="all">全选</el-checkbox>
      </el-checkbox-group>
    </div>
  </div>
</template>

<script>
import request from '@/utils/request';
import { copy } from '@/utils/auth';
export default {
  name: 'pro-table',
  props: {
    rangekey: {
      type: Object,
      default() {
        return {};
      },
    },
    height: {
      default: 335,
    },
    /**
     * url: 请求链接
     * methods: 请求方法
     * queryParam: 请求参数
     */
    queryapi: {
      type: Object,
      default() {
        return {};
      },
    },
    // 合并列
    spanrender: {
      type: Function,
      default: null,
    },
    cellMouseEnter: {
      type: Function,
      default: (()=>{}),
    },
    cellMouseLeave: {
      type: Function,
      default: (()=>{}),
    },
    spancol: {
      type: Array,
      default() {
        return [];
      },
    },
    /**
     * name: 列名
     * value: 列值
     * width: 列宽
     */
    columns: {
      type: Array,
      default() {
        return [];
      },
    },
    /**
     * 是否需要序号
     */
    isindex: {
      type: Boolean,
      default: true,
    },
    /**
     * 是否选中
     */
    ischeck: {
      type: Boolean,
      default: true,
    },
    isSetCurrent: {
      type: Boolean,
      default: true,
    },
    /**
     * 是否翻页记忆
     */
    ischeckmemory: {
      type: Boolean,
      default: false,
    },
    /**
     * 是否需要全部选中
     */
    isallcheck: {
      type: Boolean,
      default: false,
    },
    /**
     * 动态表头
     */
    trendsheader: {
      type: String,
      default: '',
    },
    // 表格样式
    tableclass: {
      type: String,
      default: '',
    },
    /**
     * 分页需要传入后台的字段
     */
    pageparam: {
      type: Object,
      default() {
        return {
          pageOffset: 'pageOffset',
          pageSize: 'pageSize',
          pageIndex: 'pageIndex',
        };
      },
    },
    /**
     * 是否选中高亮
     */
    highlightcurrentrow: {
      type: Boolean,
      default: false,
    },
    /**
     * 是否有分页
     */
    ispagination: {
      type: Boolean,
      default: true,
    },
    /**
     * 是否有异步加载的数据
     */
    lazy: {
      type: Boolean,
      default: false,
    },
    /**
     * 树的属性
     */
    treeprops: {
      type: Object,
      default() {
        return { children: 'children', hasChildren: 'hasChildren' };
      },
    },
    // 树展开
    defaultexpandall: {
      type: Boolean,
      default: false,
    },
    /**
     * 树加载
     */
    load: {
      type: Function,
      default() {
        return () => {};
      },
    },
    /**
     * row-key
     */
    id: {
      type: String,
      default: 'id',
    },
    /** 固定行 */
    fixed: {
      type: Boolean,
      default: true,
    },
    pageIndex: {
      type: Number,
      default: 1,
    },
    sizes: {
      type: Number,
      default: 20,
    },
    // 分页下拉
    pagesizes: {
      type: Array,
      default() {
        return [20, 30, 50];
      },
    },
    /**
     * 排序
     */
    sortarr: {
      type: Array,
      default() {
        return [];
      },
    },
    tableData: {
      type: Array,
      default() {
        return [];
      },
    },
    /**
     * 序号特殊的字段
     */
    special: {
      type: Boolean,
      default: false,
    },
    /**
     * 表格高度与内容区域的差值
     */
    addheight: {
      type: Number,
      default: 0,
    },
    // 查询高度变化
    seachheight: {
      type: Number,
      default: 0,
    },
    /**
     * 固定列
     */
    columnfixed: {
      type: Boolean,
      default: true,
    },
    /**
     * 格式化
     */
    formatter: {
      type: Function,
      default(row, column, cellValue, index) {
        return cellValue;
      },
    },
    spanrenderfun: {
      type: Function,
      default: null,
    },
    border: {
      type: Boolean,
      default: false,
    },
    theme: {
      type: String,
      default: 'light',
    },
    // 是否是单选
    issinglecheck: {
      type: Boolean,
      default: false,
    },
    // 单元格的 className 的回调方法，与elementUI的cell-class-name方法用法一致
    cellclassnamefn: {
      type: Function,
      default() {},
    },
    rowclassnamefn: {
      type: Function,
      default() {},
    },
    onlySelect:{
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      ismock: true,
      hassearch: false,
      loading: false,
      tabledata: [],
      querymodel: {},
      // 分页数据
      pagination: {
        totalRow: 0,
        pageSize: this.sizes || 20,
        pageIndex: this.pageIndex || 1,
      },
      order: {
        sortName: '',
        sortOrder: '',
      },
      filterStr: '',
      spanArr: {},
      isinmemorychecked: false,
      checkrows: [],
      allcheck: [],
      radio: "",
    };
  },
  // 变量监听
  watch: {
    allcheck(val) {
      if (val && val.length > 0) {
        this.checkrows = [];
        this.$refs.protable.clearSelection();
      }
      this.$emit('select-whole', val);
    },
    checkrows(val) {
      if (val && val.length > 0) {
        this.allcheck = [];
      }
    },
    tableData:{
      handler(n){
        // 冻结表格数据属性
        this.tabledata = Object.freeze(copy(n));
      },
      immediate: true
    }
  },
  computed: {
    // 计算宽度
    computedWidth() {
      if (this.trendsheader) {
        const num = `${this.pagination.totalRow}`.length * 18 < 70
          ? 70
          : `${this.pagination.totalRow}`.length * 18;
        return num + 20;
      }
      return `${this.pagination.totalRow}`.length * 18 < 70
        ? 70
        : `${this.pagination.totalRow}`.length * 18;
    },
    // 计算高度
    clientHeight() {
      let height = 0;
      if (typeof this.height === 'string' && !this.height) {
        return '';
      }
      if (
        (typeof this.height === 'string' || typeof this.height === 'number')
        && this.height
        && this.height != '335'
      ) {
        return this.height;
      }
      if (this.height == null) {
        return null;
      }
      height = this.mainHeight - this.addheight - this.seachheight - 115;
      return height;
    },
  },
  created() {
    this.pagination.pageSize = this.sizes || 20;
  },
  methods: {
    // 合并单元格
    arraySpanMethod(data) {
      if (this.spancol.length > 0) {
        const { rowIndex } = data;
        const { row } = data;
        const { column } = data;
        const { columnIndex } = data;
        for (let i = 0; i < this.spancol.length; i++) {
          if (this.spancol[i] == column.property) {
            const rowx = this.spanArr[column.property][rowIndex];
            const colx = rowx > 0 ? 1 : 0;
            return {
              rowspan: rowx,
              colspan: colx,
            };
          }
        }
      } else {
        return {
          rowspan: 1,
          colspan: 1,
        };
      }
    },
    // 单元格的点击事件
    cellClick(row, column, cell, event) {
      this.$emit('cellclick', {
        row,
        column,
        cell,
        event,
      });
    },
    rowClick(row, column, cell, event) {
      this.$emit('rowclick', {
        row,
        column,
        cell,
        event,
      });
      if(this.onlySelect){
        this.radio = row[this.id]
        this.$emit('selectedRow',row)
      }
    },
    // 显示动态表头
    showColConfig() {
      this.$refs.columnConfig.show();
    },
    // 打开搜索条件
    openQueryInfo(flag) {
      this.hassearch = flag;
    },
    // 排序
    sortFun(fieldName) {
      if (this.sortarr && this.sortarr.length > 0) {
        return this.sortarr.indexOf(fieldName) > -1;
      }
      return false;
    },
    // 排序相关
    sortChange(column) {
      this.order.sortName = column.prop;
      switch (column.order) {
        case 'ascending':
          this.order.sortOrder = 'asc';
          break;
        case 'descending':
          this.order.sortOrder = 'desc';
          break;
        default:
          this.order.sortOrder = '';
      }
      this.initData();
    },
    // 点击行数据
    handleCurrentChange(data) {
      this.$emit('handlecurrentchange', data);
    },
    expandChang(data) {
      this.$emit('expandChang', data);
    },
    /** 选中数据改变 */
    selectionChange(rows) {
      if (this.ischeck && this.ischeckmemory) {
        return;
      }
      if (rows && rows.length > 0) {
        this.allcheck = [];
      }
      if (this.issinglecheck) {
        let checkRows = [];
        if (rows.length > 1) {
          for (let index = 0; index < rows.length; index++) {
            const it = rows[index];
            if (index == rows.length - 1) {
              this.$refs.protable.toggleRowSelection(it, true);
              checkRows.push(it);
            } else {
              this.$refs.protable.toggleRowSelection(it, false);
            }
          }
        } else {
          checkRows = rows;
        }
        this.$emit('selection-change', checkRows);
      } else {
        this.$emit('selection-change', rows);
      }
    },
    selectionRow(row, flag) {
      this.$refs.protable.toggleRowSelection(row, !!flag);
    },
    toggleRowSelection(id, flag, param) {
      param = param || 'id';
      for (let i = 0; i < this.tabledata.length; i++) {
        if (this.tabledata[i][param] == id) {
          this.$refs.protable.toggleRowSelection(this.tabledata[i], flag);
        }
      }
    },
    // 换页序号叠加
    typeIndex(row, column, cellValue, index) {
      let tabIndex = '';
      if (this.special) {
        if (index === 0) {
          tabIndex = '';
        } else {
          tabIndex = index
            + (this.pagination.pageIndex - 1) * this.pagination.pageSize
            + 1
            - 1;
        }
      } else {
        tabIndex = index
          + (this.pagination.pageIndex - 1) * this.pagination.pageSize
          + 1;
      }
      return tabIndex;
    },
    // 初始化数据
    initData(bool) {
      if (this.queryapi && this.queryapi.url) {
        if (!bool && this.isallcheck) {
          this.checkrows = [];
          this.allcheck.push('all');
          this.$emit('selection-change', this.checkrows);
        }
        this.loading = true;
        this.pagination.pageIndex = bool ? this.pagination.pageIndex : 1;
        const temp = JSON.parse(JSON.stringify(this.queryapi.queryParam));

        for (const key in temp) {
          if (
            key.toLocaleLowerCase().indexOf('time') > -1
            && Array.isArray(temp[key])
            && temp[key].length == 2
          ) {
            const tempAry = JSON.parse(JSON.stringify(temp[key]));
            temp[this.rangekey[key][0]] = tempAry[0] || '';
            temp[this.rangekey[key][1]] = tempAry[1] || '';
            delete temp[key];
          } else if (Array.isArray(temp[key])) {
            const tempAry = JSON.parse(JSON.stringify(temp[key]));
            temp[key] = tempAry.toString();
          }
          if (this.rangekey[key]) {
            delete temp[key];
          }
          // date时间清空的时候, 会变成了null. 导致查询的时候，查不到数据.
          if (temp[key] === null) {
            temp[key] = '';
          }
        }
        const params = {
          ...temp,
          pageOffset: this.pagination.pageIndex,
          pageSize: this.ispagination ? this.pagination.pageSize : 99999,
        };
        this.$emit('fetchbefore');
        request({
          url: this.queryapi.url,
          method: 'post',
          data: params,
        }).then((res) => {
          if (res.code == 0) {
            if (res.data.resultList) {
              this.fillData(res);
            } else {
              this.fillData({
                data: {
                  items: res.data,
                },
                code: 0,
              });
            }
          } else {
            if (res.msg) {
              this.msg({ type: 'warning', message: res.msg });
            }
            this.fillData({
              successful: false,
              itemCount: 0,
              items: [],
            });
          }
          this.loading = false;
        }).catch(() => {
          this.loading = false;
        });
      }
    },
    // 递归表格的列，找出全部的时间列和小数列
    findAllDateOrNumColumn(list, obj) {
      for (let i = 0; i < list.length; i++) {
        if (list[i] && list[i].isDate) {
          obj.dateArr.push(list[i].value);
        }
        if (list[i] && list[i].isNum) {
          obj.numArr.push(list[i].value);
        }
        if (list[i].children && list[i].children.length != 0) {
          this.findAllDateOrNumColumn(list[i].children, obj);
        }
      }
      return obj;
    },
    // 填充数据
    fillData(res) {
      // 填充数据到table
      if (res.code == 0) {
        let newArr = [];
        if (res.data.items) {
          newArr = res.data.items;
        } else {
          newArr = res.data.resultList;
        }
        // 把列里面标注是时间的，更改时间格式
        const columnsResult = this.findAllDateOrNumColumn(this.columns, {
          dateArr: [],
          numArr: [],
        });
        const { dateArr } = columnsResult;
        const { numArr } = columnsResult;
        const arr = newArr.map((val) => {
          for (let i = 0; i < dateArr.length; i++) {
            if (val[dateArr[i]]) {
              val[dateArr[i]] = this.dateFmt(val[dateArr[i]], 'yyyy-MM-dd');
            }
          }
          for (let i = 0; i < numArr.length; i++) {
            if (val[numArr[i]]) {
              val[numArr[i]] = parseFloat(val[numArr[i]]);
            }
          }
          return val;
        });

        this.spanArr = {};
        const contactDot = {};
        if (this.spancol.length > 0) {
          for (let i = 0; i < this.spancol.length; i++) {
            const colName = this.spancol[i];
            this.spanArr[colName] = [];
            contactDot[colName] = 0;
          }
          arr.forEach((item, index) => {
            item.index = index;
            for (let i = 0; i < this.spancol.length; i++) {
              const colName = this.spancol[i];
              if (index === 0) {
                this.spanArr[colName].push(1);
              } else if (item[colName] === arr[index - 1][colName]) {
                this.spanArr[colName][contactDot[colName]] += 1;
                this.spanArr[colName].push(0);
              } else {
                this.spanArr[colName].push(1);
                contactDot[colName] = index;
              }
            }
          });
        }

        this.tabledata = arr || [];
        if (!this.isSetCurrent) {
          this.setCurrentFirst(0);
        }
        if (res.data.items) {
          this.pagination.totalRow = parseInt(res.data.count);
        } else {
          this.pagination.totalRow = res.data.pu
            ? res.data.pu.totalCount || 0
            : 0;
        }
      } else {
        // 重置数据
        this.tabledata = [];
        this.pagination.pageSize = 20;
        this.pagination.totalRow = 0;
        this.pagination.pageIndex = 1;
        // 警告
        if (res && res.message) {
          this.$message({
            message: res.message,
            type: 'warning',
          });
        }
      }
      this.$nextTick(() => {
        this.$refs.protable && this.$refs.protable.doLayout();
        setTimeout(() => {
          this.$refs.protable && this.$refs.protable.doLayout();
        }, 500);
        this.memoryChecked();
      });
      this.$emit('fetchover', res);
    },
    // 分页相关
    sizeChange(pageSize) {
      this.pagination.pageIndex = 1;
      this.$emit('sizes', pageSize);
      this.pagination.pageSize = pageSize;
      this.initData(true);
    },
    // 分页相关
    currentChange(pageIndex) {
      this.$emit('pageIndexs', pageIndex);
      this.pagination.pageIndex = pageIndex;
      this.initData(true);
    },
    restTable() {
      this.$refs.protable && this.$refs.protable.doLayout();
    },
    setCurrentRow(row) {
      this.$refs.protable && this.$refs.protable.setCurrentRow(row);
    },
    setSelectRow(id, param) {
      param = param || 'id';
      this.$nextTick(() => {
        for (let i = 0; i < this.tabledata.length; i++) {
          if (this.tabledata[i][param] == id) {
            this.$refs.protable.setCurrentRow(this.tabledata[i]);
            return;
          }
        }
        this.$refs.protable.setCurrentRow();
      });
    },
    setCurrentFirst() {
      this.$nextTick(() => {
        if (this.tabledata.length > 0) {
          this.$refs.protable.setCurrentRow(this.tabledata[0]);
          this.$emit('handlecurrentchange', this.tabledata[0]);
        } else {
          this.$refs.protable.setCurrentRow();
          this.$emit('handlecurrentchange');
        }
      });
    },
    handleSelection(selection, row) {
      this.$emit('select', {
        selection,
        row,
      });
      if (!(this.ischeck && this.ischeckmemory)) {
        return;
      }
      if (this.isinmemorychecked) {
        return;
      }
      const checkIndex = this.getAryIndex(this.checkrows, row);
      if (checkIndex > -1) {
        this.checkrows.splice(checkIndex, 1);
      } else {
        this.checkrows.push(row);
      }
      this.$emit('selection-change', this.checkrows);
    },
    // 记忆函数
    memoryChecked() {
      if (!(this.ischeck && this.ischeckmemory)) {
        return;
      }
      this.isinmemorychecked = true;
      this.tabledata.forEach((row, index) => {
        const checkIndex = this.getAryIndex(this.checkrows, row);
        if (checkIndex > -1) {
          this.$refs.protable
            && this.$refs.protable.toggleRowSelection(row, true);
        } else {
          this.$refs.protable
            && this.$refs.protable.toggleRowSelection(row, false);
        }
      });
      setTimeout(() => {
        this.isinmemorychecked = false;
      }, 150);
    },
    // 获取数组位置
    getAryIndex(arr = [], row) {
      const isObject = Object.prototype.toString.call(row).toLowerCase() === '[object object]';
      if (!isObject) {
        return arr.indexOf(row);
      }
      for (let index = 0; index < arr.length; index++) {
        if (arr[index][this.id] === row[this.id]) {
          return index;
        }
      }
      return -1;
    },
    getCurrentRow(row){
      this.$emit('selectedRow',row)
    },
    // 点击底部全选事件copy
    handleselectwhole(data) {
      this.$emit('select-whole', data);
    },
    // 获取是否全选
    ischeckall() {
      return this.allcheck;
    },
    // 全选函数  点击全选遍历当页数据若无添加,若是反选则删除(判断是否是全选还是反选)
    selectAll(selection) {
      if (this.issinglecheck) {
        this.$refs.protable && this.$refs.protable.clearSelection();
      }
      this.$emit('select-all');

      if (!(this.ischeck && this.ischeckmemory)) {
        return;
      }
      this.tabledata.forEach((row, index) => {
        const checkIndex = this.getAryIndex(this.checkrows, row);
        if (selection.length > 0) {
          if (checkIndex == -1) {
            this.checkrows.push(row);
          }
        } else if (checkIndex > -1) {
          this.checkrows.splice(checkIndex, 1);
        }
      });
      this.$emit('selection-change', this.checkrows);
    },
    // 上次选中数据回显
    setcheckrows(rows) {
      this.checkrows = rows;
      this.$emit('selection-change', this.checkrows);
      this.initData(true);
    },
    // 重置数据，清空选中数据
    resetSelectData() {
      this.checkrows = [];
      this.$refs.protable.clearSelection();
      this.$emit('selection-change', this.checkrows);
    },
  },
};
</script>

<style lang="scss" scoped>
/* .el-table--mini {
  font-size: 14px;
} */
::v-deep{
  .el-radio__label{
    display: none;
  }
}
</style>
