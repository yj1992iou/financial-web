import ReportUtils from "../../reportUtilsService";
import GenerateReportConfigService from "../generateReportConfigService";

class GenerateTBodyService {
  /**
   * @description 生成单个报表表体
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @memberof GenerateTBodyService
   */
  generateConfig(reportInfo, id, reportConfig) {
    const reportData = reportInfo.report[id].rows; //报表数据
    if (reportData) {
      const delCells = this.getMergeCells(reportInfo, id, reportConfig); // 生成报表合并单元格配置，及获取要删除的单元格
      const tbodyData = this.generateData(reportConfig, reportData, delCells); //生成表体数据
      if (tbodyData.length > 0) {
        reportConfig.tbody = GenerateReportConfigService.calcPaging(
          reportConfig,
          tbodyData
        ); //计算分页，生成表体
      } else {
        reportConfig.tbody = [[]];
      }
      reportConfig.layout.pagenums = reportConfig.tbody.length;
    } else {
      reportConfig.tbody = [[]];
    }
  }

  /**
   * @description 生成报表合并单元格配置，返回合并后要删除的单元格集合
   * @author fsy
   * @date 26/07/2022
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @returns {*} 返回要删除的单元格
   * @memberof GenerateTBodyService
   */
  getMergeCells(reportInfo, id, reportConfig) {
    const delCells = {}; //要删除的
    const mergeCells = {};
    const mergeData = reportInfo.report[id + "_SPAN"]; //报表合并单元格数据
    if (mergeData) {
      mergeData.rows.forEach((merge) => {
        const info = merge.itemMap.EXTENDVALUE.replace("{", "")
          .replace("}", "")
          .split(","); //EXTENDVALUE="{colspan:2,rowspan:1,colIndex:1,rowIndex:6}"
        let colspan = 1;
        let rowspan = 1;
        let colIndex = -1;
        let rowIndex = -1;
        info.forEach((item) => {
          if (item.indexOf("colspan") > -1) {
            colspan = Number(item.split(":")[1]);
          }
          if (item.indexOf("rowspan") > -1) {
            rowspan = Number(item.split(":")[1]);
          }
          if (item.indexOf("colIndex") > -1) {
            colIndex = Number(item.split(":")[1]);
          }
          if (item.indexOf("rowIndex") > -1) {
            rowIndex = Number(item.split(":")[1]);
          }
        });
        if (colIndex > -1 && rowIndex > -1) {
          mergeCells[rowIndex + "-" + colIndex] = [rowspan, colspan];
          this.getDelCells(
            delCells,
            Number(rowIndex),
            Number(colIndex),
            Number(rowspan),
            Number(colspan)
          ); //合并后要删除的单元格集合
        }
      });
      reportConfig.layout.mergeCells = mergeCells;
    }
    return delCells;
  }

  /**
   * @description 返回合并后要删除的单元格集合
   * @author fsy
   * @param {*} delCells 删除的单元格集合
   * @param {number} rs 行开始index
   * @param {number} cs 列开始index
   * @param {number} ur 合并的行数
   * @param {number} uc 合并的列数
   * @memberof GenerateTBodyService
   */
  getDelCells(delCells, rs, cs, ur, uc) {
    const re = rs + ur - 1;
    const ce = cs + uc - 1;
    for (let r = rs; r <= re; r++) {
      for (let c = cs; c <= ce; c++) {
        if (!(r == rs && c == cs)) {
          //排除左上角单元格
          delCells[r + "-" + c] = 1;
        }
      }
    }
  }

  /**
   * @description 生成配置中的表体数据，未分页
   * @author fsy
   * @param {*} reportConfig 生成的报表配置
   * @param {*} reportData 解析生成的数据
   * @param {*} delCells 合并后要删除的单元格集合
   * @return {*} 返回未分页数据
   * @memberof GenerateTBodyService
   */
  generateData(reportConfig, reportData, delCells) {
    const colWidth = reportConfig.layout.colwidth; //列宽
    const colInfo = reportConfig.layout.colInfo;
    const tbodyData = []; //表体数据
    const defaultHeight = Number(reportConfig.layout.document.默认行高); //默认行高
    const space = Number(reportConfig.layout.document.单元格缩进) * 2; //（两端单元格缩进）
    const mergeCells = reportConfig.layout.mergeCells; //合并单元格配置
    const styles = reportConfig.layout.styles;
    reportData.forEach((item, index1) => {
      const row = {
        isPage: item.isPage,
        height: defaultHeight,
        value: [],
      };
      const heightArr = []; //行内列的行高集合
      colInfo.colList
        .filter((col) => {
          return col.isColWidth == "1";
        })
        .forEach((item2, index2) => {
          if (delCells[index1 + "-" + index2] != 1) {
            //排除合并要删除的单元格
            const col = [index2, "", 0];
            const merge = mergeCells[index1 + "-" + index2]; //合并单元格
            if (merge) {
              col[3] = merge[0];
              col[4] = merge[1];
              merge[2] = defaultHeight;
            }
            col[1] = item.itemMap[item2.显示名路径] || "";
            if (item2.isZeroShow == "0" && Number(col[1]) == 0) {
              //为0不显示（0、0.0等）
              col[1] = "";
            }
            col[2] = 5 + index2; //表体样式索引从5开始，前面5个为：页眉、标题、副标题、页脚、表头
            let textWidth = 0;
            if (col.length >= 5) {
              //col[4]列合并数
              for (let i = col[0]; i < col[0] + col[4]; i++) {
                textWidth = textWidth + colWidth[i];
              }
            } else {
              textWidth = colWidth[col[0]];
            }
            textWidth = Math.floor(textWidth - space);
            if (index2 == 0) {
              textWidth = textWidth - 1; //第一列和最后一列要减1px
            }
            if (item2.AutoWrap == "1") {
              //2字符串，3分组头 5自定义文本 换行，重新计算整行高度
              //heightArr.push(GenerateReportConfigService.getCellHeightByWidth(col[1], textWidth, item2))
              heightArr.push(
                this.getDataCellHeight(col, textWidth, styles, row, merge)
              );
            } else {
              //1实数，4自定义不换行，字体大小计算缩小
              heightArr.push(defaultHeight);
              col[1] = ReportUtils.accurateDecimal(
                col[1],
                item2.decimalNum,
                item2.autoRepairZero
              ); //计算精确度，补零是否
              this.setNumberFontHeight(
                col,
                textWidth,
                item2,
                reportConfig.layout.styles
              ); //重新计算数值类型的字体大小，即FontHeight
            }
            row.value.push(col);
          }
        });
      this.getHeightByMerge(index1, heightArr, mergeCells); //合并行影响的行高
      const maxHeight = Math.max(...heightArr); //最大行数
      row.height = maxHeight < defaultHeight ? defaultHeight : maxHeight; //行高度=行数*字体大小+4
      tbodyData.push(row);
    });
    return tbodyData;
  }

