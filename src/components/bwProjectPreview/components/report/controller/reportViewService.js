import GenerateFreeReport from "./generateReportConfig/generateFreeReport/generateFreeReportService";
import GenerateDataReport from "./generateReportConfig/generateDataReport/generateDataReportService";

class ReportViewService {
  /**
   * @description 报表工厂
   * @author fsy
   * @return {*} 返回单个报表数据结构
   * @memberof ReportViewService
   */
  reportFactory() {
    return {
      document: {}, //正文配置
      pageConfig: {}, // 页面设置
      styleList: [], // 样式列表
      variableList: [], // 变量列表
      colWidth: [], // 单元格宽度集合
      pageNum: 0, // 报表张数
      pageHeader: [], // 表头
      pageData: [], // 表数据
      prePictures: [], //自由表图片
      commonData: { head: {}, title: {}, subTitle: {}, footer: {} }, // 公共数据集合：页眉、页脚、标题、副标题
    };
  }

  /**
   * @description 获取选中的所有报表，单行、文件夹下所有
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} ids 报表id数组
   * @memberof ReportViewService
   */
  getReports(instance, ids, loading, refresh) {
    instance.loading = loading;
    setTimeout(() => {
      //防止先计算在加载loading
      if (refresh == "all") {
        //刷新全部
        instance.reportData = {}; //清除缓存
      }
      const pageList = [];
      instance.precatalogpagenums = 0; // 不需要显示页码的页面数，例如封面等，不记录报表分页计数
      let startPage = 1;
      ids.forEach((id) => {
        startPage += this.getOneReport(
          instance,
          id,
          pageList,
          startPage,
          refresh
        );
      });
      this.setReportsHeadFooter(instance, pageList); //设置报表页眉页脚
      instance.pageList = pageList;
      const reportForm = document.querySelector(
        ".report-form .vue-recycle-scroller"
      );
      if (reportForm) {
        reportForm.scrollTop = 0;
        reportForm.scrollLeft = 0;
      }
      instance.loading = false;
    }, 1);
  }

  /**
   * @description 设置报表页眉页脚
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {any[]} pageList 页面列表配置
   * @memberof ReportViewService
   */
  setReportsHeadFooter(instance, pageList) {
    pageList.forEach((item) => {
      const { pageConfig } = instance.reportData[item.id];
      item.tableWidth =
        pageConfig.页面大小.width -
        pageConfig.页面边距[2] -
        pageConfig.页面边距[3] -
        2; //表格宽度
      const title = {
        value: "",
      };
      title.value = this.getContent(
        instance,
        item.id,
        "title",
        "标题",
        item.page
      );
      item.layout = {
        title,
        head: this.setReportsHeadFooterOne(instance, item, "head", "页眉"),
        subTitle: this.setReportsHeadFooterOne(
          instance,
          item,
          "subTitle",
          "副标题"
        ),
        footer: this.setReportsHeadFooterOne(instance, item, "footer", "页脚"),
      };
    });
  }

