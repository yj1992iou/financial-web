import ReportUtils from "../../reportUtilsService";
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
    this.generateDocument(reportInfo, id, reportConfig); // 生成正文配置
    this.generatePageConfig(reportInfo, id, reportConfig); // 生成页面打印配置
    this.generateHead(reportInfo, id, reportConfig); // 生成页眉
    this.generateTitle(reportInfo, id, reportConfig); // 生成标题
    this.generateSubTitle(reportInfo, id, reportConfig); // 生成副标题
    this.generateFooter(reportInfo, id, reportConfig); // 生成页脚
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
      height,
      indentation,
      showHead,
      fixRowNum,
      fixColNum,
      tableBorder,
      borderWidth,
    } = report.tableStyle;
    const config = {
      默认行高: height || 20,
      固定列数: fixColNum,
      固定行数: fixRowNum,
      自动调整合并单元格高度: "1",
      自动填充空行: "1",
      合并格分页允许填充空行: "1",
      单页显示满列: "1",
      是否显示表头: showHead,
      表格边框: tableBorder,
      边框宽度: borderWidth,
      预览打印时是否解析变量: "1",
      预览打印时是否解析单元格文本变量: "1",
      预览打印时是否解析表达式变量: "1",
      单元格缩进: indentation || "2",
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
    } = report.tableStyle.printInfo;
    // const borderWidth = report.tableStyle.tableBorder == '1' ? report.tableStyle.borderWidth*2 : 0
    const borderWidth = 4; // 默认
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
    } = report.tableStyle.printInfo.head;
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
    ); // 样式转换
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
      report.tableStyle.printInfo.title;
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
    ); // 样式转换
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
    } = report.tableStyle.printInfo.subTitle;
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
    ); // 样式转换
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
    } = report.tableStyle.printInfo.tail;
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
    ); // 样式转换
    reportConfig.layout.styles.push(styleItem);
  }
}
export default new GenerateLayoutService();
