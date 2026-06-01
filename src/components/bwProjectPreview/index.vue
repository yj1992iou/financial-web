<!-- Created by xxy on 2022/06/13. 工程查看 -->
<template>
  <div class="project-view" v-loading="pageLoading" element-loading-text="在线预览正在生成中..." element-loading-background="rgba(0, 0, 0, 0.8)">
    <div class="project-view__bar">
      <div class="title" :title="barData.title">{{ barData.title }}</div>
      <div class="user" :title="barData.name">所有者：{{ barData.name }}</div>
    </div>
    <div class="project-view__main" v-loading="tableLoading">
      <!-- 解析成功 -->
      <el-tabs v-if="!pageLoading && !pageError" type="border-card" v-model="tabName" @tab-click="handleTabClick">
        <!-- 一级菜单 -->
        <template v-for="(item, index) in configList">
          <el-tab-pane v-if="dataFilter(item)" :label="item.name" :name="item.name" :key="index" :index="item.index">
            <template v-if="item.name == tabName">
              <!-- 有二级菜单展示二级菜单 -->
              <template v-if="item.children && !item.template">
                <el-tabs class="sub_tabs" v-model="subTabName" @tab-click="handleSubTabClick">
                  <template v-for="(subItem, subIndex) in item.children">
                    <el-tab-pane v-if="dataFilter(subItem)" :key="subIndex" :label="subItem.name" :name="subItem.name" :class="{ info: ['info', 'moreList', 'info-tree'].includes(subItem.template) }">
                      <template v-if="subItem.name == subTabName">
                        <Info v-if="subItem.template === 'info'" :config="subItem.children" :path="path" :parentData="item" :projectInfo="data.projectInfo" />
                        <InfoTree v-if="subItem.template === 'info-tree'" :config="subItem.children" :path="path" :parentData="item" :projectInfo="data.projectInfo" />
                        <MoreList v-if="subItem.template === 'moreList'" :path="path" :data="subItem" :parentData="item" :projectInfo="data.projectInfo" />
                        <TreeTable v-if="subItem.template === 'tree-table'" :config="subItem.children" :path="path" :projectInfo="data.projectInfo" />
                        <Table v-if="subItem.template === 'table'" :config="subItem" :path="path" type="second" :projectInfo="data.projectInfo" />
                        <Report v-if="subItem.template === 'report'" :config="subItem" :path="path" />
                      </template>
                    </el-tab-pane>
                  </template>
                </el-tabs>
              </template>

              <!-- 没有二级菜单直接展示内容 -->
              <template v-else>
                <Info v-if="item.template === 'info'" :config="item.children" :path="path" :projectInfo="data.projectInfo" />
                <InfoTree v-if="item.template === 'info-tree'" :config="item.children" :path="path" :projectInfo="data.projectInfo" />
                <TreeTable v-if="item.template === 'tree-table'" :config="item.children" :path="path" :projectInfo="data.projectInfo" />
                <Table v-if="item.template === 'table'" :config="item" :path="path" type="first" :projectInfo="data.projectInfo" />
                <Report v-if="item.template === 'report'" :config="item.children" :path="path" />
              </template>
            </template>
          </el-tab-pane>
        </template>
      </el-tabs>

      <!-- 解析失败 -->
      <div class="preview_error" v-if="pageError">
        <!-- <div class="preview_error_img"></div> -->
        <el-empty description="操作失败，请稍后重试"></el-empty>
        <!-- <div class="preview_error_txt">操作失败，请稍后重试</div> -->
      </div>
    </div>
  </div>
</template>