  /**
   * @description 设置页眉页脚
   * @author fsy
   * @date 24/08/2022
   * @param {*} instance 页面实例
   * @param {*} item 单页对象
   * @param {string} objName head/subTitle/footer
   * @param {string} objText 页眉/副标题/页脚
   * @returns {*}
   * @memberof ReportViewService
   */
  setReportsHeadFooterOne(instance, item, objName, objText) {
    const obj = {
      left: {},
      mid: {},
      right: {},
    };
    obj.left.value = this.getContent(
      instance,
      item.id,
      objName,
      "左" + objText,
      item.page
    ); // 值
    obj.mid.value = this.getContent(
      instance,
      item.id,
      objName,
      "中" + objText,
      item.page
    );
    obj.right.value = this.getContent(
      instance,
      item.id,
      objName,
      "右" + objText,
      item.page
    );

    if (
      obj.left.value !== "" &&
      obj.mid.value === "" &&
      obj.right.value === ""
    ) {
      obj.left.col = 3; // 占3列
      obj.mid.col = 0; // 0不显示
      obj.right.col = 0;
    } else if (
      obj.left.value === "" &&
      obj.mid.value !== "" &&
      obj.right.value === ""
    ) {
      obj.left.col = 0;
      obj.mid.col = 3;
      obj.right.col = 0;
    } else if (
      obj.left.value === "" &&
      obj.mid.value === "" &&
      obj.right.value !== ""
    ) {
      obj.left.col = 0;
      obj.mid.col = 0;
      obj.right.col = 3;
    } else if (
      obj.left.value !== "" &&
      obj.mid.value === "" &&
      obj.right.value !== ""
    ) {
      obj.left.col = 2;
      obj.mid.col = 0;
      obj.right.col = 1;
    } else {
      obj.left.col = 1;
      obj.mid.col = 1;
      obj.right.col = 1;
    }
    if (objName == "footer") {
      //页脚动态计算垂直对齐方式
      const objConfig = this.getObjByName(instance, item.id, "commonData")[
        objName
      ];
      const style = this.styleTransform(
        instance,
        item.id,
        Number(objConfig.CellStyle),
        objName
      );
      const height = Number(objConfig.Height);
      this.setCellVerticalAlign(item, obj.left, style, height);
      this.setCellVerticalAlign(item, obj.mid, style, height);
      this.setCellVerticalAlign(item, obj.right, style, height);
    }
    return obj;
  }

  /**
   * @description 设置页脚垂直对齐方式
   * @author fsy
   * @date 24/08/2022
   * @param {*} item 单页对象
   * @param {*} obj 页脚对象
   * @param {*} style 页脚样式
   * @param {number} cellHeight 页脚行高
   * @memberof ReportViewService
   */
  setCellVerticalAlign(item, obj, style, cellHeight) {
    const width = Math.floor((item.tableWidth / 3) * obj.col);
    const text = obj.value;
    let height = 0;
    if (text) {
      const dom = document.querySelector(".report-td-cal-dom"); //真实dom
      dom.innerHTML = text;
      const styleStr = `width:${width}px;font-family:${style["font-family"]};font-size:${style["font-size"]};font-weight:${style["font-weight"]};`;
      dom.setAttribute("style", styleStr);
      height = dom.offsetHeight;
    }
    if (height <= cellHeight) {
      obj.verticalAlign = "middle";
    } else {
      obj.verticalAlign = "top";
    }
  }

  /**
   * @description 获取单张报表，返回报表页数
   * @author fsy
   * @param {*} instance 页面this实例
   * @param  {string} id 报表id
   * @param {*} pageList 展示报表列表
   * @param {number} startPage 本报表起始页码
   * @param {any} [refresh] 是否刷新,all刷新全部
   * @return {*} 返回报表配置（数据+样式）
   * @memberof ReportViewService
   */
  getOneReport(instance, id, pageList, startPage, refresh) {
    this.getReport(instance, id, refresh); //获取报表配置，并存存到instance.reportData里面
    if (instance.reportData[id]) {
      const { pageNum, pageData } = instance.reportData[id];
      // 创建所有报表结构
      for (let index = 0; index < pageNum; index++) {
        const page = startPage + index;
        pageList.push({
          id,
          page,
          onlyId: id + "_" + page,
          data: pageData[index],
          ready: true,
        });
      }
      return pageNum;
    } else {
      return 0;
    }
  }

  /**
   * @description 获取报表配置，并存存到instance.reportData里面
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {string} id 报表id
   * @param {any} [refresh] 是否刷新
   * @memberof ReportViewService
   */
  getReport(instance, id, refresh) {
    if (instance.reportData[id] == undefined || refresh) {
      // 判断数据不存在或者需要刷新，重新生成配置
      let reportDataConfig = null;
      if (instance.reportInfo.reportConfig[id] == undefined) {
        reportDataConfig = this.generateReportConfigOne(
          instance.reportInfo,
          id
        ); //生成报表配置
      } else {
        reportDataConfig = instance.reportInfo.reportConfig[id];
      }
      // console.log(instance.reportInfo.report[id], reportDataConfig)
      if (reportDataConfig) {
        this.saveReport(instance, id, reportDataConfig); // 存储报表数据
      } else {
        instance.$message({
          type: "error",
          message: "[" + id + "]获取配置失败！",
        });
      }
    }
  }