  /**
   * @description 合并行影响的行高
   * @author fsy
   * @date 27/07/2022
   * @param {*} index 当前行index
   * @param {any[]} heightArr 当前行每个单元格高度数组集合
   * @param {*} mergeCells 合并单元格集合
   * @memberof GenerateTBodyService
   */
  getHeightByMerge(index, heightArr, mergeCells) {
    for (const key in mergeCells) {
      const rowIndex = Number(key.split("-")[0]);
      const rowSpan = mergeCells[key][0];
      if (
        rowSpan > 1 &&
        mergeCells[key][2] &&
        index >= rowIndex &&
        rowIndex + rowSpan > index
      ) {
        heightArr.push(mergeCells[key][2] / rowSpan);
      }
    }
  }

  /**
   * @description 计算数据报表单元格的高度
   * @author fsy
   * @param {any[]} col 单元格配置
   * @param {*} colWidth 列宽
   * @param {any[]} styles 样式配置集合
   * @param {*} row 行配置
   * @return {*}
   * @memberof GenerateTBodyService
   */
  getDataCellHeight(col, colWidth, styles, row, merge) {
    let height = row.height;
    const style = styles[col[2]]; //单元格样式
    let line = 1;
    const fontSize = Math.abs(style.FontHeight);
    const text = col[1];
    if (text) {
      const dom = document.querySelector(".report-td-cal-dom"); //真实dom
      dom.innerHTML = text;
      const styleStr = `width:${colWidth}px;font-family:${style.FontName};font-size:${fontSize}px;font-weight:${style.FontWeight};`;
      dom.setAttribute("style", styleStr);
      const height = dom.offsetHeight;
      line = Math.ceil(height / fontSize);
    }
    height = line * fontSize + 4;
    if (height < row.height) {
      height = row.height;
    }
    if (merge) {
      merge[2] = height;
    }
    if (col[3] > 1) {
      //行合并
      col[5] = height;
      return row.height; //行高度=行数*字体大小+4
    } else {
      return height; //行高度=行数*字体大小+4
    }
  }

  /**
   * @description 计算列的数值类型的fontHeight
   * @author fsy
   * @param {any[]}  col 单元格配置
   * @param {*} width 列宽
   * @param {*} colConfig 列配置
   * @param {*} styles 样式配置集合
   * @memberof GenerateTBodyService
   */
  setNumberFontHeight(col, width, colConfig, styles) {
    const text = col[1]; //值
    const colWidth = Number(width);
    if (text) {
      const oldSize = Math.abs(colConfig.fontHeight);
      const font = `${Math.abs(colConfig.fontHeight)}px ${colConfig.fontName}`;
      const textWidth = ReportUtils.getTextWidth(text, font);
      if (textWidth >= colWidth) {
        const styleItem = JSON.parse(JSON.stringify(styles[col[2]])); //copy之前的样式
        let newSize = Math.floor((colWidth / textWidth) * oldSize - 0.5);
        if (newSize < 1) {
          newSize = 1;
        }
        styleItem.FontHeight = `-${newSize}`; //重置FontHeight
        const styleItemIndex = styles.findIndex((item) =>
          ReportUtils.deepObjEqual(item, styleItem)
        ); //判断样式是否存在，返回存在的索引
        if (styleItemIndex > -1) {
          col[2] = styleItemIndex; //存在，样式索引
        } else {
          styles.push(styleItem); //不存在追加样式列表
          col[2] = styles.length - 1; //重新给列赋值样式索引
        }
      }
    }
  }
}
export default new GenerateTBodyService();
