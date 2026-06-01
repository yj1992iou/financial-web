/**
 * 项目中的公共方法
 */
import * as math from "mathjs";

/**
 * 时间戳转日期字符串
 * @param timestamp 时间戳
 * @param format 格式模板
 */
export function formatTime(timestamp, format = "yyyy-MM-dd") {
  const complete = (num) => (num < 10 ? `0${num}` : num);
  const date = new Date(timestamp);
  const yyyy = date.getFullYear();
  const MM = complete(date.getMonth() + 1);
  const dd = complete(date.getDate());
  const hh = complete(date.getHours());
  const mm = complete(date.getMinutes());
  const ss = complete(date.getSeconds());
  return format
    .replace(/yyyy/g, yyyy)
    .replace(/MM/g, MM)
    .replace(/dd/g, dd)
    .replace(/hh/g, hh)
    .replace(/mm/g, mm)
    .replace(/ss/g, ss);
}

/**
 * 日期字符串转时间戳
 * @param time 字符串格式时间
 */
export function getTimestamp(time) {
  const dateTmp = time.replace(/-/g, "/");
  const timestamp = Date.parse(dateTmp);
  return timestamp;
}

/**
 * @description round 方法，该方法是对数值的四舍五入计算，并保留对应的小数位数
 * @param {number} value
 * @param {number} numDigits 保留位数  0或正整数
 * @returns {*}  {number}
 */
export const _round = (value, numDigits) => {
  // 参考C++实现，绝对值先乘pow(10, numDigits),然后加0.5000001的思想
  let dSign = 1;
  if (Number(value) < 0) {
    dSign = -1;
  }
  const cs = Math.pow(10, numDigits);
  const ullVal = Math.abs(Number(value)) * cs + 0.50000001;
  if (ullVal == 0) {
    // 避免 -0
    dSign = 1;
  }
  return math.round((Math.floor(ullVal) * dSign) / cs, numDigits);
};

/**
 * 获取表头
 * @param headerData 原始数据
 * @param tableName 选中表格名称
 * @param projectInfo 工程信息数据（供过滤使用）
 * @param otherData 其他数据（动态获取表头使用）
 */
export function getHeaderData(
  headerData = [],
  projectInfo = {},
  otherData = {},
  tableName = ""
) {
  const list = [];
  headerData.forEach((item) => {
    const { filter, filterSource } = item;
    if (filter && filterSource) {
      // 表头过滤
      const result = getFilterResult(filter, filterSource, projectInfo);
      if (!result) {
        return;
      }
    }
    let type = ""; //列类型
    if (item.tree === "1") {
      type = "tree";
    } else if (item.checkbox === "1") {
      //整列显示复选框
      type = "checkbox";
    } else if (item.checkbox === "2") {
      //整列（部分）显示复选框（工程量父级）
      type = "checkbox2";
    }

    if (item.name.indexOf("@") !== -1) {
      // 若表名称含“@”，则为多级表头
      const arr = item.name.split("@");
      let flag = true;
      let label = arr[0];
      let subLabel = item.unit ? `${arr[1]}${item.unit}` : arr[1];
      let subProp = item.prop || item.name.replace(/\./g, "");
      if (arr[1] === "dynamic") {
        arr[1] = tableName; //动态表头，读取选中表格名称（取费设置）
        label = item.unit ? `${arr[0]}${item.unit}` : arr[0];
        subLabel = arr[1];
        subProp = item.prop || arr[0];
      }
      list.forEach((listItem) => {
        // 找是否有同样的上级表头
        if (listItem.type === "multistage" && listItem.label === label) {
          flag = false;
          listItem.children.push({
            label: subLabel,
            prop: subProp,
            minWidth: item.width,
            align: item.align,
            headerAlign: item.headerAlign,
            isZeroShow: item.isZeroShow,
            valueMap: item.valueMap,
          }); // 如果有，追加
        }
      });
      if (flag) {
        // 若没有，则新增
        list.push({
          type: "multistage",
          label: label,
          align: item.align,
          children: [
            {
              label: subLabel,
              prop: subProp,
              minWidth: item.width,
              align: item.align,
              headerAlign: item.headerAlign,
              isZeroShow: item.isZeroShow,
              valueMap: item.valueMap,
            },
          ],
        });
      }
    } else {
      const label = item.unit ? `${item.name}${item.unit}` : item.name;
      list.push({
        type: type,
        prop: item.prop || item.name,
        label,
        minWidth: item.width,
        align: item.align,
        headerAlign: item.headerAlign,
        isZeroShow: item.isZeroShow,
        valueMap: item.valueMap,
      });
    }
  });
  return list;
}

/**
 * 获取过滤结果
 */
export function getFilterResult(filter, filterSource = [], projectInfo = {}) {
  let condition = filter;
  filterSource.forEach((item, index) => {
    const str = `filterSource\\[${index}\\]`;
    const reg = new RegExp(str, "g"); // 通过RegExp使用变量
    const regor = new RegExp("or", "g"); // 通过RegExp使用变量
    condition = condition.replace(reg, "projectInfo").replace(regor, "||");
  });
  return eval(condition);
}
