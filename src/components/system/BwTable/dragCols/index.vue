<template>
  <!-- 拖拽组件 -->
  <div class="drag" id="drag">
    <div class="search d-flex jc-between ai-center">
      <el-input
        placeholder="请输入内容"
        prefix-icon="el-icon-search"
        class="inpyut"
        v-model="modelSe"
        size="small"
        @keyup.enter.native="searchLine"
        clearable
      ></el-input>
      <el-button size="small" type="primary" icon="el-icon-search" @click="searchLine"></el-button>
    </div>
    <el-row :gutter="24">
      <Draggable v-bind="dragOptions" :list="tableList">
        <el-col
          v-for="(item, index) in tableList"
          :key="'drag' + index"
          :span="6"
          class="mb-2"
        >
          <el-card :class="['labelSelect animateBtn boxShadow', primary(item)]" shadow="hover" @click.native="select(index)">
            <p :title="item.label" class="text">{{item.label}}</p>
          </el-card>
        </el-col>
      </Draggable>
    </el-row>
  </div>
</template>

<script>
import Draggable from "vuedraggable";
import { copy } from "@/utils/auth";
export default {
  components: {
    Draggable
  },
  computed: {
    dragOptions() {
      return {
        animation: 600,
        group: "description"
      };
    }
  },
  props: {
    dragList: {
      type: Array,
      default() {
        return [];
      }
    },
    selectActive: {
      type: Array,
      default() {
        return [];
      }
    }
  },
  data() {
    return {
      tableList: [],
      modelSe: ""
    };
  },
  methods: {
    primary(item){
      if(item.dragSearch){ return 'searchActive' }
      if(!item.hidden){ return 'active' }
    },
    select(val) {
      // 勾选选择事件
      this.$set(this.tableList[val], "dragSearch", false);
      if (this.tableList[val].hidden) {
        this.$set(this.tableList[val], "hidden", false);
      } else {
        this.$set(this.tableList[val], "hidden", true);
      }
    },
    searchLine() {
      // 搜索高亮
      this.tableList.forEach((v, i) => {
        if (this.modelSe) {
          if (v.label.indexOf(this.modelSe) != -1) {
            this.$set(this.tableList[i], "dragSearch", true);
          }
        } else {
          this.$set(this.tableList[i], "dragSearch", false);
        }
      });
    },

    confirm() {
      this.$emit("option", this.tableList);
    }
  },

  created() {
    /**
     * 问题记录
     * 这里需要记录当前展示的数据的原来顺序，目前只是做了数据回显但是顺序并未记住
     * 之前记录了顺序 但是原来展示的顺序又错了，为了规避这种问题需要先回显数据，然后再把数据填充进去
     */
    // 初始化高亮
    let originData = copy(this.dragList);
    if(this.selectActive.length == 0){
      originData.forEach((v)=> v.hidden = v.hidden || false)
    }else{
      originData = copy(this.selectActive);
    }
    this.tableList = originData
  },
  destroyed() {
    this.tableList = [];
    this.$destroy();
  }
};
</script>

<style lang="scss" scoped>
.drag {
  width: 100%;
  height: auto;
  .search {
    width: 100%;
    margin-bottom: 10px;
    display: flex;
    justify-content: flex-end;
    .inpyut {
      width: 30%;
      margin-right: 5px;
    }
  }
  .animateBtn {
    transition: all ease-in-out 0.3s;
  }
  .boxShadow {
    box-shadow: 0 2px 3px 0px rgb(0 0 0 / 50%);   
  }
  .active{
    background: $base-color-blue;
    color: white;
    box-shadow: none;
  }
  .searchActive{
    background: rgb(255, 24, 43);
    color: white;
    box-shadow: none;
  }
  .labelSelect {
    position: relative;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0px 10px;
    ::v-deep {
      .el-card__body {
        padding: 7px 10px !important;
      }
    }
    .text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    &::after{
        position: absolute;
        content: '';
        width: 10px;
        height: 10px;
        left: 5px;
        top: 5px;
        border-left: 1px solid white;
        border-top: 1px solid white;
      }
  }
}
</style>
