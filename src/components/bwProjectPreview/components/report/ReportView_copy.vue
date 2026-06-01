<!-- 报表预览 -->
<template>
  <div class="report-form" id="form" v-loading="loading"  element-loading-text="加载中..."  >
    <DynamicScroller :page-mode="pageMode" key-field="onlyId" class="all-page" :items="pageList" :min-item-size="300" :buffer="500" :key="DynamicScrollerkey" >
      <template v-slot="{ item, index, active }">
        <div  :ref="`reference${index}`" v-if="active">
          <DynamicScrollerItem :item="item" :active="active" :data-index="index" :size-dependencies="item" style="min-height: 500px;" >
            <div class="item-boxes" v-if="Object.keys(getPageStyle(item.id)).length" :key="item.id">
              <!-- 纸张 -->
              <div class="item" :style="getPageStyle(item.id)" v-if="active">
                <div class="item-container">
                  <!-- 页眉 -->
                  <div class="header" :style="getNodeStyle(item.id, 'head')">
                    <div class="text-left" :class="['flex-'+item.layout.head.left.col]" :style="transformScaleList['head-l']" v-if="item.layout.head.left.col" v-html="item.layout.head.left.value"></div>
                    <div class="text-mid" :class="['flex-'+item.layout.head.mid.col]" :style="transformScaleList['head-m']" v-if="item.layout.head.mid.col" v-html="item.layout.head.mid.value"></div>
                    <div class="text-right" :class="['flex-'+item.layout.head.right.col]" :style="transformScaleList['head-r']" v-if="item.layout.head.right.col" v-html="item.layout.head.right.value"></div>
                  </div>
  
                  <!-- 标题 -->
                  <div class="title" :style="getNodeStyle(item.id, 'title')" v-html="item.layout.title.value"></div>
  
                  <!-- 副标题 -->
                  <div class="sub-title" :style="getNodeStyle(item.id, 'subTitle')">
                    <div class="text-left" :class="['flex-'+item.layout.subTitle.left.col]" :style="transformScaleList['subTitle-l']" v-if="item.layout.subTitle.left.col" v-html="item.layout.subTitle.left.value"></div>
                    <div class="text-mid" :class="['flex-'+item.layout.subTitle.mid.col]" :style="transformScaleList['subTitle-m']" v-if="item.layout.subTitle.mid.col" v-html="item.layout.subTitle.mid.value"></div>
                    <div class="text-right" :class="['flex-'+item.layout.subTitle.mid.col]" :style="transformScaleList['subTitle-r']" v-if="item.layout.subTitle.right.col" v-html="item.layout.subTitle.right.value"></div>
                  </div>
  
                  <!-- 主表格区 -->
                  <div :ref="`tableContainer_${item.id}`" :class="[
                      'table-container',
                      reportInfo.report[item.id].tag == 'unrule'
                        ? 'table-free-report'
                        : 'table-data-report',
                    ]">
                    <template v-for="(pic, picIndex) in getObjByName(
                        item.id,
                        'prePictures'
                      )">
                      <img class="report-img" :src="
                          'data:image/' + pic.picType + ';base64,' + pic.picData
                        " :key="`pic-${picIndex}`" :style="getPicStyle(pic, index)" v-if="pic.pageOffset[index]" />
                    </template>
                    <table cellspacing="0" cellpadding="0" width="100%" border="1" :class="'table-indent-' + getTableIndent(item.id)" :style="getTableStyle(item.id)">
                      <col v-for="(width, index) in getObjByName(
                          item.id,
                          'colWidth'
                        )" :key="`col-${index}`" :style="{ width: `${width}px` }" />
  
                      <!-- 表头 -->
                      <tr v-for="(row, index) in getObjByName(
                          item.id,
                          'pageHeader'
                        )" :key="`header-${index}`">
                        <th v-for="(cell, cellIndex) in row.value" :key="`header-${index}-${cellIndex}`" class="title-center" :rowspan="cell[3]" :colspan="cell[4]">
                          <div :style="
                              getCellStyle(item.id, cell, row.height, 'thead')
                            " v-html="replaceVariable(item.id, cell[1], item.page)"
                            ></div>
                        </th>
                      </tr>
  
                      <!-- 表体 -->
                      <tr v-for="(row, index) in item.data" :key="`body-${index}`" :data-index="index">
                        <td v-for="(cell, cellIndex) in row.value" :key="`body-${index}-${cellIndex}`" :rowspan="cell[3]" :colspan="cell[4]" :style="getTdStyle(item.id, cell, item, index)" >
                          <div :style="
                              getCellStyle(item.id, cell, row.height, 'cell')
                            "  v-html="replaceVariable(item.id, cell[1], item.page)" ></div>
                        </td>
                      </tr>
                      <!-- 数据表补充空白行 -->
                      <template v-if="reportInfo.report[item.id].tag != 'unrule'">
                        <tr v-for="(row, index) in AddBlankLines(
                            item.id,
                            item.data
                          )" :key="`blank-${index}`">
                          <td v-for="(cell, cellIndex) in getObjByName(
                              item.id,
                              'colWidth'
                            ).length" :key="`blank-${index}-${cellIndex}`">
                            <div style="height: 19px"></div>
                          </td>
                        </tr>
                      </template>
                    </table>
                  </div>
                  <!-- 页脚 -->
                  <div class="footer" :style="getNodeStyle(item.id, 'footer')">
                    <div class="text-left" :class="['flex-'+item.layout.footer.left.col,'align-'+item.layout.footer.left.verticalAlign]" :style="transformScaleList['footer-l']" v-html="item.layout.footer.left.value" v-if="item.layout.footer.left.col"></div>
                    <div class="text-mid" :class="['flex-'+item.layout.footer.mid.col,'align-'+item.layout.footer.mid.verticalAlign]" :style="transformScaleList['footer-m']" v-html="item.layout.footer.mid.value" v-if="item.layout.footer.mid.col"></div>
                    <div class="text-right" :class="['flex-'+item.layout.footer.right.col,'align-'+item.layout.footer.right.verticalAlign]" :style="transformScaleList['footer-r']" v-html="item.layout.footer.right.value" v-if="item.layout.footer.right.col"></div>
                  </div>
  
  
                </div>
              </div>
            </div>
          </DynamicScrollerItem>
        </div>
      </template>
    </DynamicScroller>
    <div class="report-td-cal-dom"></div>

  </div>




