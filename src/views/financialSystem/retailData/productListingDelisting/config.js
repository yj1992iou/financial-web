import { exp } from "mathjs";

export const filterList = [
    {text: "常用条件过滤",value:"常用条件过滤",key:"1"},
    {text: "待审核",value:"待审核",key:"2"},
    {text: "",value:"",key:"3"},
]

export const searchList = [
    { label: "查询范围", prop: "operatorName", type: "cascader", options: [
            {value: '基本信息', label: '基本信息',children:[
                {value:'收款信息',label:'收款信息'},
                {value:'源单信息',label:'源单信息'},
            ]}
        ]
    },
    {label: "单据日期", prop: "djrq", type: "select", select:[{text:"今天",value:"今天"}]},
    {label: "审核状态", prop: "djrq", type: "select", select:[{text:"今天",value:"今天"}]},
    {label: "结算客户", prop: "jskh", type: "custom", select:[{text:"今天",value:"今天"}]},
    {label: "币别", prop: "djrq", type: "select", select:[{text:"今天",value:"今天"}]},
    {label: "部门", prop: "djrq", type: "select", select:[{text:"今天",value:"今天"}]},
    {label: "业务员", prop: "djrq", type: "select", select:[{text:"今天",value:"今天"}]},
    {label: "制单人", prop: "djrq", type: "select", select:[{text:"今天",value:"今天"}]},
    {label: "退款审核状态", prop: "djrq", type: "select", select:[{text:"今天",value:"今天"}]},
    {label: "审核人", prop: "djrq", type: "select", select:[{text:"今天",value:"今天"}]},
];

export const tableList = [
    { label: "单据日期", prop: "skzh", type: "text", },
    { label: "单据编号", prop: "skfs", type: "text", },
    { label: "审核状态", prop: "skje", type: "text", },
    { label: "结算客户分类", prop: "skjebwb", type: "text", },
    { label: "结算客户", prop: "sxf", type: "text", },
    { label: "结算客户编码", prop: "sxfbwb", type: "text", },
    { label: "币别", prop: "jyh", type: "text", },
    { label: "汇率", prop: "skbz", type: "text", },
    { label: "收款金额合计", prop: "skbz", type: "text", },
    { label: "收款金额合计本位币", prop: "skbz", type: "text", },
    { label: "收款核销金额", prop: "skbz", type: "text", },
    { label: "收款核销金额本位币", prop: "skbz", type: "text", },
    { label: "退款审核状态", prop: "skbz", type: "text", },
    { label: "优惠金额", prop: "skbz", type: "text", },
    { label: "优惠金额本位币", prop: "skbz", type: "text", },
    { label: "汇兑损益本位币", prop: "skbz", type: "text", },
    { label: "部门", prop: "skbz", type: "text", },
    { label: "单据备注", prop: "skbz", type: "text", },
    { label: "源单编号", prop: "skbz", type: "text", },
    { label: "是否生成对账单", prop: "skbz", type: "text", },
    { label: "对账单编号", prop: "skbz", type: "text", },
    { label: "合并收款单编号", prop: "skbz", type: "text", },
    { label: "本次核销总金额", prop: "skbz", type: "text", },
    { label: "本次核销总金额本位币", prop: "skbz", type: "text", },
    { label: "关联预收款单", prop: "skbz", type: "text", },
    { label: "转预收金额", prop: "skbz", type: "text", },
    { label: "转预收金额本位币", prop: "skbz", type: "text", },
    { label: "关联手续费", prop: "skbz", type: "text", },
    { label: "手续费合计", prop: "skbz", type: "text", },
    { label: "手续费本位币合计", prop: "skbz", type: "text", },
    { label: "源单来源", prop: "skbz", type: "text", },
    { label: "对账状态", prop: "skbz", type: "text", },
    { label: "对账人", prop: "skbz", type: "text", },
    { label: "对账时间", prop: "skbz", type: "text", },
    { label: "制单人", prop: "skbz", type: "text", },
    { label: "审核人", prop: "skbz", type: "text", },
    { label: "修改人", prop: "skbz", type: "text", },
    { label: "凭证字号", prop: "skbz", type: "text", },
    { label: "制单时间", prop: "skbz", type: "text", },
    { label: "审核时间", prop: "skbz", type: "text", },
    { label: "修改时间", prop: "skbz", type: "text", },
    { label: "打印次数", prop: "skbz", type: "text", },
]

