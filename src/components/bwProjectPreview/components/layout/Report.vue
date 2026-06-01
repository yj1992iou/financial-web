<template>
  <bw-layout :leftVisible="true" class="report" v-loading="pageLoading">
    <template #asideLeft>
      <div class="report-title">
        <i class="el-icon-menu"></i>
        <span>报表名称</span>
      </div>
      <div class="content">
        <Tree ref="reportTree" :data="treeData" :expandAll="true" :defaultProps="defaultProps" @node-click="handleTreeClick" />
      </div>
    </template>
    <template #main>
      <div class="report-title">
        <i class="el-icon-tickets"></i>
        <span>{{ reportName }}</span>
      </div>
      <div class="content">
        <ReportView :reportInfo="reportInfo" :ids="ids" ref="reportView" />
      </div>
    </template>
  </bw-layout>
</template>

<script>
import { costPreview } from '@/api/common'
import BwLayout from "./Layout.vue";
import Tree from "../tree/Tree.vue";
import ReportView from "../report/ReportView.vue";
import ReportUtils from "../report/controller/reportUtilsService";
export default {
  name: "report-layout",
  components: { Tree, ReportView, BwLayout },
  props: {
    config: { type: Object, default: () => ({}) },
    path: { type: Object, default: () => ({}) },
  },
  data() {
    return {
      pageLoading: false,
      reportLoading: false,
      requestNum: 0,

      reportMenu: {}, // 报表菜单总数据
      data: {},
      treeData: [], // 树数据
      defaultProps: {
        // 树节点名称
        children: "children",
        label: "name",
      },

      reportName: "", // 选中报表名称
      ids: [], // 选中的报表
      currentNode: {}, // 当前选中节点
      reportInfo: {
        dpi: [],
        reportConfig: {}, // 生成报表模型
        report: {}, // 报表配置
        variableList: {}, // 变量列表
      },
    };
  },
  watch: {
    reportName: {
      handler(value) {
        if (value) {
          if (!this.reportInfo.report[value]) {
            this.getReport(value);
          } else {
            this.ids = [value];
          }
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    // 树节点点击
    handleTreeClick(data, node) {
      if (data.是否报表 === "False") {
        // 选中文件夹
        node.isCurrent = false;
        this.currentNode.isCurrent = true;
      } else {
        // 选中报表
        if (data.name !== this.currentNode.name) {
          // 若点击节点为当前节点不做操作
          this.currentNode.isCurrent = false;
          this.currentNode = node;
          this.currentNode.name = data.name;
          this.reportName = data.name;
        }
      }
    },
    // 初始化报表配置
    initReportInfo(variables) {
      this.reportInfo.reportConfig = {};
      const variableList = {};
      if (variables) {
        variables.rows.forEach((item) => {
          variableList[item.itemMap.Name] = item.itemMap.Value;
        });
      }
      this.reportInfo.variableList = variableList;
      this.reportInfo.dpi = ReportUtils.getDPI();
      this.dataProcessing();
    },
    // 数据初始化
    dataProcessing() {
      const { name } = this.config;
      if (this.reportMenu && this.reportMenu[name]) {
        this.treeData = this.initReportTree(
          JSON.parse(JSON.stringify(this.reportMenu[name]))
        ); // 左侧树
        console.log(this.treeData);
        const reportTree = this.$refs.reportTree;
        this.$nextTick(() => {
          this.findFirstReportClick(reportTree, this.treeData); // 默认选中第一个报表
        });
      }
    },
    // 加载报表树
    initReportTree(tree) {
      if (!tree.length) return [];
      const newArr = tree.filter((item) => {
        return ReportUtils.checkTreeIsShow(item) && item.bk !== "True";
      });
      return newArr.map((item) => {
        item.name = item.显示名称 || item.名称;
        if (item.children) {
          item.children = this.initReportTree(item.children);
        }
        return item;
      });
    },
    // 找到第一个报表选中
    findFirstReportClick(tree, data) {
      if (data.length > 0) {
        if (data[0].是否报表 === "True") {
          // 一级
          tree.$children[0].$children[0].handleClick();
        } else if (data[0].children[0].是否报表 === "True") {
          tree.$children[0].$children[0].$children[1].handleClick();
        } else if (data[0].children[0].children[0].是否报表 === "True") {
          tree.$children[0].$children[0].$children[1].$children[1].handleClick();
        }
      }
    },
    getMenu() {
      this.requestNum++;
      if (this.requestNum > 10) {
        this.pageLoading = false;
        this.$message({ type: "error", message: "请求失败！" });
        return;
      }
      this.pageLoading = true;
      const { url, params } = this.path.data;
      costPreview(Object.assign(params, { dataSource: this.config.dataSource })).then((res) => {
        const { projectData } = res.data;
        if (projectData) {
          this.reportMenu[this.config.name] = projectData;
          this.getVat();
        } else {
          // 如果没请求到数据完间隔一秒再次请求
          setTimeout(() => {
            this.getMenu();
          }, 2000);
        }
      })
        .catch((e) => {
          this.$message({ type: "error", message: "请求失败！" });
          console.error(e);
        });
    },
    // 获取变量表
    getVat() {
      this.requestNum++;
      if (this.requestNum > 20) {
        this.pageLoading = false;
        return;
      }
      const { url, params } = this.path.data;
      costPreview(Object.assign(params, { dataSource: "report.变量表" })).then((res) => {
        const { projectData } = res.data;
        if (projectData) {
          this.initReportInfo(projectData);
          this.pageLoading = false;
        } else {
          setTimeout(() => {
            this.getVat();
          }, 2000);
        }
      });
    },
    // 获取报表数据
    getReport(reportName) {
      this.reportLoading = true;
      const { url, params } = this.path.data;
      costPreview(Object.assign(params, { dataSource: `report.${reportName}` })).then((res) => {
        this.reportInfo.report[reportName] = res.data.projectData;
        if (res.data.projectData.tag === "rule") {
          this.getReportSpan(reportName); // 数据报表获取合并单元格数据
        } else {
          this.ids = [reportName];
        }
      })
        .catch((e) => {
          this.$message({ type: "error", message: "请求失败！" });
          console.error(e);
        })
        .finally(() => {
          this.reportLoading = false;
        });
    },
    // 获取报表数据(合并数据)
    getReportSpan(reportName) {
      const { url, params } = this.path.data;
      costPreview(Object.assign(params, {
        dataSource: `report.${reportName}_SPAN`,
      })).then((res) => {
        this.reportInfo.report[reportName + "_SPAN"] = res.data.projectData;
      })
        .catch((e) => {
          this.$message({ type: "error", message: "请求失败！" });
          console.error(e);
        })
        .finally(() => {
          this.ids = [reportName];
        });
    },
  },
  mounted() {
    this.getMenu();
  },
};
</script>

<style scoped lang="scss">
::v-deep.report {
  .layout-left-aside-content {
    .content {
      height: calc(100% - 30px);
      overflow: auto;
    }
  }

  .bw-tree {
    overflow: hidden;
    height: 100%;
    overflow: auto;
  }

  .layout-main {
    .content {
      height: calc(100% - 30px);
    }
  }

  .report-title {
    height: 30px;
    display: flex;
    align-items: center;
    border-bottom: 1px dashed #ebeef5;

    i {
      font-size: 16px;
      color: #409eff;
      margin: -1px 2px 0 5px;
    }
  }
}
</style>
