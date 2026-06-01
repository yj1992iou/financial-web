<!-- Created by xxy on 2020/11/6. 树组件 -->
<template>
  <div class="bw-tree">
    <el-tree ref="tree" highlight-current :data="data" :props="defaultProps" :node-key="nodeKey" :default-expanded-keys="defaultExpanded" :default-expand-all="expandAll" :expand-on-click-node="expandClickNode" @node-click="handleNodeClick">
      <span class="span-ellipsis" slot-scope="{ node }">
        <span :title="node.label">{{ node.label }}</span>
      </span>
    </el-tree>
  </div>
</template>

<script>
import { Tree } from "element-ui";
export default {
  name: "bw-tree",
  components: { "el-tree": Tree },
  props: {
    data: { type: Array, default: () => [] },
    defaultProps: {
      type: Object,
      default: () => ({
        children: "children",
        label: "label",
        iconClose: "el-icon-circle-plus",
        iconOpen: "el-icon-remove",
      }),
    },
    nodeKey: { type: String, default: "" },
    defaultExpanded: { type: Array, default: () => [] },
    expandAll: { type: Boolean, default: false },
    expandClickNode: { type: Boolean, default: true },
  },
  data() {
    return {};
  },
  methods: {
    // 树节点点击
    handleNodeClick(data, node) {
      this.$emit("node-click", data, node);
    },
  },
};
</script>

<style scoped lang="scss">
.bw-tree {
  overflow: hidden;
}

::v-deep {
  .el-tree {
    .el-tree-node__expand-icon.expanded {
      transform: rotate(0);
    }
    .el-tree-node__expand-icon.expanded.el-icon-caret-right:before {
      content: "\e7a2";
    }
    .el-icon-caret-right:before {
      content: "\e7a0";
    }
  }
  .el-tree-node {
    position: relative;
    // padding-left: 16px;
  }

  .el-tree-node__children {
    padding-left: 16px;
  }

  .el-tree-node__content {
    padding-left: 0 !important;
    padding-right: 5px;
    > .el-tree-node__expand-icon {
      padding: 0px 5px;
    }
  }

  .el-tree-node :last-child:before {
    height: 38px;
  }
  .el-icon-caret-right:before {
    color: rgb(0, 177, 0);
    font-size: 16px;
  }

  .el-tree-node__expand-icon {
    z-index: 99;
  }

  .el-tree-node__expand-icon.is-leaf:before {
    color: transparent;
    background: none;
  }

  // .el-tree>.el-tree-node {
  //   padding-left: 0;
  // }

  .el-tree > .el-tree-node:before {
    border-left: none;
  }

  .el-tree > .el-tree-node:after {
    border-top: none;
  }

  .el-tree-node:before {
    content: "";
    left: -4px;
    position: absolute;
    right: auto;
    border-width: 1px;

    border-left: 1px dashed #4386c6;
    bottom: 0px;
    height: 100%;
    top: -26px;
    width: 1px;
  }

  .el-tree-node:after {
    content: "";
    left: -4px;
    position: absolute;
    right: auto;
    border-width: 1px;

    border-top: 1px dashed #4386c6;
    height: 20px;
    top: 12px;
    width: 24px;
  }
  .span-ellipsis {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }
}
</style>
