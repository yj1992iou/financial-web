<template>
  <div class="table-box" :class="{ 'table-layout': type === 'first' }">
    <TreeTable rowId="guid" :loading="tableLoading" :headerData="headerData" :tableData="tableData" :tableHeight="tableHeight" :treeConfig="{
      children: 'children',
      iconClose: 'el-icon-circle-plus',
      line: 'true',
      iconOpen: 'el-icon-remove',
      expandAll: true,
    }" />
  </div>
</template>

<script>
import { costPreview } from '@/api/common'
import TreeTable from "../table/TreeTable.vue";
import { getHeaderData } from "../../utils";
export default {
  name: "table-layout",
  components: { TreeTable },
  props: {
    config: { type: Object, default: () => ({}) },
    path: { type: Object, default: () => ({}) },
    type: { type: String, default: "" },
    projectInfo: { type: Object, default: () => ({}) },
  },
  data() {
    return {
      requestNum: 0,
      data: {},
      tableHeight: 0, // 表格高度
      tableLoading: false, // 表格loading
      headerData: [], // 表头数据
      tableData: [], // 表格数据
    };
  },
  watch: {
    path: {
      handler(value) {
        if (value) {
          this.getData(); // 初始化数据
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    // 源数据处理
    dataProcessing() {
      const { name, tableHeader, parentName } = this.config;
      this.headerData = this.getHeaderData(tableHeader);
      if (parentName) {
        // 有parentName为二级菜单
        this.tableData = this.data[parentName][name] || [];
      } else {
        this.tableData = Object.keys(this.data).length > 0 ? this.data : [];
      }
    },
    // 获取表头
    getHeaderData(headerData = []) {
      return getHeaderData(headerData, this.projectInfo);
    },
    // 获取解析数据
    getData() {
      this.requestNum++;
      if (this.requestNum > 10) {
        this.tableLoading = false;
        return;
      }
      this.tableLoading = true;
      const { dataSource } = this.config || {};
      const { url, params } = this.path.data;
      costPreview(Object.assign(params, { dataSource })).then((res) => {
        const { projectData } = res.data;
        if (projectData) {
          this.data = projectData;
          setTimeout(() => {
            this.dataProcessing();
          }, 0);
          this.tableLoading = false;
        } else {
          // 如果没请求到数据完间隔一秒再次请求
          setTimeout(() => {
            this.getData();
          }, 2000);
        }
      })
        .catch((e) => {
          this.$message.error(e.errorMsg);
          this.tableLoading = false;
        });
    },
    cellStyle({ row, column }) {
      // 将0.0置为空
      // const { property } = column
      // if (row[property] === '0.0') {
      //   row[property] = ''
      // }
    },
    getTableHeight() {
      const num = this.type === "first" ? 94 : 134;
      this.tableHeight = window.innerHeight - num;
    },
  },
  mounted() {
    this.getTableHeight();
    window.addEventListener("resize", this.getTableHeight);
    this.$on("hook:destroyed", () => {
      window.removeEventListener("resize", this.getTableHeight);
    });
  },
};
</script>

<style scoped lang="scss">
.table-box {
  width: 100%;
  position: relative;
}

.table-layout {
  padding: 10px;
}
</style>
