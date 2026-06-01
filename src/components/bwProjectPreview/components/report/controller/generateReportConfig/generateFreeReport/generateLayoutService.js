import ReportUtils from "../../reportUtilsService";
import { _round } from "../../../../../utils";
import GenerateReportConfigService from "../generateReportConfigService";

class GenerateLayoutService {
  /**
   * @description 生成单个报表Layout
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generateConfig(reportInfo, id, reportConfig) {
    this.generateDocument(reportInfo, id, reportConfig); //生成正文配置
    this.generatePageConfig(reportInfo, id, reportConfig); //生成页面打印配置
    this.generateHead(reportInfo, id, reportConfig); //生成页眉
    this.generateTitle(reportInfo, id, reportConfig); //生成标题
    this.generateSubTitle(reportInfo, id, reportConfig); //生成副标题
    this.generateFooter(reportInfo, id, reportConfig); //生成页脚
    this.generateStyles(reportInfo, id, reportConfig); //生成样式
    this.generateColInfo(reportInfo, id, reportConfig); //表头配置
    this.generateColWidth(reportInfo, id, reportConfig); //生成列宽
  }

  /**
   * @description 生成正文配置
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generateDocument(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const {
      colCount,
      rowCount,
      fixRowCount,
      fixColCount,
      autoColumnWidth,
      autoFillBlankLine,
      uniteCellAllowFillBlankLine,
      autoCalUnionRowHeight,
      bordyFrame,
      formatPrintText,
      formatPrintFormulaText,
      deflateSize,
    } = report.tableStyle.pageInfo;
    const config = {
      默认行高: 20,
      行数: rowCount,
      列数: colCount,
      固定列数: fixColCount,
      固定行数: fixRowCount,
      自动调整合并单元格高度: autoCalUnionRowHeight,
      自动填充空行: autoFillBlankLine,
      合并格分页允许填充空行: uniteCellAllowFillBlankLine,
      单页显示满列: autoColumnWidth,
      表格边框: bordyFrame,
      边框宽度: "2",
      预览打印时是否解析变量: formatPrintText,
      预览打印时是否解析单元格文本变量: formatPrintText,
      预览打印时是否解析表达式变量: formatPrintFormulaText,
      单元格缩进: deflateSize || "2",
    };
    reportConfig.layout.document = config;
  }

  /**
   * @description 生成打印配置
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generatePageConfig(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const {
      paperSize,
      middleMode,
      orderMode,
      orientMode,
      startPageNo,
      marginTop,
      marginBottom,
      marginLeft,
      marginRight,
    } = report.tableStyle.pageInfo.printInfo;
    //const borderWidth = report.tableStyle.pageInfo.bordyFrame == '1' ? 4 : 0
    const borderWidth = 4; //默认
    const config = {
      纸张大小: paperSize || "9",
      页面方向: orientMode,
      表格对齐: middleMode,
      打印顺序: orderMode,
      起始页号: startPageNo,
      页上边距: marginTop,
      页下边距: marginBottom,
      页右边距: marginLeft,
      页左边距: marginRight,
      页面大小: ReportUtils.getPageSize(reportInfo.dpi, paperSize, orientMode),
      页面边距: ReportUtils.pageMarginToPx(
        marginTop,
        marginBottom,
        marginLeft,
        marginRight,
        borderWidth
      ),
    };
    reportConfig.layout.pageConfig = config;
  }

  /**
   * @description 生成页眉
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generateHead(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const {
      headLeftText,
      headCenterText,
      headRightText,
      marginHead,
      headFont,
    } = report.tableStyle.pageInfo.printInfo.head;
    const config = {
      CellStyle: "0",
      Height: 16 * marginHead,
      左页眉: headLeftText,
      中页眉: headCenterText,
      右页眉: headRightText,
      页眉边距: marginHead,
    };
    reportConfig.layout.head = config;
    const styleItem = GenerateReportConfigService.reportStyleConvert(
      report,
      headFont,
      "head"
    ); //样式转换
    reportConfig.layout.styles.push(styleItem);
  }

  /**
   * @description 生成标题
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generateTitle(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const { titleText, marginTitle, titleFont } =
      report.tableStyle.pageInfo.printInfo.title;
    const config = {
      CellStyle: "1",
      Height: 16 * marginTitle,
      标题: titleText,
      页标题边距: marginTitle,
      标题对齐方式: "1",
    };
    reportConfig.layout.title = config;
    const styleItem = GenerateReportConfigService.reportStyleConvert(
      report,
      titleFont,
      "title",
      config
    ); //样式转换
    reportConfig.layout.styles.push(styleItem);
  }

  /**
   * @description 生成副标题
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generateSubTitle(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const {
      marginSubTitle,
      subTitleCenterText,
      subTitleLeftText,
      subTitleRightText,
      subTitleFont,
    } = report.tableStyle.pageInfo.printInfo.subTitle;
    const config = {
      CellStyle: "2",
      Height: 16 * marginSubTitle,
      左副标题: subTitleLeftText,
      中副标题: subTitleCenterText,
      右副标题: subTitleRightText,
      副标题边距: marginSubTitle,
    };
    reportConfig.layout.subTitle = config;
    const styleItem = GenerateReportConfigService.reportStyleConvert(
      report,
      subTitleFont,
      "subTitle"
    ); //样式转换
    reportConfig.layout.styles.push(styleItem);
  }

  /**
   * @description 生成页脚
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generateFooter(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const {
      marginTail,
      tailCenterText,
      tailLeftText,
      tailRightText,
      tailFont,
    } = report.tableStyle.pageInfo.printInfo.tail;
    const config = {
      CellStyle: "3",
      Height: 16 * marginTail,
      左页脚: tailLeftText,
      中页脚: tailCenterText,
      右页脚: tailRightText,
      页脚边距: marginTail,
    };
    reportConfig.layout.footer = config;
    const styleItem = GenerateReportConfigService.reportStyleConvert(
      report,
      tailFont,
      "footer"
    ); //样式转换
    reportConfig.layout.styles.push(styleItem);
  }

  /**
   * @description 生成样式
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generateStyles(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const poeStyles = report.tableStyle.poeStylesList;
    poeStyles.forEach((item) => {
      const styleItem = GenerateReportConfigService.reportStyleConvert(
        report,
        item,
        "tbody"
      ); //样式转换
      reportConfig.layout.styles.push(styleItem);
    });
  }

  /**
   * @description 生成表头信息
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generateColInfo(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const columns = report.tableStyle.columns;
    const document = reportConfig.layout.document;
    const colInfo = {
      rowLen: document.行数,
      colLen: document.列数, //列数
      totalWidth: 0, //总宽
    };
    columns.forEach((column) => {
      colInfo.totalWidth = colInfo.totalWidth + Number(column.width);
    });
    reportConfig.layout.colInfo = colInfo;
  }

  /**
   * @description 生成列宽
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateLayoutService
   */
  generateColWidth(reportInfo, id, reportConfig) {
    const report = reportInfo.report[id];
    const columns = report.tableStyle.columns;
    const colwidth = []; //列宽
    //const borderWidth = report.tableStyle.pageInfo.bordyFrame == '1' ? 4 : 0
    const borderWidth = 4; //要减去左右边框，否则显示不全
    columns.forEach((column) => {
      const width =
        (column.width / reportConfig.layout.colInfo.totalWidth) *
        (reportConfig.layout.pageConfig.页面大小.width -
          reportConfig.layout.pageConfig.页面边距[2] -
          reportConfig.layout.pageConfig.页面边距[3] -
          borderWidth);
      colwidth.push(_round(width, 2));
    });
    reportConfig.layout.colwidth = colwidth;
  }
}
export default new GenerateLayoutService();
