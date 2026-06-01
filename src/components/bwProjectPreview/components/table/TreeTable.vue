<!-- Created by fha on 2021/10/20. 虚拟树表格组件 -->
<template>
  <u-table v-loading="loading || dataLoading" use-virtual border ref="uTable" :highlight-current-row="highlight" :row-id="rowId" :row-key="rowId" selectTrClass="select-tr" :row-height="30" :data="showData" :height="tableHeight" :empty-text="emptyText" :expand-row-keys="expandRowKeys" :treeConfig="treeConfig" :show-header="showHeader" :cell-style="cellStyle" :row-class-name="tableRowClassName" @row-click="handleRowClick" @toggleTreeExpansion="toggleTreeExpand">
    <template v-for="(item, index) in headerData">
      <!-- 序号框 -->
      <u-table-column :key="index" v-if="item.type === 'index'" type="index" label="序号" width="60" align="center"></u-table-column>

      <!-- 树列 -->
      <u-table-column :key="index" v-if="item.type === 'tree'" :label="item.label" :prop="item.prop" :tree-node="true" :width="item.width || ''" :min-width="item.minWidth || '100'" :align="item.align || 'left'" :header-align="item.headerAlign || 'center'" class-name="treeColumn" :show-overflow-tooltip="true">
        <template slot-scope="scope">
          <div :class="getTransverseClass(scope.row)">
            <template v-for="(item, index) in getRowLevel(scope.row)">
              <span v-show="showVertical(scope.row, index)" :key="`line-${index}`" :style="{ left: `${-( 20 * index + 2)}px` }" class="link-line-shu"></span>
            </template>
          </div>
          <div class="flex-center">
            <span v-if="scope.row.dataTypeCode" class="booway-icon" :style="{ backgroundPosition: `-${scope.row.dataTypeCode * 16}px 0px` }"></span>
            <span class="my-span">
              {{ scope.row[item.prop] }}
              <span v-if="showTreeNum && (scope.row.standardNum || scope.row.nonStandardNum || scope.row.newAddNum)">（标准：{{ scope.row.standardNum || 0 }}，非标：{{ scope.row.nonStandardNum || 0 }}，新增：{{ scope.row.newAddNum || 0 }}）</span>
            </span>
          </div>
        </template>
      </u-table-column>

      <!-- 多级表头 -->
      <u-table-column :key="index" v-if="item.type === 'multistage'" :label="item.label" align="center" header-align="center">
        <template v-for="(subItem, subIndex) in item.children">
          <!-- 普通列 -->
          <u-table-column :key="`${index}-${subIndex}`" :prop="subItem.prop" :label="subItem.label" :width="subItem.width || ''" :min-width="subItem.minWidth || '100'" :align="subItem.align || 'left'" :header-align="subItem.headerAlign || 'center'" :show-overflow-tooltip="true">
            <template slot-scope="scope">
              {{getCellValue(scope.row,subItem,scope.row[subItem.prop])}}
            </template>
          </u-table-column>
        </template>
      </u-table-column>
      <!-- 复选框列 -->
      <u-table-column :key="index" v-if="item.type=='checkbox'||item.type=='checkbox2'" :prop="item.prop" :label="item.label" :width="item.width || ''" :min-width="item.minWidth || '100'" :align="item.align || 'left'" :header-align="item.headerAlign || 'center'" :class-name="'cell-checkbox'" :column-key="item.colorsign || ''">
        <template slot-scope="scope">
          <el-checkbox v-model="checkbox.true" :disabled="true" v-if="scope.row[item.prop]==='1'" />
          <el-checkbox v-model="checkbox.false" :disabled="true" v-else-if="item.type=='checkbox'||(item.type=='checkbox2' && scope.row[item.prop]!=undefined)" />
        </template>
      </u-table-column>
      <!-- 普通列 -->
      <u-table-column :key="index" v-if="!item.type" :prop="item.prop" :label="item.label" :width="item.width || ''" :min-width="item.minWidth || '100'" :align="item.align || 'left'" :header-align="item.headerAlign || 'center'" :class-name="item.className" :column-key="item.colorsign || ''" :show-overflow-tooltip="true">

        <template slot-scope="scope">
          {{getCellValue(scope.row,item,scope.row[item.prop])}}
        </template>
      </u-table-column>

      <!-- 插槽列 -->
      <u-table-column :key="index" v-if="item.type === 'slot'" :prop="item.prop" :label="item.label" :width="item.width || ''" :min-width="item.minWidth || '100'" :align="item.align || 'left'" :header-align="item.headerAlign || 'center'" :show-overflow-tooltip="item.showOverflowTooltip === 0 ? false : true">
        <template slot-scope="scope">
          <slot :name="item.prop" :row="scope.row"></slot>
        </template>
      </u-table-column>
    </template>
  </u-table>
</template>

