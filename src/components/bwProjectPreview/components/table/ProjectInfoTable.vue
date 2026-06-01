<!-- Created by xxy on 2021/10/20. 工程信息对比表格组件 -->
<template>
  <el-table v-if="showData.length > 0" :data="showData" border :show-header="false" :cell-style="{ borderColor:'#e6e6e6' }">
    <template v-for="(item, index) in headerData">
      <el-table-column :key="index" :prop="item.prop" :min-width="item.width || ''" :align="item.align || 'left'" :header-align="item.headerAlign || 'center'" show-overflow-tooltip></el-table-column>
    </template>
  </el-table>
</template>

<script>
import { Table, TableColumn } from "element-ui";
export default {
  name: "project-detail-table",
  components: {
    "el-table": Table,
    "el-table-column": TableColumn,
  },
  props: {
    config: { type: Array, default: () => [] },
    data: { type: Object, default: () => ({}) },
    dataSource: { type: String, default: "projectInfo" },
    rowNum: { type: Number, default: 2 },
  },
  data() {
    return {
      showData: [], // 展示数据
      headerData: [], // 表头
      isString: false,
    };
  },
  watch: {
    data: {
      handler(value) {
        if (value && this.config && this.config.length > 0) {
          this.dataProcessing();
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    /**
     * 条件过滤
     */
    dataFilter(item) {
      const { filter, filterSource } = item;
      if (filter && filterSource) {
        let condition = filter;
        filterSource.forEach((item, index) => {
          const str = `filterSource\\[${index}\\]`;
          const reg = new RegExp(str, "g"); // 通过RegExp使用变量
          const regor = new RegExp("or", "g"); // 通过RegExp使用变量
          condition = condition
            .replace(reg, "projectInfo")
            .replace(regor, "||");
        });
        const projectInfo = this.data;
        return eval(condition);
      } else {
        return true;
      }
    },
    /**
     * 源数据处理
     */
    dataProcessing() {
      const arr = [];
      const tableArr = [];
      this.config.forEach((item) => {
        const { prop, name, unit, type } = item;
        const valueKey = prop || name;
        if (type === "key" && this.dataFilter(item)) {
          arr.push({
            name: `${name}${unit || ""}`,
            value: this.data[valueKey],
          });
        }
      });
      // 循环次数
      const frequency = Math.ceil(arr.length / this.rowNum);
      // 表头
      if (this.rowNum === 3) {
        this.headerData = [
          { prop: "prop_0", width: "16%", align: "" },
          { prop: "prop_1", width: "17.33%", align: "" },
          { prop: "prop_2", width: "16%", align: "" },
          { prop: "prop_3", width: "17.33%", align: "" },
          { prop: "prop_4", width: "16%", align: "" },
          { prop: "prop_5", width: "17.34%", align: "" },
        ];
      }
      if (this.rowNum === 2) {
        this.headerData = [
          { prop: "prop_0", width: "18%", align: "" },
          { prop: "prop_1", width: "32%", align: "" },
          { prop: "prop_2", width: "18%", align: "" },
          { prop: "prop_3", width: "32%", align: "" },
        ];
      }
      if (this.rowNum === 1) {
        this.headerData = [
          { prop: "prop_0", width: "20%", align: "right" },
          { prop: "prop_1", width: "80%", align: "" },
        ];
      }
      // 表数据
      for (let index = 0; index < frequency; index++) {
        if (this.rowNum === 3) {
          tableArr.push({
            prop_0: arr[index * 3] ? arr[index * 3].name : "",
            prop_1: arr[index * 3] ? arr[index * 3].value : "",
            prop_2: arr[index * 3 + 1] ? arr[index * 3 + 1].name : "",
            prop_3: arr[index * 3 + 1] ? arr[index * 3 + 1].value : "",
            prop_4: arr[index * 3 + 2] ? arr[index * 3 + 2].name : "",
            prop_5: arr[index * 3 + 2] ? arr[index * 3 + 2].value : "",
          });
        }
        if (this.rowNum === 2) {
          tableArr.push({
            prop_0: arr[index * 2] ? arr[index * 2].name : "",
            prop_1: arr[index * 2] ? arr[index * 2].value : "",
            prop_2: arr[index * 2 + 1] ? arr[index * 2 + 1].name : "",
            prop_3: arr[index * 2 + 1] ? arr[index * 2 + 1].value : "",
          });
        }
        if (this.rowNum === 1) {
          tableArr.push({ prop_0: arr[index].name, prop_1: arr[index].value });
        }
      }
      this.showData = tableArr;
    },
  },
};
</script>

<style scoped lang="scss">
$moreGrayWordsColor: #909399; /* 更灰色文字 */
.el-table {
  font-size: 12px;
  ::v-deep {
    td {
      height: 30px;
      padding: 0;
      &:nth-child(odd) {
        font-weight: bold;
        color: $moreGrayWordsColor;
        background-color: #f5f7fa !important;
        .cell {
          padding: 0 5px !important;
        }
        &:hover {
          background-color: #f5f7fa !important;
        }
      }
      &:nth-child(even) {
        background-color: #fff !important;
        .cell {
          padding: 0 5px !important;
        }
        &:hover {
          background-color: #fff !important;
        }
      }
    }
  }
}
</style>
