import ReportViewConfig from "../config";
import { _round } from "../../../utils";

class ReportUtilsService {
  /**
   * @description 获取屏幕的dpi，用来换算英寸到px
   * @author fsy
   * @return {*} {number[]}
   * @memberof ReportUtilsService
   */
  getDPI () {
    const arrDPI = [];
    const screen = window.screen;
    if (screen.deviceXDPI != undefined) {
      arrDPI[0] = screen.deviceXDPI;
      arrDPI[1] = screen.deviceYDPI;
    } else {
      const tmpNode = document.createElement("DIV");
      tmpNode.style.cssText =
        "width:1in;height:1in;position:absolute;left:0px;top:0px;z-index:99;visibility:hidden";
      document.body.appendChild(tmpNode);
      arrDPI[0] = parseInt(tmpNode.offsetWidth);
      arrDPI[1] = parseInt(tmpNode.offsetHeight);
      tmpNode.parentNode.removeChild(tmpNode);
    }
    return arrDPI;
  }

  /**
   * @description 获取纸张大小
   * @author fsy
   * @param {*} dpi
   * @param {string} size
   * @param {string} direction
   * @return {*}
   * @memberof ReportUtilsService
   */
  getPageSize (dpi, size = "9", direction) {
    // 默认A4
    let width = 297;
    let height = 210;
    const pxSize = { height: 0, width: 0 };

    if (size === "1") {
      // 信纸Letter
      width = 285;
      height = 210;
    } else if (size === "3") {
      // Tabloid 11x17
      width = 432;
      height = 279;
    } else if (size === "5") {
      // 法律专用纸 Legal
      width = 356;
      height = 216;
    } else if (size === "6") {
      // Statement invoice
      width = 216;
      height = 140;
    } else if (size === "7") {
      // Executive
      width = 267;
      height = 185;
    } else if (size === "8") {
      // A3
      width = 420;
      height = 297;
    } else if (size === "9") {
      // A4
      width = 297;
      height = 210;
    } else if (size === "11") {
      // A5
      width = 210;
      height = 148;
    } else if (size === "12") {
      // B4(JIS)
      width = 364;
      height = 257;
    } else if (size === "13") {
      // B5(JIS)
      width = 257;
      height = 182;
    }
    // 1 为横向，0 为纵向
    if (direction === "1") {
      pxSize.width = this.mmScalerPx(dpi, width, 0);
      pxSize.height = this.mmScalerPx(dpi, height, 1);
    } else {
      pxSize.width = this.mmScalerPx(dpi, height, 0);
      pxSize.height = this.mmScalerPx(dpi, width, 1);
    }
    return pxSize;
  }

  /**
   * @description 毫米换算成px
   * @author fsy
   * @param {*} dpi
   * @param {number} num
   * @param {number} index
   * @return {*}
   * @memberof ReportUtilsService
   */
  mmScalerPx (dpi, num, index) {
    const result = (num / 10 / 2.54) * dpi[index];
    return _round(result, 2);
  }

  /**
   * @description 页面边距英寸转换成px
   * @author fsy
   * @param {*} top
   * @param {*} bottom
   * @param {*} left
   * @param {*} right
   * @param {*} borderWidth 边框宽度
   * @memberof ReportUtilsService
   */
  pageMarginToPx (top, bottom, left, right, borderWidth) {
    const list = [];
    [top, bottom, left, right].forEach((item) => {
      const value = item ? (item * 144) / 15 - borderWidth : 0;
      list.push(_round(value, 2));
    });
    return list;
  }

  /**
   * @description 字体大小PX转Pt
   * @author fsy
   * @param {*} num
   * @return {*}
   * @memberof ReportUtilsService
   */
  fontSizePXtoPt (num) {
    const px = Math.abs(num);
    const size = ReportViewConfig.fontSizePXtoPt[px]
      ? ReportViewConfig.fontSizePXtoPt[px]
      : Math.floor((px * 72) / 96);
    return size;
  }

  /**
   * @description 获取excel列字母,索引从0开始
   * @author fsy
   * @memberof ReportUtilsService
   */
  createCellLetter = function (n) {
    const ordA = "A".charCodeAt(0);
    const ordZ = "Z".charCodeAt(0);
    const len = ordZ - ordA + 1;
    let s = "";
    while (n >= 0) {
      s = String.fromCharCode((n % len) + ordA) + s;
      n = Math.floor(n / len) - 1;
    }
    return s;
  };

