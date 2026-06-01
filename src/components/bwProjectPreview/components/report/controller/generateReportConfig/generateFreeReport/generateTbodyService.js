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
    const rows = reportInfo.report[id].tableStyle.rows;
    const mergeCells = {};
    const delCells = {};
    rows.forEach((row) => {
      row.cellArrays.forEach((col) => {
        if (col.ur != "0" && col.uc != "0") {
          mergeCells[row.index + "-" + col.index] = [col.ur, col.uc];
          this.getDelCells(
            delCells,
            Number(row.index),
            Number(col.index),
            Number(col.ur),
            Number(col.uc)
          ); //合并后要删除的单元格集合
        }
      });
    });
    reportConfig.layout.mergeCells = mergeCells;
    const tbodyData = this.generateData(
      reportInfo,
      id,
      rows,
      reportConfig,
      delCells
    ); //生成表体数据
    if (tbodyData.length > 0) {
      reportConfig.tbody = GenerateReportConfigService.calcPaging(
        reportConfig,
        tbodyData
      ); //计算分页，生成表体
    } else {
      reportConfig.tbody = [[]];
    }
    reportConfig.layout.pagenums = reportConfig.tbody.length;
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
   * @description 返回合表体数据（未分页）
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {*} reportConfig 单个报表模型配置
   * @param {any[]} rows 标准模板的表体配置
   * @param {*} delCells 合并后要删除的单元格集合
   * @return {*} 返回合表体数据（未分页）
   * @memberof GenerateTBodyService
   */
  generateData(reportInfo, id, rows, reportConfig, delCells) {
    const report = reportInfo.report[id];
    const tbodyData = []; //表体数据
    const colWidth = reportConfig.layout.colwidth; //列宽
    const styles = reportConfig.layout.styles;
    const rowSpanMap = {};
    rows.forEach((row, rowIndex) => {
      const rowItem = {
        height: Number(row.height),
        fixRowheight: row.fixRowheight, //'1'固定高度
        index: rowIndex,
        value: [],
      };
      const heightArr = []; //行内列的行高集合
      row.cellArrays.forEach((col, colIndex) => {
        if (report.tableName == "目录") {
          //解决目录，列配置缺失
          if (colIndex == 0 && col.index == "1") {
            //国网第一列丢失
            const colItem = [0, "", Number(col.style) + 4];
            rowItem.value.push(colItem);
          }
          if (
            row.cellArrays[0].index == "0" &&
            colIndex == 1 &&
            col.index == "2"
          ) {
            //技改第二列丢失
            const colItem = [1, "", Number(col.style) + 4];
            rowItem.value.push(colItem);
          }
        }
        if (delCells[row.index + "-" + col.index] != 1) {
          const colItem = [];
          colItem[0] = Number(col.index);
          if (report.tableName == "目录" && col.value) {
            colItem[1] = col.value.replace(
              "[目录间隔Ex]",
              "....................................................................................................................................................................."
            );
            colItem[1] = GenerateReportConfigService.replaceVariable(
              reportConfig.layout.变量列表,
              colItem[1]
            ); //自由表要先渲染变量
          } else {
            colItem[1] = GenerateReportConfigService.replaceVariable(
              reportConfig.layout.变量列表,
              col.value
            ); //自由表要先渲染变量
          }
          colItem[2] = Number(col.style) + 4;
          if (Number(col.ur) > 0 && Number(col.uc) > 0) {
            colItem[3] = Number(col.ur);
            colItem[4] = Number(col.uc);
          }
          // if (colItem[3] > 1) {//行合并
          //   rowSpanMap[row.index + '-' + rowItem.value.length] = colItem
          // } else {
          //   heightArr.push(this.getFreeCellHeight(reportConfig, colItem, colWidth, styles, rowItem))
          //   this.setFreeFontHeight(reportConfig, colItem, colWidth, styles, rowItem)//重新计算字体大小，即FontHeight
          // }
          heightArr.push(
            this.getFreeCellHeight(
              reportConfig,
              colItem,
              colWidth,
              styles,
              rowItem
            )
          );
          this.setFreeFontHeight(
            reportConfig,
            colItem,
            colWidth,
            styles,
            rowItem
          ); //重新计算字体大小，即FontHeight
          rowItem.value.push(colItem);
        }
      });
      if (row.fixRowheight != "1") {
        //fixRowheight=='1'固定高度
        const maxHeight = Math.max(...heightArr); //最大行数
        rowItem.height = maxHeight;
      }
      tbodyData.push(rowItem);
    });
    //this.handleRowSpanCell(reportConfig, tbodyData, rowSpanMap) //处理行合并的单元格
    return tbodyData;
  }

  /**
   * @description 处理行合并的单元格
   * @author fsy
   * @date 11/07/2022
   * @param {*} reportInfo 报表配置对象
   * @param {any[]} tbodyData 表体数据
   * @param {*} rowSpanMap 行合并单元格map
   * @memberof GenerateTBodyService
   */
  handleRowSpanCell(reportConfig, tbodyData, rowSpanMap) {
    const colWidth = reportConfig.layout.colwidth; //列宽
    const styles = reportConfig.layout.styles;
    tbodyData.forEach((row, rowIndex) => {
      row.value.forEach((cell, cellIndex) => {
        if (cell[3] > 1) {
          let rowSpanHeight = 0; //行合并高度
          for (let index = rowIndex; index < rowIndex + cell[3]; index++) {
            rowSpanHeight = rowSpanHeight + tbodyData[index].height;
          }
          this.getFreeCellHeight(
            reportConfig,
            cell,
            colWidth,
            styles,
            row,
            rowSpanHeight
          );
          this.setFreeFontHeight(reportConfig, cell, colWidth, styles, row); //重新计算字体大小，即FontHeight
        }
      });
    });
  }

  /**
   * @description 计算自由表单元格的高度
   * @author fsy
   * @param {*} reportConfig 单个报表模型配置
   * @param {any[]} col 单元格配置
   * @param {*} colWidthList 列宽列表
   * @param {any[]} styles 样式配置集合
   * @param {*} row 行配置
   * @return {*}
   * @memberof GenerateTBodyService
   */
  getFreeCellHeight(
    reportConfig,
    col,
    colWidthList,
    styles,
    row,
    rowSpanHeight
  ) {
    let height = row.height;
    const style = styles[col[2]]; //单元格样式
    if (style.AutoWrap == "0" && style.AutoSize == "0" && style.NoClip == "0") {
      //不换行、不缩放、剪裁
      col[1] = col[1] ? col[1].split("\n")[0] : ""; //处理含有换行符的文本，不换行显示
    }
    if ((row.fixRowheight != "1" || col[3] > 1) && style.AutoWrap == "1") {
      //自动换行，且（不固定高度或者合并行）
      let line = 1;
      const fontSize = Math.abs(style.FontHeight);
      const text = col[1];
      if (text) {
        let colWidth = 0;
        if (col.length >= 5) {
          //col[4]列合并数
          for (let index = col[0]; index < col[0] + col[4]; index++) {
            colWidth = colWidth + colWidthList[index];
          }
        } else {
          colWidth = colWidthList[col[0]];
        }
        const space = Number(reportConfig.layout.document.单元格缩进) * 2; //单元格间隙（两端单元格缩进）
        colWidth = Math.floor(colWidth - space);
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
    }

    if (col[3] > 1) {
      //行合并
      //col[5] = rowSpanHeight > height ? rowSpanHeight : height
      col[5] = height;
      return row.height; //行高度=行数*字体大小+4
    } else {
      return height; //行高度=行数*字体大小+4
    }
  }

  /**
   * @description 计算自由表的FontHeight
   * @author fsy
   * @param {*} reportConfig 单个报表模型配置
   * @param {any[]} col 单元格配置
   * @param {*} colWidthList 列宽列表
   * @param {any[]} styles 样式集合
   * @param {*} row 行配置
   * @memberof GenerateTBodyService
   */
  setFreeFontHeight(reportConfig, col, colWidthList, styles, row) {
    const style = styles[col[2]]; //单元格样式
    const space = Number(reportConfig.layout.document.单元格缩进) * 2; //单元格间隙（两端单元格缩进）
    if (
      (row.fixRowheight == "1" || style.AutoWrap != "1") &&
      style.AutoSize == "1"
    ) {
      //(不固定行高+自动换行不会缩放)固定行高或者不自动换行会缩放
      const text = col[1];
      if (text) {
        let colWidth = 0;
        if (col.length >= 5) {
          //col[4]列合并数
          for (let index = col[0]; index < col[0] + col[4]; index++) {
            colWidth = colWidth + colWidthList[index];
          }
        } else {
          colWidth = colWidthList[col[0]];
        }
        colWidth = Math.floor(colWidth - space);
        const oldSize = Math.abs(style.FontHeight);
        const font = `${Math.abs(style.FontHeight)}px ${style.FontName}`;
        const textWidth = ReportUtils.getTextWidth(text, font);
        if (row.fixRowheight == "1" && style.AutoWrap == "1") {
          //固定行高且自动换行，多行显示
          let height = row.height; //单元格高
          const line = Math.ceil(textWidth / colWidth);
          if (col[3] > 1) {
            //合并行
            height = col[5];
          }
          if (line > 1 && height < line * oldSize + 4) {
            //原始字体超过1行时
            const styleItem = JSON.parse(JSON.stringify(style)); //copy之前的样式
            let FontHeight = Math.floor(
              Math.sqrt((colWidth * (height - 4)) / text.length)
            );
            if (FontHeight < 1) {
              FontHeight = 1;
            }
            if (FontHeight < oldSize) {
              styleItem.FontHeight = `-${FontHeight}`; //重置FontHeight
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
        } else {
          //不自动换行，一行显示
          if (textWidth >= colWidth) {
            const styleItem = JSON.parse(JSON.stringify(style)); //copy之前的样式
            let newSize = Math.floor((colWidth / textWidth) * oldSize);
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
  }
}
export default new GenerateTBodyService();
