<!-- 技经参数 - 动态列表模板 -->
<template>
  <div class="more-list">
    <template v-for="(group, groupIndex) in itemList">
      <div class="more-list_item" :key="groupIndex">
        <div class="title">{{ group.name }}</div>
        <div class="content">
          <Table :headerData="headerData" :tableData="group.data" />
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { costPreview } from '@/api/common'
// import ProjectInfoTable from "../table/ProjectInfoTable.vue";
import Table from "../table/TreeTable.vue";
import { getHeaderData } from "../../utils";

export default {
  name: "info-layout",
  components: {
    // ProjectInfoTable,
    Table,
  },
  props: {
    path: { type: Object, default: () => ({}) }, // 请求参数
    data: { type: Object, default: () => ({}) }, // 节点数据
    parentData: { type: Object, default: () => ({}) }, // 父集节点数据
    projectInfo: { type: Object, default: () => ({}) }, // 工程属性数据
  },
  data() {
    return {
      loading: false,
      requestNum: 0,
      itemList: [],
      headerData: [],
    };
  },
  methods: {
    // 获取表头
    getHeaderData(headerData = []) {
      return getHeaderData(headerData);
    },
    // 获取表数据
    getTableData(group) {
      const { dataSource } = group;
      // 判断数据源是否为projectInfo
      if (dataSource === "projectInfo") {
        const list = this.projectInfo[group.name];
        if (list && Array.isArray(list)) {
          return list;
        } else {
          return [this.projectInfo];
        }
      } else {
        const { parentName, name } = group;
        const { name: topName } = this.parentData;
        if (this.data) {
          const allResult = this.data[topName];
          if (allResult && topName) {
            const parent = allResult[parentName] || {};
            const result = parent[name];
            if (result && Array.isArray(result)) {
              return result;
            } else {
              return result ? [result] : [];
            }
          }
        }
      }
    },
    // 源数据处理
    dataProcessing(result) {
      const keyList = Object.keys(result);
      const itemList = [];
      keyList.forEach((item) => {
        itemList.push({ name: item, data: result[item] });
      });
      this.itemList = itemList;
      // 获取表头
      const { tableHeader } = this.data;
      this.headerData = this.getHeaderData(tableHeader);
    },
    // 获取解析数据
    getData() {
      this.requestNum++;
      if (this.requestNum > 10) {
        this.loading = false;
        return;
      }
      this.loading = true;
      const { url, params } = this.path.data;
      const { dataSource, parentName, name } = this.data;
      costPreview(Object.assign(params, { dataSource })).then((res) => {
          const { projectData } = res.data;
          if (projectData) {
            const parent = projectData[parentName] || {};
            const result = parent[name];
            this.dataProcessing(result);
            this.loading = false;
          } else {
            // 如果没请求到数据完间隔一秒再次请求
            setTimeout(() => {
              this.getData();
            }, 2000);
          }
        })
        .catch((e) => {
          this.loading = false;
          this.$message.error(e.errorMsg);
        });
    },
  },
  mounted() {
    this.getData();
  },
};
</script>

<style scoped lang="scss">
.more-list {
  overflow-y: auto;
}
.more-list_item {
  margin-bottom: 15px;
  &:last-child {
    margin-bottom: 0;
  }

  .title {
    font-size: 16px;
    font-weight: bold;
    line-height: 30px;
    border-bottom: 1px solid #999;
  }

  .content {
    padding: 5px 0;
  }
}
</style>
