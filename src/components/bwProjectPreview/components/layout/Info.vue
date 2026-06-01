<!-- 工程信息 - 工程属性 -->
<template>
  <div class="project-properties">
    <template v-for="(group, groupIndex) in config">
      <div v-if="dataFilter(group)" class="project-properties_item" :key="groupIndex">
        <div class="title" v-if="group.type === 'title'">{{ group.name }}{{ group.unit ? group.unit : '' }}</div>
        <div class="content">
          <ProjectInfoTable v-if="group.children" :rowNum="rowNum" :config="group.children" :data="projectInfo" />
          <!-- <Table v-else :headerData="getHeaderData(group.tableHeader)" :tableData="getTableData(group)" /> -->
          <Table v-else :headerData="getHeaderData(group.tableHeader)" :tableData="getTableData(group)" :tableHeight="getTableHeight(group)" />
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { costPreview } from '@/api/common'
import ProjectInfoTable from "../table/ProjectInfoTable.vue";
import Table from "../table/TreeTable.vue";
import { getHeaderData } from "../../utils";
export default {
  name: "info-layout",
  components: {
    ProjectInfoTable,
    Table,
  },
  props: {
    config: { type: Array, default: () => [] },
    path: { type: Object, default: () => ({}) },
    fileId: { type: String, default: '' },
    projectInfo: { type: Object, default: () => ({}) },
    parentData: { type: Object, default: () => ({}) },
  },
  data() {
    return {
      loading: false,
      rowNum: 3,
      requestNum: 0,
      data: {},
    };
  },
  mounted() {
    const { dataSource } = this.parentData;
    if (dataSource && dataSource !== "projectInfo") {
      this.getData(dataSource);
    }
  },
  methods: {
    dataFilter(item) {
      if (!this.projectInfo) {
        return false;
      }
      const { filter, filterSource } = item;
      if (filter && filterSource) {
        let condition = filter;
        filterSource.forEach((item, index) => {
          const str = `filterSource\\[${index}\\]`;
          const reg = new RegExp(str, "g");
          const regor = new RegExp("or", "g");
          condition = condition
            .replace(reg, "this.projectInfo")
            .replace(regor, "||");
        });
        return eval(condition);
      } else {
        return true;
      }
    },
    getHeaderData(headerData) {
      return getHeaderData(headerData);
    },
    getTableHeight(group) {
      const result = this.getTableData(group);
      if (result) {
        return (result.length + 1) * 30 + 1;
      }
    },
    getTableData(group) {
      const { dataSource } = group;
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
    getData(dataSource) {
      this.requestNum++;
      if (this.requestNum > 10) {
        this.loading = false;
        return;
      }
      this.loading = true;
      const { url, params } = this.path.data;
      costPreview(Object.assign(params, { dataSource })).then((res) => {
          const { projectData } = res.data;
          if (projectData) {
            this.data = projectData;
            this.loading = false;
          } else {
            // 如果没请求到数据完间隔一秒再次请求
            setTimeout(() => {
              this.getData(dataSource);
            }, 2000);
          }
        })
        .catch((e) => {
          this.loading = false;
          this.$message.error(e.errorMsg);
        });
    },
  },
};
</script>

<style scoped lang="scss">
.project-properties {
  overflow-y: auto;
}

.project-properties_item {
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
