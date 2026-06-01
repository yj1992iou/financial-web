import { _round } from "../../../../../utils";
import GenerateReportConfigService from "../generateReportConfigService";
class GenerateTheadService {
  /**
   * @description 生成单个报表表头
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateTheadService
   */
  generateConfig(reportInfo, id, reportConfig) {
    this.generateColInfo(reportInfo, id, reportConfig); //表头配置
    this.generateColWidth(reportInfo, id, reportConfig); //列宽
    this.generateThead(reportInfo, id, reportConfig); //表头
  }

  /**
   * @description 生成表头信息
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateTheadService
   */
  generateColInfo(reportInfo, id, reportConfig) {
    const fieldArray = reportInfo.report[id].tableStyle.columns; //字段列配置tree
    const colTree = this.getColForShow(fieldArray); //过滤出显示的列（树状）
    const colInfo = {
      colList: [],
      rowLen: 1, //表头行数
      colLen: 0, //列数
      totalWidth: 0, //总宽
    };
    this.getColInfo(colInfo, colTree, null);
    reportConfig.layout.colInfo = colInfo;
  }

  /**
   * @description 过滤出显示的列（树状）
   * @author fsy
   * @param {any[]} arr 标准模板的列配置
   * @return {*} 返回显示的列（树状）
   * @memberof GenerateTheadService
   */
  getColForShow(arr) {
    const newArr = arr.filter((item) => {
      return this.checkIsShow(item);
    });
    return newArr.map((item) => {
      if (item.header) {
        item.header = this.getColForShow(item.header);
      }
      return item;
    });
  }

  /**
   * @description 判断列是否显示
   * @author fsy
   * @param {*} item 列对象
   * @return {*}
   * @memberof GenerateTheadService
   */
  checkIsShow(item) {
    let show = false;
    function checkChildrenShow(item) {
      if (item.header) {
        for (let i = 0; i < item.header.length; i++) {
          if (item.header[i].children) {
            checkChildrenShow(item.header[i].header);
          } else if (item.header[i].show == "1") {
            show = true;
            break;
          }
        }
      } else if (item.show == "1") {
        show = true;
      }
    }
    checkChildrenShow(item);
    return show;
  }
  /**
   * @description 生成表头列配置
   * @author fsy
   * @param {*} colInfo 表头列配置对象
   * @param {*} node 当前节点
   * @param {*} parent 父节点
   * @memberof GenerateTheadService
   */
  getColInfo(colInfo, node, parent) {
    node.forEach((item) => {
      item.rowIndex = parent ? parent.rowIndex + 1 : 0; //行号
      item.colIndex = colInfo.colLen; //列号
      item.childrenLen = item.header ? item.header.length : 0; //子级个数
      item.显示名路径 = parent
        ? parent.显示名路径 + "." + item.name
        : item.name;
      if (item.rowIndex + 1 > colInfo.rowLen) {
        colInfo.rowLen = item.rowIndex + 1;
      }
      if (
        item.fileType == "2" ||
        item.fileType == "3" ||
        item.fileType == "5"
      ) {
        //2字符串，3分组头 5自定义文本
        item.AutoWrap = "1"; //自动换行
        item.AutoSize = "0"; //不自动缩放
      } else {
        //0整型，1浮点 4自定义
        item.AutoWrap = "0"; //不自动换行
        item.AutoSize = "1"; //自动缩放
      }
      item.fontHeight = item.fontHeight || "-12";
      item.fontName = item.fontName || "宋体";
      item.fontItalic = item.fontItalic || "0";
      item.fontStrikeOut = item.fontStrikeOut || "0";
      item.fontUnderline = item.fontUnderline || "0";
      item.fontWeight = item.fontWeight || "400";
      colInfo.colList.push(item);
      if (item.header) {
        this.getColInfo(colInfo, item.header, item);
      } else {
        //根节点才计算列宽
        colInfo.totalWidth = colInfo.totalWidth + Number(item.width);
        item.isColWidth = "1"; //是列宽列
        colInfo.colLen++;
      }
    });
  }

  /**
   * @description 生成列宽
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateTheadService
   */
  generateColWidth(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const colwidth = []; //列宽
    const colInfo = reportConfig.layout.colInfo;
    const borderWidth =
      report.tableStyle.tableBorder == "1"
        ? report.tableStyle.borderWidth * 2
        : 0;
    colInfo.colList.forEach((col, index) => {
      if (col.isColWidth == "1") {
        //计算列宽的列
        const width =
          (col.width / colInfo.totalWidth) *
          (reportConfig.layout.pageConfig.页面大小.width -
            reportConfig.layout.pageConfig.页面边距[2] -
            reportConfig.layout.pageConfig.页面边距[3] -
            borderWidth);
        colwidth.push(_round(width, 2));
        if (index == 0) {
          const styleItem = GenerateReportConfigService.reportStyleConvert(
            report,
            col,
            "thead"
          ); //样式转换
          reportConfig.layout.styles.push(styleItem);
        }
        const styleItem = GenerateReportConfigService.reportStyleConvert(
          report,
          col,
          "tbody"
        ); //样式转换
        reportConfig.layout.styles.push(styleItem);
      }
    });
    reportConfig.layout.colwidth = colwidth;
  }

