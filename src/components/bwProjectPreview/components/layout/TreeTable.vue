<template>
  <bw-layout :leftVisible="true" class="tree-table" v-loading="loading">
    <template #asideLeft>
      <div class="title">
        <i class="el-icon-menu"></i>
        <span>{{ treeName }}</span>
      </div>
      <div class="content">
        <Tree ref="myTree" :data="treeData" :defaultProps="defaultProps" :expandAll="true" @node-click="handleTreeClick" />
      </div>
    </template>
    <template #main>
      <div class="title">
        <i class="el-icon-coin"></i>
        <span>{{ tableName }}</span>
      </div>
      <div class="content" ref="mainCon">
        <div class="table-text-con" v-show="tableText.length > 0" ref="tableText">
          <div class="table-text-item" v-for="(item, index) in tableText" :key="index">
            <div class="name">{{ item.name }}</div>
            <div class="value">{{ item.value }}</div>
          </div>
        </div>
        <TreeTable rowId="guid" :loading="tableLoading" :headerData="headerData" :tableData="tableData" :tableHeight="tableHeight" :treeConfig="{
          children: 'children',
          iconClose: 'el-icon-circle-plus',
          line: 'true',
          iconOpen: 'el-icon-remove',
          expandAll: true,
        }" />
      </div>
    </template>
  </bw-layout>
</template>