  /**
   * @description rgb转换转16进制color
   * @author fsy
   * @param {string} color  rgb(1,1,1)
   * @memberof ReportUtilsService
   */
  rgbToColor (color) {
    const rgb = color.split(",");
    const r = parseInt(rgb[0].split("(")[1]);
    const g = parseInt(rgb[1]);
    const b = parseInt(rgb[2].split(")")[0]);
    const hex = ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    return "#" + hex;
  }

  /**
   * @description 16进制color转rgb
   * @author fsy
   * @param {string} value  #000000
   * @memberof ReportUtilsService
   */
  colorToRgb (value) {
    // 16进制颜色值的正则
    const reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
    // 把颜色值变成小写
    let color = value.toLowerCase();
    if (reg.test(color)) {
      // 如果只有三位的值，需变成六位，如：#fff => #ffffff
      if (color.length === 4) {
        let colorNew = "#";
        for (let i = 1; i < 4; i += 1) {
          colorNew += color.slice(i, i + 1).concat(color.slice(i, i + 1));
        }
        color = colorNew;
      }
      // 处理六位的颜色值，转为RGB
      const colorChange = [];
      for (let i = 1; i < 7; i += 2) {
        colorChange.push(parseInt("0x" + color.slice(i, i + 2)));
      }
      return "RGB(" + colorChange.join(",") + ")";
    } else {
      return "RGB(0,0,0)";
    }
  }

  /**
   * @description colorref转rgb
   * @author fsy
   * @param {*} num
   * @memberof ReportUtilsService
   */
  colorrefToRgb (num) {
    let rgb = "rgb(0,0,0)";
    for (let x = 0; x <= 255; x++) {
      for (let y = 0; y <= 255; y++) {
        for (let z = 0; z <= 255; z++) {
          if (x + 256 * y + 256 * 256 * z == num) {
            rgb = "rgb(" + x + "," + y + "," + z + ")";
            return rgb;
          }
        }
      }
    }
    return rgb;
  }

  /**
   * @description colorref转16进制
   * @author fsy
   * @param {(number | string)} num
   * @memberof ReportUtilsService
   */
  colorrefToColor (num) {
    if (ReportViewConfig.fontDict.colorrefMap[num]) {
      return ReportViewConfig.fontDict.colorrefMap[num].color;
    } else {
      return this.rgbToColor(this.colorrefToRgb(num));
    }
  }

  /**
   * @description 颜色16进制转colorref
   * @author fsy
   * @param {(string)} color 16进制颜色
   * @memberof ReportUtilsService
   */
  colorToColorref (color) {
    if (ReportViewConfig.fontDict.colorMap[color]) {
      return ReportViewConfig.fontDict.colorMap[color].colorref;
    } else {
      const rgb = this.colorToRgb(color);
      const rgbList = rgb.replace("RGB(", "").replace(")", "").split(",");
      const colorref =
        Number(rgbList[0]) +
        Number(rgbList[1]) * 256 +
        Number(rgbList[2]) * 256 * 256;
      return String(colorref);
    }
  }

  /**
   * @description 透明度转换
   * @author fsy
   * @param {(number | string)} transparency
   * @memberof ReportUtilsService
   */
  transparencyToOpacity (transparency) {
    const num = Number(transparency);
    let opacity = 1;
    if (num == 0) {
      opacity = 0;
    } else {
      opacity = (num + 1) / 256;
    }
    return opacity;
  }

  /**
   * @description 透明度转换
   * @author fsy
   * @param {(number | string)} opacity
   * @memberof ReportUtilsService
   */
  opacityToTransparency (opacity) {
    const num = Number(opacity);
    let transparency = 255;
    if (num == 0) {
      transparency = 0;
    } else {
      transparency = num * 256 - 1;
    }
    return transparency;
  }

