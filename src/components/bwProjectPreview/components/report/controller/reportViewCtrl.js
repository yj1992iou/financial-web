import ReportViewService from "./reportViewService";

class ReportViewCtrl {
  /**
   * @description 获取选中的所有报表，单行、文件夹下所有
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} ids 报表id数组
   * @memberof ReportViewCtrl
   */
  getReports(instance, ids, loading, refresh) {
    ReportViewService.getReports(instance, ids, loading, refresh);
  }

  /**
   * @description 更新所有报表数据
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {boolean} loading 是否显示loading
   * @memberof ReportViewCtrl
   */
  refreshAllReport(instance, loading) {
    this.getReports(instance, instance.ids, loading, "all");
  }

  /**
   * @description 获取对象
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {string} objName 对象名称：head title 、subTitle
   * @return {*}
   * @memberof ReportViewCtrl
   */
  getObjByName(instance, id, objName) {
    return ReportViewService.getObjByName(instance, id, objName);
  }

  /**
   * @description 设置单报表纸张样式
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @return {*} 返回报表纸张样式配置
   * @memberof ReportViewCtrl
   */
  getPageStyle(instance, id) {
    return ReportViewService.getPageStyle(instance, id);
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
   * @memberof ReportViewCtrl
   */
  getContent(instance, id, objName, key, page) {
    return ReportViewService.getContent(instance, id, objName, key, page);
  }

  /**
   * @description 替换变量
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {string} content 内容
   * @param {number} page
   * @return {*}
   * @memberof ReportViewCtrl
   */
  replaceVariable(instance, id, content, page) {
    return ReportViewService.replaceVariable(instance, id, content, page);
  }

  /**
   * @description 页眉、页脚、标题、副标题获取样式
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {string} objName
   * @return {*} 返回页眉、页脚、标题、副标题样式
   * @memberof ReportViewCtrl
   */
  getNodeStyle(instance, id, objName) {
    const commonData = this.getObjByName(instance, id, "commonData");
    const obj = commonData[objName] || {};
    const style = {
      display: "flex",
      height: `${obj.Height}px`,
      "line-height": 1,
    };
    return Object.assign(
      ReportViewService.styleTransform(
        instance,
        id,
        Number(obj.CellStyle),
        objName
      ),
      style
    );
  }

  /**
   * @description 设置表格单元格样式
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {*} cell 单元格
   * @param {number} height 行高度
   * @return {*} 返回表格单元格样式
   * @memberof ReportViewCtrl
   */
  getCellStyle(instance, id, cell, height, objName) {
    const styleCode = cell[2];
    const heightStyle = {};
    const cellHeight = cell[5];
    // 设置单元格高度
    if (height) {
      const useHeight = cellHeight ? cellHeight - 1 : height - 1;
      Object.assign(heightStyle, { height: `${useHeight}px` });
    }
    const style = {};
    if (objName === "cell" && (cell[3] > 1 || cell[4] > 1)) {
      style.overflow = "hidden";
    }
    // 返回单元格总样式
    return Object.assign(
      heightStyle,
      ReportViewService.styleTransform(instance, id, styleCode, "cell"),
      style
    );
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
   * @memberof ReportViewCtrl
   */
  getTdStyle(instance, id, cell, item, rowIndex) {
    return ReportViewService.getTdStyle(instance, id, cell, item, rowIndex);
  }

  /**
   * @description 添加空白行
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {*} id  报表id
   * @param {*} data 当前分页的数据
   * @return {*} 返回空白行数
   * @memberof ReportViewCtrl
   */
  AddBlankLines(instance, id, data) {
    return ReportViewService.AddBlankLines(instance, id, data);
  }

  /**
   * @description 获取边框宽度
   * @author fsy
   * @param {*} instance 页面this实例
   * @param {string} id 报表id
   * @return {*} 返回边框宽度
   * @memberof ReportViewCtrl
   */
  getBorderWidth(instance, id) {
    const pageHeader = this.getObjByName(instance, id, "pageHeader") || [];
    return pageHeader.length > 0 ? "1" : "0";
  }

  /**
   * @description 获取图片样式
   * @author fsy
   * @param {*} pic 图片对象
   * @param {number} pageIndex //页面索引
   * @return {*}
   * @memberof ReportViewCtrl
   */
  getPicStyle(pic, pageIndex) {
    const style = {
      left: pic.pageOffset[pageIndex].left + "px",
      top: pic.pageOffset[pageIndex].top + "px",
      width: pic.width + "px",
      height: pic.height + "px",
      opacity: pic.opacity,
    };
    return style;
  }
}
export default new ReportViewCtrl();