  /**
   * @description 存储报表数据
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {string} id 报表id
   * @param {*} res 报表配置
   * @memberof ReportViewService
   */
  saveReport(instance, id, res) {
    const structure = this.reportFactory();
    const { layout, thead, tbody } = res;
    const {
      document,
      pageConfig,
      pagenums,
      head,
      title,
      subTitle,
      footer,
      colwidth,
      styles,
      prePictures,
      变量列表,
    } = layout;
    // 设置配置信息、变量列表、样式列表、单元格宽度、表头、表数据
    Object.assign(structure, {
      document,
      pageConfig,
      styleList: styles,
      variableList: 变量列表,
      colWidth: colwidth,
      pageHeader: thead,
      pageNum: pagenums,
      pageData: tbody,
      prePictures,
    });
    // 设置标题、副标题、页眉、页脚
    Object.assign(structure.commonData, { head, title, subTitle, footer });
    instance.reportData[id] = structure;
  }

  /**
   * @description 设置单报表纸张样式
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @return {*} 返回报表纸张样式配置
   * @memberof ReportViewService
   */
  getPageStyle(instance, id) {
    const pageConfig = this.getObjByName(instance, id, "pageConfig");
    if (pageConfig) {
      const { 页面大小, 页面边距 } = pageConfig;
      // 设置单张报表宽度，供虚拟加载计算使用
      instance.pageHeight = 页面大小.height;
      const pageWidth = 页面大小.width;
      if (pageWidth > instance.allPageWidth) {
        instance.allPageWidth = pageWidth;
      }
      // 获取页面边距
      const pagePadding = this.getPagePadding(页面边距);
      // 设置单报表样式
      return Object.assign(
        { border: "1px solid #9C9E9C" },
        { width: 页面大小.width + "px", height: 页面大小.height + "px" },
        pagePadding
      );
    }
    return {};
  }

  /**
   * @description 获取展示内容
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {string} objName
   * @param {string} key
   * @param {number} page
   * @return {*} 返回页面展示内容
   * @memberof ReportViewService
   */
  getContent(instance, id, objName, key, page) {
    // 获取内容
    const commonData = this.getObjByName(instance, id, "commonData");
    const obj = commonData[objName];
    const content = obj[key];
    // 返回替换变量后的内容
    return this.replaceVariable(instance, id, content, page);
  }

  /**
   * @description 获取对象
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {string} objName 对象名称：head title 、subTitle
   * @return {*}
   * @memberof ReportViewService
   */
  getObjByName(instance, id, objName) {
    if (id) {
      const item = instance.reportData[id];
      if (item) {
        return item[objName];
      } else {
        return objName === "commonData"
          ? { head: {}, title: {}, subTitle: {}, footer: {} }
          : null;
      }
    } else {
      return objName === "commonData"
        ? { head: {}, title: {}, subTitle: {}, footer: {} }
        : null;
    }
  }

  /**
   * @description 替换变量
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {string} text 内容
   * @param {number} page
   * @return {*}
   * @memberof ReportViewService
   */
  replaceVariable(instance, id, content, page) {
    if (id && content) {
      content = content.replace(/\t/g, ""); // 去掉\t
      // 添加页码
      if (page && page - instance.precatalogpagenums > 0) {
        const num = page - instance.precatalogpagenums;
        content = content.replace("[页码]", num);
      } else {
        content = content.replace("[页码]", "");
      }
      content = content.replace(/\[换行\]/gi, "\n");
      const reg = /\[(.*?)\]/gi;
      const variableLists = content.match(reg);
      const variableList =
        this.getObjByName(instance, id, "variableList") || {};
      if (variableLists) {
        for (let index = 0; index < variableLists.length; index++) {
          const variable = variableLists[index];
          const replaceStr = variableList[variable.replace(reg, "$1")] || "";
          content = content.replace(variable, replaceStr);
        }
      }
    }
    return content;
  }