<script>
import { UTable, UTableColumn } from "umy-ui";
import { Checkbox } from "element-ui";
export default {
  name: "tree-table",
  components: {
    "u-table": UTable,
    "u-table-column": UTableColumn,
    "el-checkbox": Checkbox,
  },
  props: {
    tableData: { type: Array, default: () => [] },
    headerData: { type: Array, default: () => [] },
    tableHeight: Number,
    emptyText: { type: String, default: "暂无数据" },
    treeConfig: {
      type: Object,
      default: () => ({
        children: "children",
        iconClose: "el-icon-circle-plus",
        line: "true",
        iconOpen: "el-icon-remove",
        expandAll: true,
      }),
    },
    loading: { type: Boolean, default: false },
    hasItemIcon: { type: Boolean, default: true },
    showHeader: { type: Boolean, default: true },
    showTreeNum: { type: Boolean, default: false },
    rowId: { type: String, default: "id" },
    expandIndex: Number,
    cellStyle: Function,
  },
  data() {
    return {
      dataLoading: true,
      headerStyle: {},

      highlight: true, // 是否高亮当前行
      tableHeaderBgColor: { "background-color": "#F5F7FA" },
      showData: [],
      expandRowKeys: [], // 默认展开项
      checkbox: {
        true: true,
        false: false,
      },
    };
  },
  watch: {
    tableData: {
      handler(value) {
        if (value && value.length > 0) {
          this.dataProcessing();
        } else {
          // 为了处理无数据时小屏幕下不显示横向滚动条
          this.showData = [{ vIndex: 1 }];
          setTimeout(() => {
            this.showData = [];
          }, 0);
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    /**
     * 获取行数据的层级
     */
    getRowLevel(row) {
      return row.vIndex - 1;
    },
    /**
     * 获取横线类名
     */
    getTransverseClass(row) {
      const level = this.getRowLevel(row);
      if (level === 0) {
        return "";
      } else {
        if (row.children) {
          return "link-line-heng short";
        } else {
          return "link-line-heng";
        }
      }
    },
    /**
     * 判断竖线是否显示
     */
    showVertical(row, index) {
      const smallFatherList = row.smallFather
        .split(",")
        .filter((item) => item !== "");
      if (smallFatherList.length > 0) {
        let flag = true;
        smallFatherList.map((item) => {
          if (row.vIndex - item === index) {
            flag = false;
          }
        });
        return flag;
      } else {
        return true;
      }
    },
    /**
     * 行点击
     */
    handleRowClick(row, column, event) {
      return this.$emit("row-click", row, column, event);
    },
    toggleTreeExpand(row, treeExpanded, event) {
      this.$emit("toggle-expand", row);
      event.stopPropagation(); // 阻止事件冒泡
    },
    /**
     * 生成guid
     */
    getUuid() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
        /[xy]/g,
        function (c) {
          const r = (Math.random() * 16) | 0,
            v = c == "x" ? r : (r & 0x3) | 0x8;
          return v.toString(16);
        }
      );
    },
    /**
     * 处理数据，添加层级标记
     */
    addIndex(data, num, flag = "") {
      data.forEach((item, index) => {
        item.guid = this.getUuid();
        item.vIndex = num; // 添加层级标记
        item.smallFather = flag; // 判断祖上是否有同一辈最小的一个
        if (this.expandIndex && this.expandIndex >= num) {
          this.expandRowKeys.push(item[this.rowId]);
        }
        if (index === data.length - 1) {
          if (item.children) {
            flag = flag ? `${flag},${num}` : `${num}`;
            this.addIndex(item.children, num + 1, flag);
          }
        } else {
          if (item.children) {
            this.addIndex(item.children, num + 1, flag);
          }
        }
      });
    },
    dataProcessing() {
      this.expandRowKeys = [];
      setTimeout(() => {
        const cloneTable = JSON.parse(JSON.stringify(this.tableData));
        this.addIndex(cloneTable, 1);
        if (this.expandRowKeys.length > 0) {
          Object.assign(this.treeConfig, {
            expandRowKeys: this.expandRowKeys,
            expandAll: false,
          });
        }
        this.showData = cloneTable;
        //console.log('树表表体',this.showData)
        this.dataLoading = false;
      }, 0);
    },
    //处理单元格的值
    getCellValue(row, item, value) {
      let text = value;
      if (item.isZeroShow === "0" && value === "0") {
        //为零不显示
        text = "";
      }
      const valueMap = {};
      if (item.valueMap) {
        //值映射，例如："0:不计取,1:计取"
        const valueList = item.valueMap.split(",");
        valueList.forEach((i) => {
          if (i) {
            const key = i.split(":")[0];
            if (i.split(":").length == 2) {
              valueMap[key] = i.split(":")[1];
            }
          }
        });
        if (valueMap[value] != undefined) {
          text = valueMap[value];
        }
      }
      return text;
    },
    tableRowClassName(data) {
      if (data && data.row.删除 == 1) {
        return "row-del";
      }
      return "";
    },
  },
};
</script>

<style scoped lang="scss">
.my-span {
  display: block;
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

::v-deep.plTableBox {
  .el-table .cell.el-tooltip {
    white-space: nowrap;
    min-width: 30px;
  }
  .el-table {
    font-size: 12px;
    color: $grayWordsColor;
    tr.row-del td {
      color: red;
      text-decoration: line-through;
    }
    thead {
      color: #909399;
      th,
      tr {
        background-color: $theadBgColor;
      }
    }
    td,
    th {
      height: 30px !important;
      padding: 0 !important;
    }
    .el-cell {
      line-height: 30px !important;
      white-space: pre;
    }
    .el-cell--title {
      line-height: 30px !important;
    }
    tr:hover {
      background-color: #f5f7fa;
    }
    td.cell-checkbox .cell {
      text-overflow: initial;
    }
    th > .cell {
      padding-left: 5px;
      padding-right: 5px;
    }
    td .cell {
      padding-left: 5px;
      padding-right: 5px;
    }
  }

  .el-table__empty-block {
    height: 100%;
  }

  .el-table .treeColumn .cell,
  .treeColumn .pl-tree-cell {
    overflow: visible;
  }

  .link-line-heng {
    position: relative;
    width: 20px;
    height: 0px;
    border-bottom: 1px dashed #909399;
    top: 12px;
    left: -28px;
    &.short {
      width: 9px;
    }
  }
  .link-line-shu {
    width: 0;
    height: 29px;
    border-right: 1px dashed #909399;
    position: absolute;
    top: -28px;
  }

  .el-icon-circle-plus,
  .el-icon-remove {
    color: rgb(0, 177, 0);
  }
}
</style>