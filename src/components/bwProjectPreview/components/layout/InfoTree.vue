<!-- 工程信息 - 线路参数 -->
<template>
  <div class="project-properties">
    <template v-for="(group, groupIndex) in config">
      <div v-if="dataFilter(group)" class="project-properties_item" :key="groupIndex">
        <div class="title" v-if="group.type === 'title'">
          {{ group.name }}{{ group.unit ? group.unit : "" }}
        </div>
        <div class="content">
          <ProjectInfoTable v-if="group.children" :rowNum="rowNum" :config="group.children" :data="projectInfo" />
          <Table v-else rowId="guid" :headerData="getHeaderData(group.tableHeader)" :tableData="getTableData(group)" :tableHeight="getTableHeight(group)" :treeConfig="{
              children: 'children',
              iconClose: 'el-icon-circle-plus',
              line: 'true',
              iconOpen: 'el-icon-remove',
              expandAll: true,
            }" />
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
    config: { type: Array, default: () => [] }, // 配置
    path: { type: Object, default: () => ({}) }, // 请求参数
    projectInfo: { type: Object, default: () => ({}) }, // 工程属性数据
    parentData: { type: Object, default: () => ({}) }, // 父集节点数据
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
    // 条件过滤
    dataFilter(item) {
      if (!this.projectInfo) {
        return false;
      }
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
        // const { projectInfo } = this;
        return eval(condition);
      } else {
        return true;
      }
    },
    // 获取表头
    getHeaderData(headerData) {
      return getHeaderData(headerData);
    },
    getTableHeight(group) {
      return 20000;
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
            let result = parent[name];
            if (result && Array.isArray(result)) {
              const levelArr = [];
              const treeTable = [];
              result.forEach((item, index) => {
                item.guid = index;
                if (item.父级 === "1") {
                  item.children = [];
                  for (let i = 0; i < result.length; i++) {
                    if (i > index) {
                      if (result[i].父级 === "1") {
                        break;
                      } else {
                        item.children.push(result[i]);
                      }
                    }
                  }
                  levelArr.push(index);
                  treeTable.push(item);
                }
              });
              if (name === "综合地形比例") {
                const tp = {
                  名称: "批量设置综合地形比例",
                  guid: "-1",
                  children: treeTable,
                };
                result = [tp];
              } else if (name === "运输设置") {
                const tp = {
                  运输类型: "批量设置运输",
                  guid: "-1",
                  children: treeTable,
                };
                result = [tp];
              } else if (name === "土质比例") {
                result = treeTable;
              }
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
::v-deep.plTableBox {
  height: auto !important;
  .el-table,
  .el-table__body-wrapper,
  .el-table__virtual-wrapper {
    height: auto !important;
  }
}
</style>