<script>
import { costPreview } from '@/api/common'
import Tree from "../tree/Tree.vue";
import TreeTable from "../table/TreeTable.vue";
import BwLayout from "./Layout.vue";
import { getHeaderData } from "../../utils";
export default {
  name: "tree-table-layout",
  components: { Tree, TreeTable, BwLayout },
  props: {
    config: { type: Array, default: () => [] },
    path: { type: Object, default: () => { } },
    projectInfo: { type: Object, default: () => { } },
  },
  data() {
    return {
      loading: false,
      data: {},
      requestNum: 0,

      treeName: "", // 树标题
      treeData: [], // 树数据
      defaultProps: { children: "children", label: "name" }, // 树节点名称

      tableHeight: 0, // 表格高度
      tableLoading: false, // 表格loading
      tableName: "", // 表格标题
      headerData: [], // 表头数据
      tableData: [], // 表格数据
      tableText: [], // 表格顶部描述信息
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
    /**
     * 树节点点击
     * @param data 点击的数据
     */
    handleTreeClick(data, node) {
      const { type, tableHeader, rule, subData, readFirst } = data;
      // 点击的是有数据的菜单，则需恢复展开
      if (
        type === "tree-menu" &&
        rule !== "subTable" &&
        (tableHeader || readFirst)
      ) {
        node.expanded = true;
      }
      // 获取右侧数据
      if (
        type === "tree-item" ||
        ((tableHeader || readFirst) && rule !== "subTable")
      ) {
        this.getTableText(data); // 获取表格顶部描述信息
        const { parentName, linkUrl } = data;
        // 处理表头
        this.tableName = data.name;
        let name = data.name;
        if (readFirst) {
          // 读取子级第一条
          name = data.firstName;
          this.tableName = name;
        }
        this.headerData = this.getHeaderData(tableHeader, name);
        if (linkUrl) {
          // 请求接口获取数据
        } else {
          // 获取data中的数据
          const datas = this.data || {};
          if (subData) {
            // 动态数据
            const keyList = Object.keys(datas);
            keyList.forEach((key) => {
              if (key === parentName) {
                datas[key].tables.forEach((tables) => {
                  if (tables.name === name) {
                    this.tableData = tables.children || [];
                  }
                });
              }
            });
          } else {
            // 固定数据（工程费用）
            this.tableData = datas[name] || [];
          }
        }
        setTimeout(() => {
          this.getTableHeight();
        }, 100);
      }
    },
    // 获取表格描述的列表
    getTableText(data) {
      const list = [];
      if (data.tableText && data.tableText.length > 0) {
        const tableText = JSON.parse(JSON.stringify(data.tableText)) || [];
        for (let index = 0; index < tableText.length; index++) {
          const { filter, filterSource } = tableText[index];
          if (filter && filterSource) {
            // 过滤条件
            const result = this.getFilterResult(filter, filterSource);
            if (!result) {
              data.splice(index, 1);
              index--;
            }
          }
        }
        for (let index = 0; index < tableText.length; index++) {
          const { name, value, filterSource } = tableText[index];
          const item = { name, value: "" };
          item.value = this.getFilterResult(value, filterSource);
          list.push(item);
        }
      }
      this.tableText = list;
    },
    // 获取表头
    getHeaderData(headerData = [], tableName = "") {
      return getHeaderData(headerData, this.projectInfo, this.data, tableName);
    },
    // 获取过滤结果
    getFilterResult(filter, filterSource = []) {
      let condition = filter;
      // const { projectInfo } = this;
      if (filterSource) {
        filterSource.forEach((item, index) => {
          const str = `filterSource\\[${index}\\]`;
          const reg = new RegExp(str, "g"); // 通过RegExp使用变量
          const regor = new RegExp("or", "g"); // 通过RegExp使用变量
          condition = condition
            .replace(reg, "projectInfo")
            .replace(regor, "||");
        });
      }
      try {
        return eval(condition);
      } catch (error) {
        return condition;
      }
    },
    // 获取树级数据
    getTreeData(data) {
      for (let index = 0; index < data.length; index++) {
        const item = data[index];
        const { name, tableHeader, dataSource, filter, filterSource } = item;
        if (filter && filterSource) {
          // tree-menu过滤
          const result = this.getFilterResult(filter, filterSource);
          if (!result) {
            data.splice(index, 1);
            index--;
          }
        }
        if (item.rule === "subTable") {
          // 拼装动态数据
          const children = [];
          const datas = this.data || {};
          const keyList = Object.keys(datas);
          keyList.forEach((key) => {
            if (name === key) {
              const { tables } = datas[key];
              if (tables) {
                tables.forEach((list) => {
                  children.push({
                    type: "tree-item",
                    name: list.name,
                    tableHeader,
                    dataSource,
                    parentName: name,
                    subData: true,
                  });
                });
              }
            }
          });
          item.children = children;
        } else {
          // tree-item过滤
          const { children } = item;
          if (children) {
            for (let index = 0; index < children.length; index++) {
              const item = children[index];
              const { filter, filterSource } = item;
              if (filter && filterSource) {
                // 处理过滤数据
                const result = this.getFilterResult(filter, filterSource);
                if (!result) {
                  children.splice(index, 1);
                  index--;
                }
              }
            }
            children.sort(function (a, b) {
              return a.order - b.order;
            });
          }
        }
        if (item.readFirst) {
          item.tableHeader = [];
          item.getTableText = [];
          item.firstName = "";
          if (item.children && item.children.length > 0) {
            item.tableHeader = item.children[0].tableHeader
              ? JSON.parse(JSON.stringify(item.children[0].tableHeader))
              : [];
            item.getTableText = item.children[0].getTableText
              ? JSON.parse(JSON.stringify(item.children[0].getTableText))
              : [];
            item.firstName = item.children[0].name;
          }
        }
      }

      this.treeData = data.sort(function (a, b) {
        return a.order - b.order;
      });
      // console.log('解析树',this.treeData)
      // 默认点击第一个
      setTimeout(() => {
        this.findChildrenClick(this.treeData);
      }, 100);
    },
    // 源数据处理
    dataProcessing() {
      this.config.forEach((item) => {
        if (item.type === "tree") {
          this.treeName = item.name;
          const copyDataStr = JSON.stringify(item.children);
          const copyData = JSON.parse(copyDataStr);
          // console.log('原始配置',item)
          this.getTreeData(copyData);
        }
      });
    },
    /**
     * 找到子元素并点击
     * @param tree 树对象
     * @param data 树数据
     */
    findChildrenClick(data) {
      const myTree = this.$refs.myTree;
      const tree = myTree.$refs.tree;
      if (
        (data[0] && data[0].type !== "tree-menu") ||
        (data[0] && data[0].tableHeader && data[0].rule !== "subTable")
      ) {
        return tree.$children[0].handleClick();
      }
      if (data[0].children[0] && data[0].children[0].type !== "tree-menu") {
        return tree.$children[0].$children[1].handleClick();
      }
    },
    // 获取解析数据
    getData() {
      this.requestNum++;
      if (this.requestNum > 10) {
        this.loading = false;
        return;
      }
      this.loading = true;
      const { dataSource } = this.config[0] || {};
      const { url, params } = this.path.data;
      costPreview(Object.assign(params, { dataSource })).then((res) => {
        if (res.data.projectData) {
          this.data = res.data.projectData;
          setTimeout(() => {
            this.dataProcessing();
          }, 0);
          this.loading = false;
        } else {
          // 如果没请求到数据完间隔一秒再次请求
          setTimeout(() => {
            this.getData();
          }, 2000);
        }
      })
        .catch((e) => {
          this.$message.error(e.errorMsg);
          this.loading = false;
        });
    },
    getTableHeight() {
      this.tableHeight =
        this.$refs.mainCon.offsetHeight - this.$refs.tableText.offsetHeight - 1;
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
::v-deep.tree-table {
  height: 100%;
  width: 100%;
  display: flex;
  padding: 10px;

  .layout-left-aside-content {
    .content {
      height: calc(100% - 30px);
      overflow: auto;
    }
  }

  .title {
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

  .layout-main .content {
    height: calc(100% - 30px);
  }

  .table-text-con {
    padding: 5px 10px;

    .table-text-item {
      display: flex;
      line-height: 20px;
    }
  }
}
</style>