</template>

<script>
import {
  RecycleScroller,
  DynamicScroller,
  DynamicScrollerItem,
} from "vue-virtual-scroller";
import 'vue-virtual-scroller/dist/vue-virtual-scroller.css'
import ReportViewCtrl from "./controller/reportViewCtrl";
export default {
  name: "report-view",
  components: { RecycleScroller, DynamicScroller, DynamicScrollerItem },
  props: {
    ids: {
      type: Array,
      default: () => [],
    },
    reportInfo: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      DynamicScrollerkey: 0, // 用于刷新报表
      pageMode:false,
      loading: false, // 请求报表时是否显示loading
      pageHeight: 0, // 单张报表高度
      minHeight: 0, // 最小高度
      pageConfig: {}, // 页面设置
      reportData: {}, // 报表数据集合：key: ids， value: reportFactory()
      pageList: [], // 展示的报表数据列表
      precatalogpagenums: 0, // 供需求“目录之前的页码不统计”使用
      transformScaleList: {}, // 页眉页脚字体缩放值列表
      source: null, // 取消请求的api
      allPageWidth: 0, // 所有报表的最大宽度
      tableIndent: "2", //表格单元格缩进
    };
  },
  watch: {
    /**
     * 监听当前选择的报表的变化
     */
    ids: {
      handler() {
        if (this.ids.length > 0) {
          this.DynamicScrollerkey++
          // this.pageList = []
          ReportViewCtrl.getReports(this, this.ids, true, "all");
        }
      },
      immediate: true,
      deep: true,
    },
    pageList: {
      handler(val) {
        val.length>50? this.pageMode = true : this.pageMode = false
      },
      deep: true,
    },
  },
  methods: {
    /**
     * 选中的单个报表/文件夹数据更新
     **/
    refreshReports(loading) {
      ReportViewCtrl.getReports(this, this.ids, loading, true);
    },
    /**
     * 所有报表数据更新
     **/
    refreshAllReport(loading) {
      ReportViewCtrl.refreshAllReport(this, loading);
    },
    /**
     * 设置单报表纸张样式
     * @param { id: string } 报表id
     */
    getPageStyle(id) {
      return ReportViewCtrl.getPageStyle(this, id);
    },
    /**
     * 获取展示内容
     * @param { id: string } 对象id
     * @param { objName: string } 需获取的对象名
     * @param { key: string } 内容所取的key值
     * @param { page: number } 当前报表页数
     */
    getContent(id, objName, key, page) {
      return ReportViewCtrl.getContent(this, id, objName, key, page);
    },
    /**
     * 页眉、页脚、标题、副标题获取样式
     * @param { id: string } 对象id
     * @param { objName: string } 需获取的对象名
     */
    getNodeStyle(id, objName) {
      return ReportViewCtrl.getNodeStyle(this, id, objName);
    },
    /**
     * 设置表格单元格样式
     * @param { id: string } 对象id
     * @param { cell: any } 单元格数据
     * @param { height: number } 行高
     * @param { objName: string } 需获取的对象名
     */
    getCellStyle(id, cell, height, objName) {
      return ReportViewCtrl.getCellStyle(this, id, cell, height, objName);
    },
    /**
     * 设置表格单元格td样式
     * @param {*} id  报表id
     * @param {*} cell 单元格
     * @param {*} item  报表当前分页信息
     * @param {*} rowIndex 当前页行index
     */
    getTdStyle(id, cell, item, rowIndex) {
      return ReportViewCtrl.getTdStyle(this, id, cell, item, rowIndex);
    },
    /**
     * 获取边框宽度
     * @param { id: string } 对象id
     */
    getBorderWidth(id) {
      return ReportViewCtrl.getBorderWidth(this, id);
    },
    /**
     * 获取对象
     * @param { id: string } 对象id
     * @param { objName: string } 需获取的对象名
     */
    getObjByName(id, objName) {
      return ReportViewCtrl.getObjByName(this, id, objName);
    },
    /**
     * 表格样式
     * @param { id: string } 对象id
     */
    getTableStyle(id) {
      const document = ReportViewCtrl.getObjByName(this, id, "document");
      let style = {};
      if (document) {
        if (document.表格边框 == "1") {
          style = {
            "border-color": "#000",
            "border-width": +document.边框宽度 + "px",
          };
        } else {
          style = { "border-color": "transparent" };
        }
      }
      return style;
    },
    /**
     * 表格单元格缩进
     * @param { id: string } 对象id
     */
    getTableIndent(id) {
      const document = ReportViewCtrl.getObjByName(this, id, "document");
      let indent = "2";
      if (document) {
        indent = document.单元格缩进;
      }
      return indent;
    },
    /**
     * 替换变量
     * @param { id: string } 对象id
     * @param { content: string } 源数据
     * @param { page: number } 当前报表页数
     */
    replaceVariable(id, content, page) {
      return ReportViewCtrl.replaceVariable(this, id, content, page);
    },
    /**
     * 添加空白行
     * @param { id: string } 对象id
     * @param { data: any } 行数据
     */
    AddBlankLines(id, data) {
      return ReportViewCtrl.AddBlankLines(this, id, data);
    },
    /**
     * @description 获取图片样式
     * @author fsy
     * @param {*} pic 图片对象
     * @param {number} pageIndex //页面索引
     */
    getPicStyle(pic, pageIndex) {
      return ReportViewCtrl.getPicStyle(pic, pageIndex);
    },
  },
};
</script>
<style scoped lang="scss">
::v-deep.report-form {
  height: 100%;
  width: 100%;
  overflow-y: auto;
  overflow-x: auto;
  .el-loading-fade-enter {
    opacity: 1;
  }
  .report-img {
    position: absolute;
    z-index: 1;
  }
}

