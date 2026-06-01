import GenerateLayoutService from "./generateLayoutService";
import GenerateTbodyService from "./generateTbodyService";
import ReportUtils from "../../reportUtilsService";

class GenerateFreeReportService {
  /**
   * @description 生成单个自由报表配置（数据+样式）
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @return {*} 返回单个报表配置对象
   * @memberof GenerateReportConfigService
   */
  generateConfig(reportInfo, id) {
    const reportConfig = {
      id,
      type: "自由报表",
      layout: {
        document: {}, //正文
        pageConfig: {}, //页面打印配置
        head: {}, //页眉
        title: {}, //标题
        subTitle: {}, //副标题
        footer: {}, //页脚
        pagenums: 1, //页数
        colwidth: [], //列宽
        styles: [], //样式
        prePictures: [], //自由表图片
        变量列表: reportInfo.variableList,
        mergeCells: {}, //合并单元格
      },
      thead: [],
      tbody: [[]],
    };
    GenerateLayoutService.generateConfig(reportInfo, id, reportConfig); //生成layout布局
    GenerateTbodyService.generateConfig(reportInfo, id, reportConfig); //生成表体
    this.generatePrePictures(reportInfo, id, reportConfig); //生成图片
    return reportConfig;
  }

  /**
   * @description 生成图片
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 报表模型配置
   * @memberof GenerateReportConfigService
   */
  generatePrePictures(reportInfo, id, reportConfig) {
    const styles = reportInfo.report[id].tableStyle.poePictureList || [];
    const list = reportInfo.report[id].tableStyle.prePictureList || [];
    const prePictures = [];
    const colwidth = reportConfig.layout.colwidth; //列宽列表
    const pageList = reportConfig.layout.pageList; //分页列表
    const tableHeight = ReportUtils.getTableHeight(reportConfig);
    list.forEach((pic) => {
      const item = {
        pic: Number(pic.pic),
        row: Number(pic.row),
        column: Number(pic.column),
        xoffset: Number(pic.xoffset),
        yoffset: Number(pic.yoffset),
        width: Number(pic.width),
        height: Number(pic.height),
        transparency: Number(pic.transparency), //透明度100%:255 透明度50%:127  透明度0%:0   计算公式：256*透明度-1>=0?256*透明度-1:0
        picData: styles[pic.pic].picData, //base64
        picSize: Number(styles[pic.pic].picSize), //1204
        picExtName: styles[pic.pic].picExtName, //.jpg
        pageOffset: {}, //查看页面每页的偏移量
      };
      item.picType = item.picExtName ? item.picExtName.replace(".", "") : "jpg";
      item.opacity = ReportUtils.transparencyToOpacity(pic.transparency); //透明度
      const pageIndex = this.getPageIndexForRow(pageList, item.row); //获取行所在的页面index
      if (pageIndex > -1 && colwidth.length > item.column) {
        //超过行、列范围的不显示
        const left = this.getPicLeft(item, colwidth);
        const top = this.getPicTop(item, pageIndex, reportConfig);
        item.pageOffset[pageIndex] = {
          left: left,
          top: top,
        };
        const firstHeight =
          ReportUtils.getTableHeight(reportConfig) -
          item.pageOffset[pageIndex].top -
          2; //第一页显示的高度
        if (
          firstHeight < item.height &&
          pageIndex + 1 <= reportConfig.layout.pagenums - 1
        ) {
          //跨页显示
          item.pageOffset[pageIndex + 1] = {
            left: left,
            top: -firstHeight,
          };
          this.setPageOffsetNext(
            reportConfig,
            item,
            tableHeight,
            pageIndex,
            left
          ); // 图片跨页显示
        }
        prePictures.push(item);
      }
    });
    reportConfig.layout.prePictures = prePictures;
  }

  /**
   * @description 设置图片跨页显示偏移
   * @author fsy
   * @date 15/07/2022
   * @param {*} reportConfig 报表配置对象
   * @param {*} item 偏移对象
   * @param {*} tableHeight 表格高度
   * @param {number} pageIndex 图片显示的第一页
   * @param {*} left 左偏移
   * @memberof GenerateFreeReportService
   */
  setPageOffsetNext(reportConfig, item, tableHeight, pageIndex, left) {
    const firstHeight = tableHeight - item.pageOffset[pageIndex].top - 2; //第一页显示的高度
    const setNext = (firstHeight, pageIndex) => {
      if (
        firstHeight < item.height &&
        pageIndex + 1 <= reportConfig.layout.pagenums - 1
      ) {
        //跨页显示
        item.pageOffset[pageIndex + 1] = {
          left: left,
          top: -firstHeight,
        };
        setNext(firstHeight + tableHeight, pageIndex + 1);
      }
    };
    setNext(firstHeight, pageIndex);
  }

  /**
   * @description 获取行所在的页面index
   * @author fsy
   * @param {any[]} pageList 页面索引列表
   * @param {number} row 行号
   * @return {*} 返回所在页面index
   * @memberof GenerateReportConfigService
   */
  getPageIndexForRow(pageList, row) {
    for (let i = 0; i < pageList.length; i++) {
      if (pageList[i] >= row) {
        return i;
      }
    }
    return -1;
  }

  /**
   * @description 获取图片左偏移
   * @author fsy
   * @param {*} item 图片配置
   * @param {any[]} colwidth 列宽列表
   * @return {*}
   * @memberof GenerateReportConfigService
   */
  getPicLeft(item, colwidth) {
    let left = 0;
    colwidth.forEach((col, index) => {
      if (index < item.column) {
        left += col;
      }
    });
    left += item.xoffset;
    return left;
  }

  /**
   * @description 获取图片上偏移
   * @author fsy
   * @param {*} item 图片配置
   * @param {number} pageIndex 所在页面索引
   * @param {*} reportConfig 报表模型配置
   * @return {*}
   * @memberof GenerateReportConfigService
   */
  getPicTop(item, pageIndex, reportConfig) {
    let top = 0;
    const rowList = reportConfig.tbody[pageIndex]; //当前页面表体
    const pageList = reportConfig.layout.pageList; //分页列表
    let rowIndex = 0; //当前页所在行索引
    if (pageIndex == 0) {
      rowIndex = item.row;
    } else {
      rowIndex = item.row - pageList[pageIndex - 1] - 1;
    }
    rowList.forEach((row, index) => {
      if (index < rowIndex) {
        top += row.height;
      }
    });
    top += item.yoffset;
    return top;
  }
}
export default new GenerateFreeReportService();
