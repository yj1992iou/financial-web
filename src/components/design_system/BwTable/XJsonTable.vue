<template>
  <!-- 此组件为系统表格组件 -->
  <div v-if="!hidden">
    <el-table v-bind="$attrs" ref="plTable" :data="jsonData" :height="height" :max-height="height" :row-key="rowId" :expand-row-keys="expandRowkeys" :load="load"
      :tree-props="treeProps" size="small" tooltip-effect="dark" border :lazy="lazy" :highlight-current-row="highlightCurrentrow" @header-dragend="changeTableDrag(false)" @row-click="rowclick"
      @select-all="selectAll" @select="selectOne" @sort-change="sortChange" @current-change="handleCurrentChange" v-bind:[spanMethod]="objectSpanMethod" :row-class-name="tableRowClassName"
      :row-style="tableRowStyle" @cell-mouse-enter="cellMouseEnter" @cell-mouse-leave="cellMouseLeave" @cell-click="cellClick">
      <template v-if="reload">
        <!-- 勾选列 -->
        <el-table-column :key="'selection'" align="center" header-align="center" type="selection" width="55" fixed v-if="select" :selectable="selectable" />
        <!-- 序号列 -->
        <el-table-column :key="'index'" align="center" header-align="center" type="index" show-overflow-tooltip width="100" fixed :index="indexMethod" v-if="serial">
          <template slot="header">
            <span style="white-space: nowrap;">序号</span>
            <i class="el-icon-s-tools indexIcon" v-if="filterCols" id="indexIcon" @click="show = true"></i>
          </template>
        </el-table-column>

        <!-- 自定义生成列 -->
        <el-table-column v-for="item in computedColumns" :key="JSON.stringify(item)" show-overflow-tooltip :prop="item.prop" :label="item.label" :fixed="item.fixed || false" :min-width="item.width"
          :align="item.align || 'center'" header-align="center" :sortable="item.sortable">
            <!-- 自定义表头 -->
            <template v-slot:header="scope" v-if="item.headerSlot">
              <slot :name="item.headerSlot" :data="scope.row" :row="scope.row" :index="scope.$index" :column="item"></slot>
            </template>
            
            <template slot-scope="scope">
              <!-- 自定义列 -->
              <template v-if="item.type == 'custom'" >
                <slot :name="item.prop" :data="scope.row" :index="scope.$index" :row="scope.row" :column="item"></slot>
              </template>

              <!-- 文字展示列 -->
              <template v-if="item.type == 'text'">
                <span>{{scope.row[item.prop]}}</span>
              </template>
            </template>

            <!-- 多级表头 -->
            <template v-if="item.type == 'merge'" >
              <bw-table-item :item="item" v-for="(item, index) in item.merge" :key="'merge' + index"></bw-table-item>
            </template>
        </el-table-column>
      </template>

    </el-table>

    <!-- 分页器 -->
    <el-pagination class="jc-end d-flex ai-center mt-10" v-if="counts" @size-change="SizeChange" @current-change="pageOffsetChange"
      :current-page.sync="offset" background :page-sizes="limit" :page-size="size" layout="total, sizes, prev, pager, next, jumper" :total="counts"></el-pagination>

    <!-- 表头拖拽 -->
    <bw-popup :show.sync="show" title="表头字段排序" :width="60" @confirm="confirm" :showBtn="true">
      <dragCols ref="dragCols" :dragList="cols" @option="colsOption" :selectActive="selectActive"></dragCols>
    </bw-popup>

  </div>
</template>

<script>
import { props, filterSelectRow, removeSelectRow, removeSelectRowOne } from "@/components/system/BwTable/public/index";
import request from "@/utils/request";
import bwTableItem from "@/components/system/BwTable/bwTableItem/index.vue";
import dragCols from "@/components/system/BwTable/dragCols/index.vue"

