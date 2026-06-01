import ReportUtils from "../reportUtilsService";
import ReportViewConfig from "../../config";
class GenerateReportConfigService {
  /**
   * @description 样式转换
   * @author fsy
   * @param {*} type 报表类型
   * @param {*} style 样式配置
   * @param {string} objName 对象名称：head title subTitle footer thead tbody
   * @param {*} [obj] head title subTitle footer thead tbody的对象
   * @return {*}
   * @memberof GenerateReportConfigService
   */
  reportStyleConvert(report, style, objName, obj) {
    if (!style) {
      style = {};
      if (objName == "head" || objName == "footer") {
        style.fontHeight = "-12";
      }
    }
    const config = {
      BackgroundColor: "#ffffff",
      BorderColor: "#000000",
      BorderStyle: "0,0,0,0",
      FontColor: "#000000",
      FontName: style.fontName || "宋体",
      FontHeight: style.fontHeight || "-16",
      FontSize: Math.abs(style.fontHeight) || "16", //字体大小
      FontItalic: style.fontItalic || "0",
      FontStrikeOut: style.fontStrikeOut || "0",
      FontUnderline: style.fontUnderline || "0",
      FontWeight: style.fontWeight || "400",
      FontCharSet: style.fontCharSet || "0",
      FontWidth: style.fontWidth || "0",
      FontQuality: style.fontQuality || "1",
      FontEscapement: style.fontEscapement || "0",
      FontOrientation: style.fontOrientation || "0",
      FontOutPrecision: style.fontOutPrecision || "3",
      FontPitchAndFamily: style.fontPitchAndFamily || "2",
      FontClipPrecision: style.fontClipPrecision || "2",
      TextAlign: "left", //水平对齐
      VerticalAlign: "middle", //垂直对齐
      AutoWrap: "0", //自动换行（1是）
      NoClip: "1", //不裁剪显示（1是）
      AutoSize: "0", //自动缩放（1是）
    };
    if (objName == "head") {
      //页眉
      config.VerticalAlign = "top";
      config.AutoWrap = "0"; //不自动换行
      config.NoClip = "0"; //裁剪显示
    } else if (objName == "title") {
      //标题
      config.TextAlign =
        ReportViewConfig.textAlign.textAlignMap[obj.标题对齐方式];
      config.VerticalAlign = "top";
      config.AutoWrap = "0"; //不自动换行
      config.NoClip = "0"; //裁剪显示
    } else if (objName == "subTitle") {
      config.VerticalAlign = "top";
      config.AutoWrap = "1"; //自动换行
      config.NoClip = "0"; //裁剪显示
    } else if (objName == "footer") {
      config.VerticalAlign = "middle";
      config.AutoWrap = "1"; //自动换行
      config.NoClip = "0"; //裁剪显示
    } else if (objName == "thead") {
      //表头
      config.BorderStyle = "1,1,1,1";
      config.FontColor = "#000000";
      config.TextAlign = "center";
      config.AutoWrap = "1"; //自动换行
    } else if (objName == "tbody") {
      //表体
      if (report.tag == "unrule") {
        //自由报表
        config.BackgroundColor = ReportUtils.colorrefToColor(style.cb);
        config.FontColor = ReportUtils.colorrefToColor(style.ct);
        const flg = ReportUtils.analysisFlg(style.flg);
        config.AutoWrap = flg.AutoWrap;
        config.NoClip = flg.NoClip;
        config.AutoSize = flg.AutoSize;
        config.BorderStyle = flg.BorderStyle;
        const adj = ReportViewConfig.textAlign.adjMap[style.adj] || {
          TextAlign: "left",
          VerticalAlign: "middle",
        };
        config.TextAlign = adj.TextAlign;
        config.VerticalAlign = adj.VerticalAlign;
        if (report.tableName == "目录") {
          config.NoClip = "0";
        }
      } else {
        //数据报表
        config.BorderStyle = "1,1,1,1";
        config.FontColor = ReportUtils.colorrefToColor(style.fontColor);
        config.TextAlign =
          ReportViewConfig.textAlign.textAlignMap[style.formatType];
        config.AutoWrap = style.AutoWrap; //自动换行
        config.AutoSize = style.AutoSize; //自动缩放
      }
    }
    return config;
  }

  /**
   * @description 变量替换
   * @author fsy
   * @param {*} variables 变量列表
   * @param {*} content 文本内容
   * @return {*}
   * @memberof GenerateReportConfigService
   */
  replaceVariable(variables, content) {
    if (content) {
      content = String(content);
      content = content.replace(/\t/g, ""); // 去掉\t
      content = content.replace(/\[换行\]/gi, "\n");
      const reg = /\[(.*?)\]/gi;
      const list = content.match(reg); // 文本中含有的变量个数列表
      if (list) {
        for (let index = 0; index < list.length; index++) {
          const variable = list[index];
          const replaceStr = variables[variable.replace(reg, "$1")] || "";
          content = content.replace(variable, replaceStr);
        }
      }
    }
    return content;
  }