// 模板管理
export const templateTableList = [
    { label: "编码", prop: "skzh", type: "custom",width: 120  },
    { label: "名称", prop: "skfs", type: "text",width: 120  },
    { label: "默认模板", prop: "skje", type: "custom",width: 120  },
    { label: "是否预置模板", prop: "skjebwb", type: "text",width: 120  },
    { label: "业务对象", prop: "skjebwb", type: "text", width: 120 },
    { label: "操作", prop: "cz", type: "custom", width: 100 },
    { label: "描述", prop: "skjebwb", type: "text",width: 200 },
]
// 新增模板-基本信息
export const jbxxCol = [
    { label:"模板类型", prop:'djbh', type:"text", width: 20, required: false, disabled: true},
    { label:"编码", prop:'djbh', type:"text", width: 20, required: true},
    { label:"名称", prop:'djbh', type:"text", width: 20, required: true},
    { label:"业务对象", prop:'djbh', type:"text", width: 20, required: true, disabled: true},
    { label:"老板", prop:'djbh', type:"text", width: 20, required: false, disabled: true},
    { label:"是否默认模板", prop:'sfmrmb', type:"custom", width: 20, required: false},
    { label:"描述", prop:'djbh', type:"text", width: 80, required: false},
]

export const zdxzCols = [
    { label: "实体名称", prop: "mc", type: "text", },
    { label: "实体编码", prop: "bm", type: "text", },
    { label: "是否必录", prop: "sfbl", type: "custom", },
    { label: "是否允许引入引出", prop: "sfxyyryc", type: "custom", },
    { label: "是否字段", prop: "sfzd", type: "custom", },
    { label: "引入属性", prop: "yrsx", type: "custom", },
    { label: "引出属性", prop: "ycsx", type: "custom", },
    { label: "是否基础资料", prop: "sfjczl", type: "custom", },
    { label: "备注", prop: "bz", type: "input", },
]
export const zdxzTableData = [
    { id:1, mc: '商品上下架', bm: 'lsbd_onoffshelf', sfbl: "0", sfxyyryc: '0', sfzd: '0', yrsx: '', ycsx: '', sfjczl: '0'
        , bz: '', children:[
            { id: 11, mc: '单据头', bm: 'lsbd_onoffshelf', sfbl: "1", sfxyyryc: '1', sfzd: '1', yrsx: '', ycsx: '', sfjczl: '1', bz: ''
            }
        ]
    },
]
// 分类
// 基本信息
export const jbxxCols = [
    { label:"商品编码", prop:'spbm', type:"text", width: 16, required: true},
    { label:"商品名称", prop:'spbm', type:"text", width: 16, required: true},
    { label:"简称", prop:'spbm', type:"text", width: 16, required: false},
    { label:"商品类别", prop:'splb', type:"custom", width: 16, required: false},
    { label:"商品标签", prop:'spbq', type:"custom", width: 16, required: false},
    { label:"条形码", prop:'txm', type:"text", width: 16, required: false},
    { label:"商品类型", prop:'splx', type:"text", width: 16, required: false},
    { label:"规格型号", prop:'ggxh', type:"text", width: 16, required: false},
    { label:"计量单位", prop:'jldw', type:"custom", width: 16, required: false},
    { label:"商品品牌", prop:'sppp', type:"text", width: 16, required: false},
    { label:"产地", prop:'cd', type:"text", width: 16, required: false},
    { label:"助记码", prop:'zjm', type:"text", width: 16, required: false},
    { label:"材质", prop:'cz', type:"text", width: 16, required: false},
    { label:"规格", prop:'gg', type:"text", width: 16, required: false},
    { label:"批次", prop:'pc', type:"text", width: 16, required: false},
    { label:"开门方向", prop:'kmfx', type:"text", width: 16, required: false},
    { label:"米重", prop:'mz', type:"text", width: 16, required: false},
    { label:"存放位置", prop:'cfwz', type:"text", width: 16, required: false},
    { label:"供应商", prop:'ggysys', type:"custom", width: 16, required: false},
    { label:"氢", prop:'hing', type:"text", width: 16, required: false},
    { label:"氦", prop:'hai', type:"text", width: 16, required: false},
    { label:"锂", prop:'li', type:"text", width: 16, required: false},
    { label:"铍", prop:'pi', type:"text", width: 16, required: false},
    { label:"责任工程师", prop:'zrgcs', type:"custom", width: 16, required: false},
    { label:"商品品牌描述", prop:'spppms', type:"text", width: 16, required: false},
    { label:"商品来源", prop:'sply', type:"text", width: 16, required: false},
]
// 新增商品类别表单配置
export const splbCols = [
    { label:"编码", prop:'bm', type:"text", width: 100, required: true},
    { label:"名称", prop:'mc', type:"text", width: 100, required: true},
    { label:"备注", prop:'bz', type:"text", width: 100, required: false},
    { label:"上级类别", prop:'sjlb', type:"custom", width: 100, required: false},
]
export const sptysxCols = [
    { label:"商品标签", prop:'spbq', type:"custom", width: 50, required: false},
    { label:"商品类型", prop:'splx', type:"select", width: 50, required: true,select:[{text:"普通",value:"普通"},{text:"服务",value:"服务"},{text:"套装",value:"套装"}]},
    { label:"商品品牌", prop:'sppp', type:"custom", width: 50, required: false},
    { label:"计量单位", prop:'jldw', type:"custom", width: 50, required: false},
    { label:"启用多单位", prop:'qyddw', type:"switch", width: 50, required: false},
    { label:"启用称重", prop:'qycz', type:"switch", width: 50, required: false},
    { label:"可为子件", prop:'kwzj', type:"switch", width: 50, required: false},
    { label:"序列号管理", prop:'xlhgl', type:"switch", width: 50, required: false},
    { label:"可为组件", prop:'kwzj', type:"switch", width: 50, required: false},
    { label:"批次管理", prop:'pcgl', type:"switch", width: 50, required: false},
    { label:"可委外", prop:'kww', type:"switch", width: 50, required: false},
    { label:"可销售", prop:'kxs', type:"switch", width: 50, required: false},
    { label:"可自制", prop:'kzz', type:"switch", width: 50, required: false},
    { label:"可采购", prop:'kcg', type:"switch", width: 50, required: false},
    { label:"可受托代销", prop:'kwtdx', type:"switch", width: 50, required: false},
    { label:"辅助属性管理", prop:'fzsxgl', type:"switch", width: 50, required: false},
    { label:"保质期管理", prop:'bzqgl', type:"switch", width: 50, required: false},
    { label:"默认供应商", prop:'mrgys', type:"custom", width: 50, required: false},
    { label:"默认仓库", prop:'mrck', type:"custom", width: 50, required: false},
    { label:"进项税率(%)", prop:'jxsl', type:"floatNum", width: 50, required: false},
    { label:"销项税率(%)", prop:'xxsl', type:"floatNum", width: 50, required: false},
    { label:"成本计算方法", prop:'cbjsff', type:"select", width: 50, required: false,select:[{text:"移动平均法",value:"移动平均法"},{text:"加权平均法",value:"加权平均法"},{text:"先进先出法",value:"先进先出法"}]},
    { label:"备货天数", prop:'bhts', type:"negative", width: 50, required: false},
    { label:"采购订单超收比例(%)", prop:'cgddcsbl', type:"text", width: 50, required: false},
    { label:"默认生产车间", prop:'mrsccj', type:"custom", width: 50, required: false},
    { label:"倒冲领料", prop:'dcll', type:"switch", width: 50, required: false},
    { label:"倒冲仓库", prop:'dcck', type:"text", width: 50, required: false},
    { label:"投料自动取整", prop:'tlzdqz', type:"switch", width: 50, required: false},
]

export const spbqCols = [
    { label:"标签名称", prop:'bqmc', type:"text", width: 100, required: true},
    { label:"标签分类", prop:'bqmc', type:"select", width: 100, required: true},
]
export const spppCols = [
    { label:"商品品牌编码", prop:'bqmc', type:"text", width: 100, required: true},
    { label:"商品品牌名称", prop:'bqmc', type:"text", width: 100, required: true},
    { label:"商品品牌分类", prop:'bqmc', type:"select", width: 100, required: false},
    { label:"备注", prop:'bqmc', type:"select", width: 100, required: false},
]
export const jldwCols = [
    { label:"单位名称", prop:'bqmc', type:"text", width: 100, required: true},
    { label:"数量小数位", prop:'bqmc', type:"floatNum", width: 100, required: false},
]
export const mrsccjCols = [
    { label:"部门编码", prop:'bqmc', type:"text", width: 100, required: false},
    { label:"部门名称", prop:'bqmc', type:"floatNum", width: 100, required: false},
    { label:"上级部门", prop:'bqmc', type:"floatNum", width: 100, required: false},
    { label:"描述", prop:'bqmc', type:"floatNum", width: 100, required: false},
]