  /**
   * @description 自由表解析Flg
   * @author fsy
   * @param {*} num 值
   * @return {*} 返回配置（自动换行、不裁剪显示、自动缩放、边框）
   * @memberof ReportUtilsService
   */
  analysisFlg (num) {
    let param = {
      AutoWrap: "0",
      NoClip: "0",
      AutoSize: "0",
      BorderStyle: "0,0,0,0", //上下左右
    };
    if (num == "0") {
      return param;
    } else if (num == "2") {
      //自动换行
      param.AutoWrap = "1";
    } else if (num == "8") {
      //不裁剪显示
      param.NoClip = "1";
    } else if (num == "16") {
      //自动缩放
      param.AutoSize = "1";
    } else if (num == "61440") {
      //全边框
      param.BorderStyle = "1,1,1,1";
    } else {
      for (let a = 0; a <= 1; a++) {
        for (let b = 0; b <= 1; b++) {
          for (let c = 0; c <= 1; c++) {
            for (let d = 0; d <= 1; d++) {
              for (let e = 0; e <= 1; e++) {
                for (let f = 0; f <= 1; f++) {
                  for (let g = 0; g <= 1; g++) {
                    if (
                      a * 2 +
                      b * 8 +
                      c * 16 +
                      d * 16384 +
                      e * 32768 +
                      f * 4096 +
                      g * 8192 ==
                      num
                    ) {
                      param = {
                        AutoWrap: a.toString(),
                        NoClip: b.toString(),
                        AutoSize: c.toString(),
                        BorderStyle: d + "," + e + "," + f + "," + g,
                      };
                      return param;
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    return param;
  }

  /**
   * @description 精确位数，是否补零
   * @author fsy
   * @param {*} value 值
   * @param {any} numDigits精确度
   * @param {*} [zeroFill] 是否补零
   * @return {*}
   * @memberof ReportUtilsService
   */
  accurateDecimal (value, numDigits, zeroFill) {
    if (value == "" || isNaN(value)) {
      return value;
    }
    const _numDigits = Number(numDigits);
    const result = _round(value, _numDigits);
    if (zeroFill == "1") {
      //补零
      return result.toFixed(_numDigits);
    } else {
      //不补零
      return String(result);
    }
  }

  tCanvas = null; //临时创建的计算canvas
  /**
   * @description 计算字符宽度，根据字体
   * @author fsy
   * @param {(string|number)} text 字符
   * @param {string} font 字体
   * @return {*} 返回字符宽度
   * @memberof ReportUtilsService
   */
  getTextWidth (text, font) {
    const canvas =
      this.tCanvas || (this.tCanvas = document.createElement("canvas"));
    const context = canvas.getContext("2d");
    context.font = font;
    const metrics = context.measureText(text);
    return metrics.width;
  }

  /**
   * @description 递归判断2个对象是否相等
   * @author fsy
   * @param {*} x 值x
   * @param {*} y 值y
   * @return {*}  {boolean}
   * @memberof ReportUtilsService
   */
  deepObjEqual (x, y) {
    if (x === y) {
      return true;
    } else if (
      typeof x == "object" &&
      x != null &&
      typeof y == "object" &&
      y != null
    ) {
      // 判断两个对象都是引用数据类型时并且不为空
      if (Object.keys(x).length != Object.keys(y).length)
        // 满足以上条件继续判断对象的属性名长度是否相等
        return false;
      for (const prop in x) {
        // 属性长度相等就遍历第一个对象
        // 判断第二个对象中是否有第一个对象的属性
        if (y[prop] === undefined) {
          return false;
        } else {
          // 如果有就将属性值作为参数给当前递归函数，重新判断
          if (!this.deepObjEqual(x[prop], y[prop])) return false;
        }
      }
      return true;
    } else return false;
  }

  /**
   * @description 字符串首字母大写
   * @param {string} str 字符串
   * @return {string}
   * @memberof ReportUtilsService
   */
  firstToUpper (str) {
    if (str) {
      return str.trim().toLowerCase().replace(str[0], str[0].toUpperCase());
    } else {
      return str;
    }
  }

  /**
   * @description 获取表格高度
   * @author fsy
   * @param {*} config 生成的报表配置
   * @return {*} 返回单个报表配置的表格高度，除去页眉页脚标题副标题页边距
   * @memberof ReportUtilsService
   */
  getTableHeight (config) {
    const { 页面大小, 页面边距 } = config.layout.pageConfig;
    const tableHeight =
      页面大小.height -
      页面边距[0] -
      页面边距[1] -
      config.layout.head.Height -
      config.layout.footer.Height -
      config.layout.title.Height -
      config.layout.subTitle.Height; //单页表格的高度
    return tableHeight;
  }

  // 判断左侧树否显示
  checkTreeIsShow (item) {
    let show = false;
    function checkChildrenShow (item) {
      if (item.children) {
        for (let i = 0; i < item.children.length; i++) {
          if (item.children[i].children) {
            checkChildrenShow(item.children[i]);
            // } else if (item.children[i].显示 == "True") {
          } else if (item.children[i].show) {
            if (
              // item.children[i].是否报表 == "True" ||
              // (item.children[i].是否报表 == "False" &&
              //   item.children[i].children)
              item.children[i].report ||
              (item.children[i].report &&
                item.children[i].children)
            ) {
              show = true;
              break;
            }
          }
        }
        // } else if (item.显示 == "True") {
      } else if (item.show) {
        if (
          // item.是否报表 == "True" ||
          // (item.是否报表 == "False" && item.children)
          item.report ||
          (item.report && item.children)
        ) {
          show = true;
        }
      }
    }
    checkChildrenShow(item);
    return show;
  }
}
export default new ReportUtilsService();