.all-page {
  width: 100%;
  padding: 8px 0px;
}

.item-boxes {
  padding: 10px 0;
  table {
    border-collapse: collapse;
  }
  .item {
    position: relative;
    margin: 0 auto;
    table {
      table-layout: fixed;
    }
    .table-data-report {
      overflow: hidden;
      table {
        border-width: 2px;
        border-color: #000;
      }
      th,
      td {
        padding: 0;
        overflow: hidden;
        //line-break: anywhere;
        border: 1px solid #000;
        div {
          display: flex;
          align-items: center;
        }
      }
      th div {
        justify-content: center;
      }
      td div {
        word-break: break-all;
      }
    }
    .table-free-report {
      overflow: hidden;
      table {
        border-color: transparent;
        border-width: 1px;
      }
      th,
      td {
        padding: 0;
        border-color: transparent;
        div {
          display: flex;
          align-items: center;
        }
      }
      th div {
        //justify-content: center;
      }
      td div {
        //word-break: break-all;
      }
    }
  }
}

.title {
  text-align: center;
}

.item-container {
  height: 100%;
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  .header,
  .footer {
    position: relative;
    width: 100%;
    left: 0;
  }
  .header,
  .footer,
  .sub-title {
    display: flex;
    .text-left {
      flex: 1;
      text-align: left;
    }
    .text-mid {
      flex: 1;
      text-align: center;
    }
    .text-right {
      flex: 1;
      text-align: right;
    }
    .flex-2 {
      flex: 2;
    }
    .align-middle {
      align-self: center;
    }
    .align-top {
      align-self: flex-start;
    }
    .align-bottom {
      align-self: flex-end;
    }
  }
  .header {
    line-height: 1;
  }
  .footer {
    line-height: 1;
  }
  .table-container {
    flex: 1;
    position: relative;
  }
}

@for $i from 0 through 10 {
  .table-indent-#{$i} {
    td,
    th {
      @if $i>0 {
        padding-left: #{$i - 1}px !important;
      } @else {
        padding-left: 0px !important;
      }
      padding-right: #{$i}px !important;
    }
    td:last-child,
    th:last-child {
      @if $i>0 {
        padding-right: #{$i - 1}px !important;
      } @else {
        padding-right: 0px !important;
      }
    }
  }
}
.report-td-cal-dom {
  visibility: hidden;
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  line-height: 1;
  height: auto;
  color: rgb(0, 0, 0);
  font-weight: 400;
  word-break: break-word;
  white-space: pre-wrap;
}
</style>