  /**
   * @description 生成表头
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateTheadService
   */
  generateThead(reportInfo, id, reportConfig) {
    const colInfo = reportConfig.layout.colInfo;
    const thead = [];
    const defaultHeight = 20;
    for (let index = 0; index < colInfo.rowLen; index++) {
      const theadItem = {
        height: 20,
        minHeight: 20,
        value: [],
      };
      const minHeightArr = []; //行最小行高集合
      colInfo.colList.forEach((col) => {
        if (col.rowIndex == index) {
          const colItem = [];
          colItem[0] = col.colIndex;
          colItem[1] = col.name;
          colItem[2] = 4;
          colItem[3] = this.getRowspan(col, colInfo);
          colItem[4] = this.getColspan(col);
          theadItem.value.push(colItem);
          col.rowspan = colItem[3];
          col.colspan = colItem[4];
          this.getCellHeight(reportConfig, col); //赋值col.height  col.width
          if (col.rowspan == 1) {
            minHeightArr.push(col.height);
          }
        }
      });
      const maxHeight = Math.max(...minHeightArr); //最大的
      theadItem.minHeight =
        maxHeight < defaultHeight ? defaultHeight : maxHeight; //每行最小高度
      thead.push(theadItem);
    }
    this.setRowHeight(thead, reportConfig); //设置行高
    reportConfig.thead = thead;
  }

  /**
   * @description 获取行合并
   * @author fsy
   * @param {*} col 当前列配置
   * @param {*} colInfo 整个列配置
   * @return {*} 返回该列的行合并数
   * @memberof GenerateTheadService
   */
  getRowspan(col, colInfo) {
    const num = col.childrenLen == 0 ? colInfo.rowLen - col.rowIndex : 1;
    return num;
  }

  /**
   * @description 获取列合并
   * @author fsy
   * @param {*} col 当前列配置
   * @return {*}  {number} 返回当前列列合并数
   * @memberof GenerateTheadService
   */
  getColspan(col) {
    if (col.header) {
      return this.getAllLeafNum(col.header);
    }
    return 1;
  }

  /**
   * @description 获取叶子节点个数
   * @author fsy
   * @param {*} data
   * @return {*}
   * @memberof GenerateTheadService
   */
  getAllLeafNum(data) {
    let num = 0;
    function getLeaf(data) {
      data.forEach((item) => {
        if (item.header) {
          getLeaf(item.header);
        } else {
          num++;
        }
      });
    }
    getLeaf(data);
    return num;
  }

  /**
   * @description 获取单元格宽度
   * @author fsy
   * @param {*} reportConfig 报表模型配置
   * @param {*} col 列配置
   * @memberof GenerateTheadService
   */
  getCellWidth(reportConfig, col) {
    const widthList = reportConfig.layout.colwidth;
    let cellWidth = 0;
    for (
      let index = col.colIndex;
      index < col.colIndex + col.colspan;
      index++
    ) {
      cellWidth = cellWidth + widthList[index];
    }
    col.width = cellWidth;
  }

  /**
   * @description 获取单元格高度
   * @author fsy
   * @param {*} reportConfig 报表模型配置
   * @param {*} col 列配置
   * @memberof GenerateTheadService
   */
  getCellHeight(reportConfig, col) {
    this.getCellWidth(reportConfig, col); //获取单元格宽度
    const space = Number(reportConfig.layout.document.单元格缩进) * 2; //单元格间隙（两端单元格缩进）
    col.height = GenerateReportConfigService.getCellHeightByWidth(
      col.name,
      col.width - space,
      col
    );
  }

  /**
   * @description 设置行高
   * @author fsy
   * @param {*} thead 表头配置
   * @param {*} reportConfig 报表模型配置
   * @memberof GenerateTheadService
   */
  setRowHeight(thead, reportConfig) {
    const colList = reportConfig.layout.colInfo.colList;
    const defaultHeight = 20;
    thead.forEach((row, index) => {
      row.height = 20;
      const heightArr = []; //行内列的行高集合
      colList.forEach((col) => {
        if (col.rowIndex == index) {
          const height = this.getHeightMinusChild(col, thead);
          heightArr.push(height);
        }
      });
      const maxHeight = Math.max(...heightArr); //最大行数
      row.height = maxHeight < defaultHeight ? defaultHeight : maxHeight; //行高度=行数*字体大小+4
    });
    if (thead.length == 1 && thead[0].height < 40) {
      thead[0].height = 40;
    }
  }

  /**
   * @description 获取减去合并行后面最小行高的单元格高度
   * @author fsy
   * @param {*} col 列配置
   * @param {any[]} thead 表头配置
   * @return {*}  {number} 返回最小行高度
   * @memberof GenerateTheadService
   */
  getHeightMinusChild(col, thead) {
    let height = 0;
    for (
      let index = col.rowIndex + 1;
      index < col.rowIndex + col.rowspan;
      index++
    ) {
      height = height + thead[index].minHeight;
    }
    return col.height - height;
  }
}
export default new GenerateTheadService();