<script>
import { costPreview, costMenus } from '@/api/common'
import { Tabs, TabPane } from "element-ui";
import Info from "./components/layout/Info.vue";
import InfoTree from "./components/layout/InfoTree.vue";
import MoreList from "./components/layout/MoreList.vue";
import TreeTable from "./components/layout/TreeTable.vue";
import Table from "./components/layout/Table.vue";
import Report from "./components/layout/Report.vue";
export default {
  name: "project-view",
  components: {
    "el-tabs": Tabs,
    "el-tab-pane": TabPane,
    Info,
    InfoTree,
    MoreList,
    TreeTable,
    Table,
    Report,
  },
  props: {
    path: {
      type: Object,
      default: () => ({
        data: { url: "", params: {} },
        menu: { url: "", params: {} },
      }),
      required: true,
    },
  },
  data() {
    return {
      config: [], // 配置
      data: {}, // 数据
      requestNum: 0,

      pageLoading: true, // 页面loading
      pageError: false, // 解析失败标记
      tableLoading: false, // 表格loading

      barData: { title: "", name: "admin" },
      configList: [], // 配置项数组

      tabName: "", // 一级菜单
      subTabName: "", // 二级菜单
    };
  },
  watch: {
    path: {
      handler(value) {
        if (value) {
          this.getConfig(); // 初始化数据
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    // 一级菜单
    handleTabClick(tab) {
      this.tabName = tab.name; // 设置一级菜单
      const index = tab.$attrs.index;
      const { children } = this.configList[index];
      if (children && children.length > 0) {
        this.subTabName = this.getSubName(children); // 设置默认二级菜单
      } else {
        this.subTabName = ""; // 重置二级菜单
      }
    },
    // 获取存在的二级菜单中的第一项
    getSubName(list) {
      let name = "";
      list.forEach((item) => {
        if (!name && this.dataFilter(item)) {
          name = item.name;
        }
      });
      return name;
    },
    // 二级菜单
    handleSubTabClick(tab) {
      this.subTabName = tab.name; // 重置二级菜单
    },
    /**
     * 条件过滤
     */
    dataFilter(item) {
      if (!(this.data && this.data.projectInfo)) {
        return false;
      }
      const { filter, filterSource } = item;
      if (filter && filterSource) {
        let condition = filter;
        filterSource.forEach((item, index) => {
          const str = `filterSource\\[${index}\\]`;
          const reg = new RegExp(str, "g"); // 通过RegExp使用变量
          condition = condition.replace(reg, "this.data['" + item + "']");
        });
        return eval(condition);
      } else {
        return true;
      }
    },
    /**
     * 数据重组
     */
    dataRestructure(list) {
      try {
        const treeList = [];
        // 先将菜单按order排序
        list.sort(function (a, b) {
          return a.order - b.order;
        });
        // 合并有相同一级菜单项
        list.forEach((element) => {
          let flag = true;
          treeList.forEach((item) => {
            if (element.name === item.name && element.type === item.type) {
              item.children.push(element.children[0]);
              item.children.sort(function (a, b) {
                return a.order - b.order;
              });
              flag = false;
            }
          });
          if (flag) {
            treeList.push(element);
          }
        });
        treeList.forEach((element, index) => {
          element.index = index;
        });
        this.configList = treeList;
        if (this.configList.length > 0) {
          this.tabName = this.configList[0].name; // 设置默认一级菜单
          if (
            this.configList[0].children &&
            this.configList[0].children.length > 0
          ) {
            this.subTabName = this.configList[0].children[0].name; // 设置默认二级菜单
          }
        }
      } catch (error) {
      }
    },
    /**
     * 获取预览配置
     */
    getConfig() {
      costMenus(this.path.menu.params).then((res) => {
          if (res) {
            const { fileName, menus } = res.data;
            this.barData.title = fileName;
            this.config = menus;
            this.dataRestructure(this.config); // 处理配置
            this.getData();
          }
        })
        .catch(() => {
          this.pageLoading = false;
          this.pageError = true;
        });
    },
    /**
     * 获取解析数据
     */
    getData() {
      this.requestNum++;
      if (this.requestNum > 10) {
        this.pageLoading = false;
        this.pageError = true;
        return;
      }
      const params = Object.assign(
        { dataSource: "projectInfo" },
        { ...this.path.data.params }
      );
      costPreview(params).then((res) => {
          if (res.data.projectData) {
            try {
              this.data.projectInfo = res.data.projectData;
            } catch (error) {
              console.error('error', error);
            }
            this.pageLoading = false;
            this.pageError = false;
          } else {
            // 如果没请求到数据完间隔一秒再次请求
            setTimeout(() => {
              this.getData();
            }, 2000);
          }
        })
        .catch(() => {
          this.pageLoading = false;
          this.pageError = true;
        });
    },
  },
};
</script>

<style scoped lang="scss">
.project-view {
  height: 100%;
  width: 100%;
  background-color: #fff;

  .project-view__bar {
    height: 42px;
    background: #f1f4f7;
    padding: 0 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .title,
    .user {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .title {
      flex: 1;
    }

    .user {
      min-width: 120px;
      max-width: 200px;
      margin-left: 20px;
      display: none;
    }
  }
}

.project-view__main {
  height: calc(100% - 42px);

  .el-tabs,
  .el-tab-pane,
  .sub_tabs {
    height: 100%;
  }

  ::v-deep .el-tabs__header {
    margin-bottom: 0;
  }

  ::v-deep .el-tabs__content {
    padding: 0;
    height: calc(100% - 40px);
  }

  .sub_tabs .el-tab-pane {
    padding: 10px;
  }

  .sub_tabs .info.el-tab-pane {
    overflow: auto;
  }
}

.tab_container {
  height: 100%;
  padding: 10px;
}

.sub_tabs {
  .sub_tabs_label {
    display: flex;
    align-items: center;
  }

  .sub_tabs_container {
    height: 100%;
  }

  ::v-deep .el-tabs__nav-scroll {
    padding: 0 20px;
  }
}

.selector {

  .first,
  .second {
    display: flex;
    line-height: 25px;

    div {
      user-select: none;
      margin-right: 10px;
      cursor: pointer;

      &.active {
        color: #027aff;
      }
    }
  }

  .second {
    margin-bottom: 5px;
  }
}

.project-view__main__tree {
  width: 240px;
}

.preview_error {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.preview_error_img {
  height: 170px;
  width: 320px;
  background: url("./images/error.png") no-repeat center;
  margin-bottom: 10px;
}

.preview_error_txt {
  font-size: 14px;
  line-height: 25px;
  color: #5ad39e;
  font-weight: bold;
  margin-bottom: 20px;
}</style>