  /**
   * @description 计算分页
   * @author fsy
   * @param {*} config 生成的报表配置
   * @param {*} data 表体数据，非分页的
   * @return {*} 返回单个报表配置的tbody
   * @memberof GenerateReportConfig
   */
  calcPaging(config, data) {
    const borderWidth =
      config.layout.document.表格边框 == "1"
        ? config.layout.document.边框宽度 * 2
        : 0;
    let theadHeight = 0;
    config.thead.forEach((item) => {
      theadHeight += item.height;
    });
    const tbodyHeight =
      ReportUtils.getTableHeight(config) - theadHeight - borderWidth; //单页表体的高度
    const tbody = [];
    let addHeight = 0;
    let arr = [];
    const pageIndexArr = []; //分页索引
    data.forEach((item, index) => {
      if (config.type == "自由报表") {
        addHeight += item.height;
      } else {
        addHeight += this.getRowHeight(item);
      }
      arr.push(item);
      if (addHeight > tbodyHeight) {
        //超过表体高度的行要分页到下一页
        tbody.push(arr.slice(0, -1));
        this.handleFreeRowSpanCell(config, item, index, data); //处理行合并单元格(自由表)
        arr = [];
        arr.push(item);
        addHeight = item.height;
        pageIndexArr.push(index - 1);
      }
      if (index == data.length - 1 || item.isPage) {
        //最后一行或者有分页标识的
        tbody.push(arr);
        arr = [];
        addHeight = 0;
        pageIndexArr.push(index);
      }
    });
    config.layout.pageList = pageIndexArr;
    return tbody;
  }

  /**
   * @description 获取行高
   * @author fsy
   * @date 27/07/2022
   * @param {*} row 行配置
   * @returns {*} 返回行高
   * @memberof GenerateReportConfigService
   */
  getRowHeight(row) {
    const heightArr = [];
    heightArr.push(row.height);
    row.value.forEach((cell) => {
      if (cell[5]) {
        heightArr.push(cell[5]);
      }
    });
    const maxHeight = Math.max(...heightArr); //最大行数
    return maxHeight;
  }

  /**
   * @description 处理行合并单元格
   * @author fsy
   * @date 12/07/2022
   * @param {*} config 生成的报表配置
   * @param {*} item 单元格
   * @param {number} index 行index
   * @param {*} data 表体数据，非分页的
   * @memberof GenerateReportConfigService
   */
  handleFreeRowSpanCell(config, item, index, data) {
    const mergeCells = config.layout.mergeCells;
    if (Object.keys(mergeCells).length > 0 && config.type == "自由报表") {
      for (const key in mergeCells) {
        const rowIndex = Number(key.split("-")[0]);
        const rowSpanAll = Number(mergeCells[key][0]);
        const rowSpan = rowIndex + rowSpanAll - index; //下一页第一行需要合并的行数
        if (
          rowSpanAll > 1 &&
          Number(key.split("-")[0]) < index &&
          rowSpan >= 1
        ) {
          const colIndex = Number(key.split("-")[1]);
          const colSpan = Number(mergeCells[key][1]);
          const styleIndex = this.getCellStyleIndex(data, rowIndex, colIndex); //样式索引
          const cell = [
            colIndex,
            "",
            styleIndex,
            rowSpan,
            colSpan,
            0,
            rowSpanAll,
          ]; //cell[6]标记跨页显示的单元格
          for (let i = 0; i < item.value.length; i++) {
            if (colIndex < item.value[i][0]) {
              item.value.splice(i, 0, cell);
              break;
            }
          }
        }
      }
    }
  }

  /**
   * @description 查找样式索引
   * @author fsy
   * @date 12/07/2022
   * @param {*} data
   * @param {number} rowIndex 行
   * @param {number} colIndex 列
   * @returns {*}
   * @memberof GenerateReportConfigService
   */
  getCellStyleIndex(data, rowIndex, colIndex) {
    let styleIndex = 5;
    for (let i = 0; i < data[rowIndex].value.length; i++) {
      if (data[rowIndex].value[i][0] == colIndex) {
        styleIndex = data[rowIndex].value[i][2];
        data[rowIndex].value[i][6] = data[rowIndex].value[i][3]; //cell[6]标记跨页显示的单元格
        break;
      }
    }
    return styleIndex;
  }

  /**
   * @description 计算单元格的高度根据列宽
   * @author fsy
   * @param {(string|number)} text 字符
   * @param {*} width 列宽
   * @param {*} colConfig 列配置
   * @return {*} 返回字符宽度
   * @memberof ReportUtilsService
   */
  calDom = null; //临时创建的计算dom
  getCellHeightByWidth(text, width, colConfig) {
    let line = 1;
    const colWidth = Math.floor(width);
    const fontSize = Math.abs(colConfig.fontHeight);
    if (text) {
      const font = `${fontSize}px ${colConfig.fontName}`;
      const textWidth = ReportUtils.getTextWidth(text, font);
      if (textWidth > colWidth) {
        const dom = document.querySelector(".report-td-cal-dom"); //真实dom
        dom.innerHTML = text;
        const style = `width:${colWidth}px;font-family:${colConfig.fontName};font-size:${fontSize}px;font-weight:${colConfig.FontWeight};`;
        dom.setAttribute("style", style);
        const height = dom.offsetHeight;
        line = Math.ceil(height / fontSize);
      }
    }
    return line * fontSize + 4; //行高度=行数*字体大小+4
  }
}
export default new GenerateReportConfigService();