  /**
   * @description 设置表格单元格td样式
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {*} cell 单元格
   * @param {*} item  报表当前分页信息
   * @param {*} rowIndex 当前页行index
   * @return {*} 返回表格单元格td样式
   * @memberof ReportViewService
   */
  getTdStyle(instance, id, cell, item, rowIndex) {
    const styleCode = cell[2];
    const styleList = this.getObjByName(instance, id, "styleList") || [];
    const pageHeader = this.getObjByName(instance, id, "pageHeader") || [];
    const style = styleList[styleCode];
    const tdStyle = {};
    const nowPageRowLen = item.data.length;
    // 自由表画边框
    if (style && pageHeader.length === 0 && style.BorderStyle) {
      const borderList = style.BorderStyle.split(",");
      if (borderList[0] === "1") {
        if (cell[3] && cell[6] > cell[3]) {
          //跨页单元格（下一页）
          tdStyle["border-top"] = "1px solid transparent";
        } else {
          tdStyle["border-top"] = "1px solid #000";
        }
      }
      if (borderList[1] === "1") {
        if (
          cell[3] &&
          (cell[6] == cell[3] ||
            (cell[3] + rowIndex > nowPageRowLen && cell[6] > cell[3]))
        ) {
          //跨页单元格（上一页）
          tdStyle["border-bottom"] = "1px solid transparent";
        } else {
          tdStyle["border-bottom"] = "1px solid #000";
        }
      }
      if (borderList[2] === "1") {
        tdStyle["border-left"] = "1px solid #000";
      }
      if (borderList[3] === "1") {
        tdStyle["border-right"] = "1px solid #000";
      }
    }
    // 返回单元格总样式
    return tdStyle;
  }

  /**
   * @description 样式转换（将报表配置的样式转换为css）
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {number} styleCode
   * @param {string} objName
   * @return {*}
   * @memberof ReportViewService
   */
  styleTransform(instance, id, styleCode, objName, height) {
    const styleList = this.getObjByName(instance, id, "styleList") || [];
    const reportType = instance.reportInfo.report[id]
      ? instance.reportInfo.report[id].tag
      : "rule";
    const style = styleList[styleCode];
    if (style) {
      const cellStyle = {};
      const size = Math.abs(style.FontHeight);
      if (size < 12 && objName !== "cell" && objName !== "title") {
        //页眉页脚标题副标题字体问题
        instance.transformScaleList[objName + "-l"] = {
          //左
          transform: `scale(${size / 12})`, //字体小于12px 要缩放
          "transform-origin": `left ${
            style.VerticalAlign == "middle" ? "center" : style.VerticalAlign
          }`, //缩放方向
        };
        instance.transformScaleList[objName + "-m"] = {
          //中
          transform: `scale(${size / 12})`, //字体小于12px 要缩放
          "transform-origin": `center ${
            style.VerticalAlign == "middle" ? "center" : style.VerticalAlign
          }`, //缩放方向
        };
        instance.transformScaleList[objName + "-r"] = {
          //右
          transform: `scale(${size / 12})`, //字体小于12px 要缩放
          "transform-origin": `right ${
            style.VerticalAlign == "middle" ? "center" : style.VerticalAlign
          }`, //缩放方向
        };
      }
      // 单元格样式
      Object.assign(cellStyle, {
        color: style.FontColor,
        "font-size": `${size}px`,
        "font-family": style.FontName + "!important",
        "font-weight": style.FontWeight,
        "font-style": style.FontItalic == "0" ? "normal" : "italic",
        "line-height": "1",
        "justify-content":
          style.TextAlign == "left"
            ? "flex-start"
            : style.TextAlign == "right"
            ? "flex-end"
            : "center",
        "text-align": style.TextAlign,
        "align-items":
          style.VerticalAlign == "top"
            ? "flex-start"
            : style.VerticalAlign == "bottom"
            ? "flex-end"
            : "center",
        "word-break": style.AutoWrap == "1" ? "break-word" : "keep-all",
        //'white-space': style.AutoWrap == '1' ? 'normal' : 'nowrap', // 自动换行AutoWrap=='1'
        "white-space": style.AutoWrap == "1" ? "pre-wrap" : "pre", // 自动换行AutoWrap=='1' 解决换行、空格问题
        overflow: style.NoClip == "1" ? "visible" : "hidden", // 不剪裁显示NoClip=='1'
      });
      style.FontUnderline === "1" &&
        style.FontStrikeOut === "1" &&
        (cellStyle["text-decoration"] = "underline line-through");
      style.FontUnderline === "1" &&
        style.FontStrikeOut !== "1" &&
        (cellStyle["text-decoration"] = "underline");
      style.FontUnderline !== "1" &&
        style.FontStrikeOut === "1" &&
        (cellStyle["text-decoration"] = "line-through");
      if (size < 12 && (objName === "cell" || objName === "title")) {
        //表题、表体字体问题
        const scale = size / 12;
        cellStyle["transform"] = `scale(${scale})`; //字体小于12px 要缩放
        cellStyle["transform-origin"] = `${style.TextAlign} ${
          style.VerticalAlign == "middle" ? "center" : style.VerticalAlign
        }`; //缩放方向
        //if(reportType=='unrule'){ // 自由报表
        const widthPer = 100 / scale;
        cellStyle.width = widthPer + "%"; //防止缩放后，换行显示宽变小
        cellStyle["margin-left"] =
          style.TextAlign == "left"
            ? 0
            : style.TextAlign == "right"
            ? 100 - widthPer + "%"
            : (100 - widthPer) * 0.5 + "%"; //放大宽度要解决偏移问题
        //}
      }
      return cellStyle;
    } else {
      return {};
    }
  }

