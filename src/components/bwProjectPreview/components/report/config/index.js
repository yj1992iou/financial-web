//纸张大小列表
const paperSize = [
  {
    label: "A3",
    value: "8",
  },
  {
    label: "A4",
    value: "9",
  },
  {
    label: "A5",
    value: "11",
  },
  {
    label: "信纸",
    value: "1",
  },
  {
    value: "12",
    label: "B4(JIS)",
  },
  {
    label: "B5(JIS)",
    value: "13",
  },
  {
    label: "Executive",
    value: "7",
  },
  {
    label: "Statement",
    value: "6",
  },
  {
    label: "Tabloid",
    value: "3",
  },
  {
    label: "法律专用纸",
    value: "5",
  },
];
//字体px对应pt
const fontSizePXtoPt = {
  6: 5,
  7: 5.5,
  8: 6,
  9: 7,
  10: 7.5,
  11: 8,
  12: 9,
  13: 10,
  14: 10.5,
  15: 11,
  16: 12,
  17: 13,
  18: 13.5,
  19: 14,
  20: 14.5,
  21: 16,
  24: 18,
  27: 20,
  29: 22,
  32: 24,
  35: 26,
  37: 28,
  48: 36,
  56: 42,
  64: 48,
  96: 72,
};
//字体配置列表
const fontDict = {
  FontSize: [
    {
      label: "8",
      value: "-11",
    },
    {
      label: "9",
      value: "-12",
    },
    {
      label: "10",
      value: "-13",
    },
    {
      label: "11",
      value: "-15",
    },
    {
      label: "12",
      value: "-16",
    },
    {
      label: "14",
      value: "-19",
    },
    {
      label: "16",
      value: "-21",
    },
    {
      label: "18",
      value: "-24",
    },
    {
      label: "20",
      value: "-27",
    },
    {
      label: "22",
      value: "-29",
    },
    {
      label: "24",
      value: "-32",
    },
    {
      label: "26",
      value: "-35",
    },
    {
      label: "28",
      value: "-37",
    },
    {
      label: "36",
      value: "-48",
    },
    {
      label: "48",
      value: "-64",
    },
    {
      label: "72",
      value: "-96",
    },
    {
      label: "初号",
      value: "-56",
    },
    {
      label: "小初",
      value: "-48",
    },
    {
      label: "一号",
      value: "-35",
    },
    {
      label: "小一",
      value: "-32",
    },
    {
      label: "二号",
      value: "-29",
    },
    {
      label: "小二",
      value: "-24",
    },
    {
      label: "三号",
      value: "-21",
    },
    {
      label: "小三",
      value: "-20",
    },
    {
      label: "四号",
      value: "-19",
    },
    {
      label: "小四",
      value: "-16",
    },
    {
      label: "五号",
      value: "-14",
    },
    {
      label: "小五",
      value: "-12",
    },
    {
      label: "六号",
      value: "-10",
    },
    {
      label: "小六",
      value: "-9",
    },
    {
      label: "七号",
      value: "-7",
    },
    {
      label: "八号",
      value: "-7",
    },
  ],
  FontShape: [
    {
      label: "常规",
      value: "{'FontWeight':'400','FontItalic':'0'}",
    },
    {
      label: "倾斜",
      value: "{'FontWeight':'400','FontItalic':'255'}",
    },
    {
      label: "粗体",
      value: "{'FontWeight':'700','FontItalic':'0'}",
    },
    {
      label: "粗偏斜体",
      value: "{'FontWeight':'700','FontItalic':'255'}",
    },
  ],
  FontType: [
    {
      label: "宋体",
      value: "宋体",
    },
    {
      label: "黑体",
      value: "黑体",
    },
  ],
  FontColor: [
    {
      label: "黑色",
      color: "#000000",
      colorref: "0",
      rgb: "rgb(0,0,0)",
    },
    {
      label: "褐紫红色",
      color: "#800000",
      colorref: "128",
      rgb: "rgb(128,0,0)",
    },
    {
      label: "绿色",
      color: "#008000",
      colorref: "32768",
      rgb: "rgb(0,128,0)",
    },
    {
      label: "橄榄色",
      color: "#808000",
      colorref: "32896",
      rgb: "rgb(128,128,0)",
    },
    {
      label: "海军蓝",
      color: "#000080",
      colorref: "8388608",
      rgb: "rgb(0,0,128)",
    },
    {
      label: "紫色",
      color: "#800080",
      colorref: "8388736",
      rgb: "rgb(128,0,128)",
    },
    {
      label: "青色",
      color: "#008080",
      colorref: "8421376",
      rgb: "rgb(0,128,128)",
    },
    {
      label: "灰色",
      color: "#808080",
      colorref: "8421504",
      rgb: "rgb(128,128,128)",
    },
    {
      label: "银白",
      color: "#C0C0C0",
      colorref: "12632256",
      rgb: "rgb(192,192,192)",
    },
    {
      label: "红色",
      color: "#FF0000",
      colorref: "255",
      rgb: "rgb(255,0,0)",
    },
    {
      label: "酸橙色",
      color: "#00FF00",
      colorref: "65280",
      rgb: "rgb(0,255,0)",
    },
    {
      label: "黄色",
      color: "#FFFF00",
      colorref: "65535",
      rgb: "rgb(255,255,0)",
    },
    {
      label: "蓝色",
      color: "#0000FF",
      colorref: "16711680",
      rgb: "rgb(0,0,255)",
    },
    {
      label: "紫红色",
      color: "#FF00FF",
      colorref: "16711935",
      rgb: "rgb(255,0,255)",
    },
    {
      label: "水绿色",
      color: "#00FFFF",
      colorref: "16776960",
      rgb: "rgb(0,255,255)",
    },
    {
      label: "白色",
      color: "#FFFFFF",
      colorref: "16777215",
      rgb: "rgb(255,255,255)",
    },
  ],
  colorMap: {
    "#000000": {
      label: "黑色",
      rgb: "rgb(0,0,0)",
      colorref: "0",
    },
    "#800000": {
      label: "褐紫红色",
      rgb: "rgb(128,0,0)",
      colorref: "128",
    },
    "#008000": {
      label: "绿色",
      rgb: "rgb(0,128,0)",
      colorref: "32768",
    },
    "#808000": {
      label: "橄榄色",
      rgb: "rgb(128,128,0)",
      colorref: "32896",
    },
    "#000080": {
      label: "海军蓝",
      rgb: "rgb(0,0,128)",
      colorref: "8388608",
    },
    "#800080": {
      label: "紫色",
      rgb: "rgb(128,0,128)",
      colorref: "8388736",
    },
    "#008080": {
      label: "青色",
      rgb: "rgb(0,128,128)",
      colorref: "8421376",
    },
    "#808080": {
      label: "灰色",
      rgb: "rgb(128,128,128)",
      colorref: "8421504",
    },
    "#C0C0C0": {
      label: "银白",
      rgb: "rgb(192,192,192)",
      colorref: "12632256",
    },
    "#FF0000": {
      label: "红色",
      rgb: "rgb(255,0,0)",
      colorref: "255",
    },
    "#00FF00": {
      label: "酸橙色",
      rgb: "rgb(0,255,0)",
      colorref: "65280",
    },
    "#FFFF00": {
      label: "黄色",
      rgb: "rgb(255,255,0)",
      colorref: "65535",
    },
    "#0000FF": {
      label: "蓝色",
      rgb: "rgb(0,0,255)",
      colorref: "16711680",
    },
    "#FF00FF": {
      label: "紫红色",
      rgb: "rgb(255,0,255)",
      colorref: "16711935",
    },
    "#00FFFF": {
      label: "水绿色",
      rgb: "rgb(0,255,255)",
      colorref: "16776960",
    },
    "#FFFFFF": {
      label: "白色",
      rgb: "rgb(255,255,255)",
      colorref: "16777215",
    },
  },
  colorrefMap: {
    "-16777216": {
      label: "黑色",
      color: "#000000",
      rgb: "rgb(0,0,0)",
    },
    0: {
      label: "黑色",
      color: "#000000",
      rgb: "rgb(0,0,0)",
    },
    128: {
      label: "褐紫红色",
      color: "#800000",
      rgb: "rgb(128,0,0)",
    },
    255: {
      label: "红色",
      color: "#FF0000",
      rgb: "rgb(255,0,0)",
    },
    32768: {
      label: "绿色",
      color: "#008000",
      rgb: "rgb(0,128,0)",
    },
    32896: {
      label: "橄榄色",
      color: "#808000",
      rgb: "rgb(128,128,0)",
    },
    65280: {
      label: "酸橙色",
      color: "#00FF00",
      rgb: "rgb(0,255,0)",
    },
    65535: {
      label: "黄色",
      color: "#FFFF00",
      rgb: "rgb(255,255,0)",
    },
    8388608: {
      label: "海军蓝",
      color: "#000080",
      rgb: "rgb(0,0,128)",
    },
    8388736: {
      label: "紫色",
      color: "#800080",
      rgb: "rgb(128,0,128)",
    },
    8421376: {
      label: "青色",
      color: "#008080",
      rgb: "rgb(0,128,128)",
    },
    8421504: {
      label: "灰色",
      color: "#808080",
      rgb: "rgb(128,128,128)",
    },
    12632256: {
      label: "银白",
      color: "#C0C0C0",
      rgb: "rgb(192,192,192)",
    },
    16711680: {
      label: "蓝色",
      color: "#0000FF",
      rgb: "rgb(0,0,255)",
    },
    16711935: {
      label: "紫红色",
      color: "#FF00FF",
      rgb: "rgb(255,0,255)",
    },
    16776960: {
      label: "水绿色",
      color: "#00FFFF",
      rgb: "rgb(0,255,255)",
    },
    16777215: {
      label: "白色",
      color: "#FFFFFF",
      rgb: "rgb(255,255,255)",
    },
  },
};
//对齐方式
const textAlign = {
  adjMap: {
    //自由表映射
    17: {
      //'左上'
      TextAlign: "left",
      VerticalAlign: "top",
    },
    33: {
      //'左中'
      TextAlign: "left",
      VerticalAlign: "middle",
    },
    65: {
      //'左下',
      TextAlign: "left",
      VerticalAlign: "bottom",
    },
    20: {
      //'中上',
      TextAlign: "center",
      VerticalAlign: "top",
    },
    36: {
      //'中中',
      TextAlign: "center",
      VerticalAlign: "middle",
    },
    68: {
      //'中下',
      TextAlign: "center",
      VerticalAlign: "bottom",
    },
    18: {
      //'右上',
      TextAlign: "right",
      VerticalAlign: "top",
    },
    34: {
      //'右中',
      TextAlign: "right",
      VerticalAlign: "middle",
    },
    66: {
      //'右下',
      TextAlign: "right",
      VerticalAlign: "bottom",
    },
    16: {
      TextAlign: "left",
      VerticalAlign: "top",
    },
    32: {
      TextAlign: "left",
      VerticalAlign: "middle",
    },
    64: {
      TextAlign: "left",
      VerticalAlign: "bottom",
    },
  },
  textAlignMap: {
    //数据表
    0: "left",
    1: "center",
    2: "right",
  },
};
export default {
  paperSize,
  fontDict,
  fontSizePXtoPt,
  textAlign,
};