export default {
  components: {
    bwTableItem,
    dragCols
  },
  props: props,
  // 计算属性
  computed: {
    counts() { return this.count || this.countUrl },
    computedColumns(){ return (this.columns || []).filter(v=> !v.hidden) },
    jsonData() {
      this.changeTableDrag();
      if (this.mergeProps && this.mergeProps.length) {
        let tableData = this.data.length ? this.data : this.tableData
        this.initMergeRule(tableData)
        this.getOrderNumber(tableData)
      }
      return this.data.length ? this.data : this.tableData
    },
    computedCols() {
      this.changeTableDrag(true);
      return this.columns
    },
    spanMethod({ mergeProps }) {
      return mergeProps && mergeProps.length ? 'span-method' : ''
    }
  },
  watch: {
    // 监听配置项的变化，同时冻结属性，减少属性的双向绑定
    cols: {
      handler(n) {
        this.columns = n;
      },
      deep: true,
      immediate: true
    },
  },
  data() {
    return {
      reload: true,
      columns: [],
      // 记录滚动位置
      scrollTop: 0,
      // 分页器参数
      size: this.pageSize,
      offset: 1,
      // 本地url地址请求分页数据
      countUrl: 0,
      // 控制拖拽表头的弹窗
      show: false,
      // 表头默认勾选的数据
      selectActive: [],
      // 存储当前表格所有勾选的数据
      selectEchoArr: [],
      data: [],
      // 存储当前表格勾选的数据
      selectTabVal: {},
      // 合并规则
      colAndRowSpanConfig: {},
      // 悬浮时行背景色处理
      rowIndex: "-1",
      OrderIndexArr: [], // 合并行索引集合
      hoverOrderArr: [],
    };
  },
  methods: {
    /***************** 合并处理 start *******************/
    // 初始化合并规则
    initMergeRule(tableData) {
      let len = tableData.length - 1;
      for (let i = len; i >= 0; i--) {
        let rowKey = `row_${i}`
        // 初始配置
        this.mergeProps.forEach(prop => {
          if (this.colAndRowSpanConfig[rowKey]) {
            this.colAndRowSpanConfig[rowKey][prop] = {
              rowspan: 1,
              colspan: 1,
            }
          } else {
            this.colAndRowSpanConfig[rowKey] = {
              [prop]: {
                rowspan: 1,
                colspan: 1,
              }
            }
          }
        })
      }
      // 处理单元格合并规则
      for (let i = len; i >= 0; i--) {
        let rowKey = `row_${i}`
        let propLen = this.mergeProps.length - 1;
        // 列合并规则
        for (let k = propLen; k > 0; k--) {
          // 列值为空或与前一列值相同时,则合并
          if (!tableData[i][this.mergeProps[k]] || tableData[i][this.mergeProps[k]] === tableData[i][this.mergeProps[k - 1]]) {
            this.colAndRowSpanConfig[rowKey][this.mergeProps[k - 1]].colspan = this.colAndRowSpanConfig[rowKey][this.mergeProps[k]].colspan + 1
            this.colAndRowSpanConfig[rowKey][this.mergeProps[k]].colspan = 0
          }
        }
        // 行合并规则
        for (let k = propLen; k >= 0; k--) {
          // 行值(不为空)与上一行值相同并且大组值相同,则合并
          if (tableData[i - 1] && tableData[i][this.mergeProps[k]] && (tableData[i][this.mergeProps[k]] === tableData[i - 1][this.mergeProps[k]]) && (tableData[i][this.mergeProps[0]] === tableData[i - 1][this.mergeProps[0]])) {
            this.colAndRowSpanConfig[`row_${i - 1}`][this.mergeProps[k]].rowspan = this.colAndRowSpanConfig[rowKey][this.mergeProps[k]].rowspan + 1;
            this.colAndRowSpanConfig[rowKey][this.mergeProps[k]].rowspan = 0
          }
        }
      }
    },
    // 合并
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      let rowspan = 1;
      let colspan = 1
      if (this.mergeProps.includes(column.property)) {
        colspan = this.colAndRowSpanConfig[`row_${rowIndex}`][column.property].colspan
        rowspan = this.colAndRowSpanConfig[`row_${rowIndex}`][column.property].rowspan
      }
      return {
        rowspan,
        colspan,
      }
    },
    /***************** 合并处理 end *******************/

    /***************** 合并行样式处理 start *******************/
    // 分组 将合并的行索引分组
    getOrderNumber(tableData) {
      var OrderObj = {};
      tableData.forEach((element, index) => {
        element.rowIndex = index;
        if (OrderObj[element[this.mergeProps[0]]]) {
          OrderObj[element[this.mergeProps[0]]].push(index);
        } else {
          OrderObj[element[this.mergeProps[0]]] = [];
          OrderObj[element[this.mergeProps[0]]].push(index);
        }
      });
      for (var k in OrderObj) {
        if (OrderObj[k].length >= 1) {
          this.OrderIndexArr.push(OrderObj[k]);
        }
      }
    },
    tableRowStyle({ row, rowIndex }) {
      var arr = this.hoverOrderArr;
      for (var i = 0; i < arr.length; i++) {
        if (rowIndex == arr[i]) {
          return {
            background: "#F6F8F9"
          };
        }
      }
    },
    cellMouseEnter: function (row, column, cell, event) {
      this.rowIndex = row.rowIndex;
      this.hoverOrderArr = [];
      this.OrderIndexArr.forEach((element) => {
        if (element.indexOf(this.rowIndex) >= 0) {
          this.hoverOrderArr = element;
        }
      });
    },
    cellMouseLeave: function (row, column, cell, event) {
      this.rowIndex = "-1";
      this.hoverOrderArr = []; // 如果需要保留鼠标移出时的背景色,则保留当前行,反之注释
    },

    /***************** 合并行样式处理 end *******************/


    confirm() {
      this.$refs.dragCols.confirm();
      this.show = false;
    },
    selectable(row, index) {
      if (this.disabledIds.includes(row.id)) return false
      else return true
    },
    // 重新排序的表头数据
    colsOption(val) {
      if (val.length > 0) {
        this.columns = Object.freeze(val);
      } else {
        this.columns = Object.freeze(this.cols);
      }
      this.selectActive = val;
      this.changeTableDrag(true);
      this.$emit('dragCols', this.columns);
    },
    // 当切换表头的时候防止出现错位问题
    changeTableDrag(type = false) {
      if (type) {
        this.reload = false
        this.$nextTick(() => {
          this.reload = true;
          this.$nextTick(() => {
            this.$refs.plTable && this.$refs.plTable.doLayout();
          })
        });
      } else {
        this.$nextTick(() => {
          this.$refs.plTable && this.$refs.plTable.doLayout();
        });
      }


    },
    // 清空表格的勾选事件
    clearSelection() {
      this.$refs.plTable.clearSelection();
    },
    // 获取编辑后的值
    bwVirTableData() { return this.data.length ? this.data : this.tableData },
    // 表格勾选事件
    tableSelectFn(arr, row, tar) {
      this.selectTabVal = {
        arr,
        row,
        tar,
        all: this.selectEchoArr
      }
      this.$emit('tableSelect', this.selectTabVal)
    },
    forMatStaticChild(arr) {
      let result = {}
      const fn = (data) => {
        data.forEach(v => {
          if (v[this.treeProps.children]) {
            result[v[this.getAttributeKey]] = v[this.treeProps.children]
            fn(v[this.treeProps.children])
          }
        })
      }

      fn(arr)
      return result
    },
    forMatStaticChildRow(arr) {
      if (!Array.isArray(arr)) { return [] }
      let result = [];
      const fn = (data) => {
        data.forEach(v => {
          if (v[this.treeProps.children] && v[this.treeProps.children].length) {
            fn(v[this.treeProps.children])
          }
          result.push(v)
        })
      }

      fn(arr)
      return result
    },
    // 全选事件
    selectAll(row) {
      // 当前方法解决当表格数据为0时，表格全选还能勾选的问题
      let data = this.data.length != 0 ? this.data : this.tableData
      if (data.length == 0) { this.$refs.plTable.clearSelection(); return }

      // 当为树表级联勾选时
      if (this.cascadeTick) {
        const children = this.lazy ? this.$refs.plTable.store.states.lazyTreeNodeMap : this.forMatStaticChild(this.jsonData);
        const select = this.$refs.plTable.store.states.selection;
        const isAllselect = this.$refs.plTable.store.states.isAllSelected;
        if (isAllselect) {
          for (const item in children) {
            children[item].forEach((v) => {
              if (select.indexOf(v) == -1) {
                select.push(v);
              }
            });
          }
          const arr = select.map(v => { return v[this.getAttributeKey] });;
          this.tableSelectFn(arr, select, '')
        } else {
          this.$refs.plTable.store.states.selection = [];
          this.tableSelectFn([], [], '')
        }
        return
      }

      let arr = row.map(v => { return v[this.getAttributeKey] });
      if (this.selectEcho) {
        if (row.length == 0) {
          this.selectEchoArr = removeSelectRow(this.selectEchoArr, data, this.getAttributeKey)
        } else {
          this.selectEchoArr.push(...arr);
          this.selectEchoArr = filterSelectRow(this.selectEchoArr);
        }
      }
      this.tableSelectFn(arr, row, '')
    },
    // 勾选单行事件
    selectOne(row, tar) {
      // 当为树表级联勾选时
      if (this.cascadeTick) {
        const { states } = this.$refs.plTable.store;
        const children = states.lazyTreeNodeMap[tar[this.getAttributeKey]] || this.forMatStaticChildRow(tar[this.treeProps.children]);
        console.log(children, "----")
        const select = states.selection;
        if (row.indexOf(tar) >= 0) {
          for (const item in children) {
            if (select.indexOf(children[item]) == -1) {
              select.push(children[item]);
            }
          }
        } else {
          for (const item in children) {
            const key = select.indexOf(children[item]);
            if (key >= 0) {
              select.splice(key, 1);
            }
          }
        }
        // 返回被勾选的id集合
        let arr = select.map(v => { return v[this.getAttributeKey] });
        this.tableSelectFn(arr, row, tar)
        return
      }

      let arr = row.map(v => { return v[this.getAttributeKey] })
      // 存储所有的勾选节点
      if (this.selectEcho) {
        this.selectEchoArr.push(...arr);
        this.selectEchoArr = filterSelectRow(this.selectEchoArr);
        this.selectEchoArr = removeSelectRowOne(this.selectEchoArr, row, tar, this.getAttributeKey);
      }
      this.tableSelectFn(arr, row, tar)
    },
    // 适用于多量的数据选中
    partRowSelections(callBack, state) {
      let data = this.data.length != 0 ? this.data : this.tableData
      // callBack是判断函数返回需要默认勾选的集合数组，state是选中还是取消选中
      if (callBack instanceof Function) {
        this.$refs.plTable.clearSelection();
        this.echoActiveShow(callBack(data, state, true))
      }
    },
    // 手动触发表格勾选事件
    echoActiveShow(data, state, type = false) {
      this.$nextTick(() => {
        if (this.selectEcho && this.selectEchoArr) {
          data.forEach(v => {
            if (this.selectEchoArr.find(j => v[this.getAttributeKey] == j)) {
              this.$refs.plTable.toggleRowSelection(v, true)
            }
          })
        } else {
          type && data.forEach(row => {
            this.$refs.plTable.toggleRowSelection(row, state)
          })
        }
      })
    },

    // 排序的计算函数
    indexMethod(index) {
      let count = this.count || this.countUrl
      if (count) {
        const numCount = Math.ceil(count / this.size);
        let num = 0;
        if (numCount < this.offset) {
          num = (this.offset - 1 - (this.offset - numCount)) * this.size + index + 1;
          this.offset -= 1;
        } else {
          num = (this.offset - 1) * this.size + index + 1;
        }
        return num;
      }
      return index + 1;
    },

    // 分页器组件函数事件
    SizeChange(e) {
      this.size = e;
      let count = this.count || this.countUrl
      if (this.size * this.offset > count) {
        const offset = Math.floor(count / this.size);
        if (offset == 0) { this.offset = 1 }
      }
      // 获取最大页数
      let pageMax = Math.ceil(count / e)
      // 判断跳转页数是否大于最大页数，如果大于，跳转页数就等于最大页数
      if(this.offset <= pageMax){ this.init(true) }
    },

    // 页码分页变化时触发
    pageOffsetChange(e) {
      this.offset = e;
      this.init(true);
    },

    // 刷新当前页面
    init(bool) {
      // 清空当前记录表格的勾选数据
      this.selectTabVal = {};
      if (!bool) {
        this.offset = 1;
        this.selectEchoArr = [];
      }
      if (this.url) {
        this.urlFetch()
      } else {
        this.$nextTick(()=> {
          this.fetch(this.size, this.offset)
        })
      }
    },

    // 手动触发跨页勾选
    echoActiveSelect() {
      this.$nextTick(() => {
        let data = this.data.length != 0 ? this.data : this.tableData
        this.selectEcho && this.echoActiveShow(data)
      })
    },

    // 获取当前勾选值
    getTableCheckVal() {
      return this.selectTabVal
    },

    // 当传递url时则通过url刷新表格,请求当前表格数据
    urlFetch() {
      this.$refs.plTable.clearSelection();
      this.$nextTick(() => {
        let data = Object.assign({ pageSize: this.size, pageOffset: this.offset }, this.where)
        request({ url: this.url, method: 'post', data: data }).then(res => {
          if (res.code == '0') {
            let forMatData;
            // 以下情况就是为了解决返回数据格式不规范的问题
            if (this.forMatData) {
              forMatData = this.forMatData(res, data) || []
              if (Array.isArray(forMatData)) {
                this.data = forMatData;
                this.countUrl = Number(res.data.count);
              } else {
                this.data = forMatData.data;
                this.countUrl = forMatData.count ? Number(forMatData.count) : 0;
              }
            } else {
              this.data = res.data.items || [];
              this.countUrl = Number(res.data.count);
            }

            this.$forceUpdate();

            this.selectEcho && this.echoActiveShow(this.data)
          }
        })
      })
    }
  },
  // 组件销毁钱清空变量，利用垃圾回收机制
  destroyed() {
    this.data = null;
    this.columns = null;
    this.selectActive = null;
    this.selectEchoArr = null;
    this.$destroy();
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-table__header .el-table-column--selection .cell {
  padding-left: 5px !important;
}

.indexIcon {
  cursor: pointer;
  margin-left: 5px;
}

::v-deep .el-table .el-table__row {
  content-visibility: auto;
  contain-intrinsic-size: 40px;
}

::v-deep .el-table__body {
  tr.hover-row {
    td {
      background-color: transparent !important;
    }
  }
}
</style>