  /**
   * @description 添加空白行
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {*} data 当前分页的数据
   * @return {*} 返回空白行数
   * @memberof ReportViewService
   */
  AddBlankLines(instance, id, data) {
    const pageHeader = this.getObjByName(instance, id, "pageHeader") || [];
    const document = this.getObjByName(instance, id, "document") || {};
    const defaultHeight = document.默认行高 || 20; //默认行高
    const borderWidth = document.表格边框 == "1" ? document.边框宽度 * 2 : 0;
    if (pageHeader.length > 0) {
      // 数据表需补充空白行，以填满页面
      const tableContainer = instance.$refs[`tableContainer_${id}`];
      if (tableContainer) {
        const height = tableContainer.offsetHeight - borderWidth; //表格边框上下线
        let sum = 0;
        pageHeader.map((item) => {
          sum += item.height;
        });
        data.map((item) => {
          sum += item.height;
        });
        const line = Math.floor((height - sum) / defaultHeight); // 默认行高20
        return line > 0 ? line : 0;
      } else {
        return 0;
      }
    } else {
      return 0;
    }
  }

  /**
   * @description 获取纸张边距
   * @author fsy
   * @param {*} padding 页面边距
   * @return {*} 返回样式
   * @memberof ReportViewService
   */
  getPagePadding(padding) {
    return {
      padding: `${padding[0]}px ${padding[3]}px ${padding[1]}px ${padding[2]}px`,
    };
  }

  /**
   * @description 生成单个报表配置（数据+样式）
   * @author fsy
   * @param {*} reportInfo 报表配置对象
   * @param {string} id  报表id
   * @param {boolean} [save] 是否存入全局对象
   * @return {*} 返回单个报表配置对象
   * @memberof ReportViewService
   */
  generateReportConfigOne(reportInfo, id) {
    const report = reportInfo.report[id]; // 单个报表配置
    let reportConfig = null;
    if (report && report.tableStyle) {
      if (report.tag == "unrule") {
        //自由报表
        reportConfig = GenerateFreeReport.generateConfig(reportInfo, id); // 生成自由报表
      } else {
        //数据报表
        reportConfig = GenerateDataReport.generateConfig(reportInfo, id); // 生成数据报表
      }
    }
    reportInfo.reportConfig[id] = reportConfig;
    return reportConfig;
  }
}
export default new ReportViewService();
