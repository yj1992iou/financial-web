import GenerateLayoutService from "./generateLayoutService";
import GenerateTheadService from "./generateTheadService";
import GenerateTbodyService from "./generateTbodyService";

class GenerateDataReportService {
  /**
   * @description 生成单个数据报表配置（数据+样式）
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @return {*} 返回单个报表配置对象
   * @memberof GenerateReportConfigService
   */
  generateConfig(reportInfo, id) {
    const reportConfig = {
      id,
      type: "数据报表",
      layout: {
        document: {}, //正文
        pageConfig: {}, //页面打印配置
        head: {}, //页眉
        title: {}, //标题
        subTitle: {}, //副标题
        footer: {}, //页脚
        pagenums: 1, //页数
        colwidth: [], //列宽
        colInfo: {}, //表头配置
        styles: [], //样式
        prePictures: [], //自由表图片
        变量列表: reportInfo.variableList,
        mergeCells: {}, //合并单元格
      },
      theadConfig: [],
      thead: [],
      tbody: [[]],
    };
    GenerateLayoutService.generateConfig(reportInfo, id, reportConfig); //生成layout布局（除表头配置）
    GenerateTheadService.generateConfig(reportInfo, id, reportConfig); //生成表头及表头配置列宽
    GenerateTbodyService.generateConfig(reportInfo, id, reportConfig); //生成表体
    return reportConfig;
  }
}
export default new GenerateDataReportService();
