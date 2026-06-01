// 基本信息
export const jbxxCols = [
    { label:"商品编码", prop:'spbm', type:"text", width: 16, required: true},
    { label:"商品名称", prop:'spbm', type:"text", width: 16, required: true},
    { label:"简称", prop:'spbm', type:"text", width: 16, required: false},
    { label:"商品类别", prop:'splb', type:"custom", width: 16, required: false},
    { label:"商品标签", prop:'spbq', type:"custom", width: 16, required: false},
    { label:"条形码", prop:'txm', type:"text", width: 16, required: false},
    { label:"商品类型", prop:'splx', type:"select", width: 16, required: false,select:[{text:"普通",value:"普通"},{text:"服务",value:"服务"},{text:"套装",value:"套装"}]},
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
    { label:"供应商", prop:'gys', type:"custom", width: 16, required: false},
    { label:"氢", prop:'hing', type:"text", width: 16, required: false},
    { label:"氦", prop:'hai', type:"text", width: 16, required: false},
    { label:"锂", prop:'li', type:"text", width: 16, required: false},
    { label:"铍", prop:'pi', type:"text", width: 16, required: false},
    { label:"责任工程师", prop:'zrgcs', type:"custom", width: 16, required: false},
    { label:"商品品牌描述", prop:'spppms', type:"text", width: 16, required: false},
    { label:"商品来源", prop:'sply', type:"text", width: 16, required: false,disabled: true},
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
    { label:"部门名称", prop:'bqmc', type:"text", width: 100, required: false},
    { label:"上级部门", prop:'bqmc', type:"text", width: 100, required: false},
    { label:"描述", prop:'bqmc', type:"text", width: 100, required: false},
]

export const gysCols = [
    { label:"辅助资料编码", prop:'bm', type:"text", width: 100, required: true},
    { label:"辅助资料名称", prop:'mc', type:"text", width: 100, required: true},
    { label:"辅助资料分类", prop:'fl', type:"select", width: 100, required: true},
    { label:"备注", prop:'remark', type:"text", width: 100, required: false},
]

// 商品特性
export const sptxCols = [
    { label:"启用称重", prop:'qycg', type:"custom", width: 20, required: false,tips:"启用称重为零售专用"},
    { label:"序列号管理", prop:'xlhgl', type:"custom", width: 20, required: false},
    { label:"批次管理", prop:'pcgl', type:"custom", width: 20, required: false},
    { label:"可销售", prop:'kxs', type:"custom", width: 20, required: false},
    { label:"可采购", prop:'kcg', type:"custom", width: 20, required: false},
    { label:"可受托代销", prop:'kstdx', type:"custom", width: 20, required: false},
    { label:"可为子件", prop:'kwzj', type:"custom", width: 20, required: false},
    { label:"可为组件", prop:'kwzuj', type:"custom", width: 20, required: false},
    { label:"可委外", prop:'kww', type:"custom", width: 20, required: false},
    { label:"可自制", prop:'kzz', type:"custom", width: 20, required: false},
    { label:"保质期管理", prop:'bzqgl', type:"custom", width: 100, required: false},
    { label:"辅助属性管理", prop:'fzsxgl', type:"custom", width: 100, required: false, tips: "购买零售模块后，若不填写辅助属性明细，则商品上下架列表不展示，且POS端无法开单"},
]
// 商品条码
export const sptmTableList = [
    { label: "", prop: "custom", type: "text", },
    { label: "单位", prop: "custom", type: "text", },
    { label: "条形码", prop: "custom", type: "text", },
    { label: "单位备注", prop: "custom", type: "text", },
]
// 价格设置
export const jgszTableList = [
    { label: "单位", prop: "text", type: "text", },
    { label: "条形码", prop: "text", type: "text", },
    { label: "采购价", prop: "text", type: "text", },
    { label: "最高采购价", prop: "text", type: "text", },
    { label: "委外价", prop: "text", type: "text", },
    { label: "参考成本", prop: "text", type: "text", },
    { label: "配送价", prop: "text", type: "text", },
    { label: "批发价", prop: "text", type: "text", },
    { label: "零售价", prop: "text", type: "text", },
    { label: "统一会员价", prop: "text", type: "text", },
    { label: "最低销售价", prop: "text", type: "text", },
    { label: "价格等级一", prop: "text", type: "text", },
    { label: "价格等级二", prop: "text", type: "text", },
    { label: "价格等级三", prop: "text", type: "text", },
]

// 库存预警
export const kcyjCols = [
    { label:"最低库存数量", prop:'qycg', type:"negative", width: 20, required: false,tips:"启用称重为零售专用"},
    { label:"安全库存数量", prop:'xlhgl', type:"negative", width: 20, required: false},
    { label:"最高库存数量", prop:'pcgl', type:"negative", width: 20, required: false},
]
export const kcyjTableList = [
    { label: "", prop: "custom", type: "text", },
    { label: "仓库编码", prop: "custom", type: "text", },
    { label: "仓库名称", prop: "custom", type: "text", },
    { label: "最低库存数量", prop: "custom", type: "text", },
    { label: "安全库存数量", prop: "custom", type: "text", },
    { label: "最高库存数量", prop: "custom", type: "text", },
]
// 生产信息
export const scxxCols = [
    { label:"固定提前期（天）", prop:'gdtqq', type:"negative", width: 20, required: false},
    { label:"最小订货量（基本单位）", prop:'zxdhd', type:"text", width: 20, required: false},
    { label:"默认生产车间", prop:'mrsccj', type:"custom", width: 20, required: false},
    { label:"计划员", prop:'jhy', type:"custom", width: 20, required: false},
    { label:"标准工时", prop:'bzgs', type:"floatNum", width: 20, required: false},
    { label:"工时单位", prop:'gsdw', type:"select", width: 20, required: false,select:[{text:"时",value:"时"},{text:"分",value:"分"},{text:"秒",value:"秒"}]},
    { label:"", prop:'checkCustom', type:"custom", width: 60, required: false},
    { label:"BOM编号", prop:'BOMBh', type:"text", width: 20, required: false},
]
// 财务信息
export const cwxxCols = [
    { label:"成本计算方法", prop:'qycg', type:"select", width: 20, required: false,select:[{text:"移动平均法",value:"移动平均法"},{text:"加权平均法",value:"加权平均法"},{text:"先进先出法",value:"先进先出法"}]},
    { label:"商品开票名称", prop:'xlhgl', type:"text", width: 20, required: false},
    { label:"商品开票规格型号", prop:'pcgl', type:"text", width: 20, required: false},
    { label:"税收分类编码", prop:'pcgl', type:"text", width: 20, required: false},
    { label:"进项税率(%)", prop:'pcgl', type:"floatNum", width: 20, required: false},
    { label:"销项税率(%)", prop:'pcgl', type:"floatNum", width: 20, required: false},
    { label: "", prop:'pcgl', type:"custom", width: 20, required: false},
]
// 其他信息
export const qtxxCols = [
    { label:"默认仓库", prop:'mrck', type:"custom", width: 20, required: false,},
    { label:"默认供应商", prop:'mrgys', type:"custom", width: 20, required: false},
    { label:"采购员", prop:'cgy', type:"custom", width: 20, required: false},
    { label:"采购订单超收比例", prop:'cgddbl', type:"floatNum", width: 20, required: false},
    { label:"注册证号", prop:'zczh', type:"text", width: 20, required: false},
    { label:"生产许可证", prop:'scxkz', type:"text", width: 20, required: false},
    { label:"备货天数", prop:'bhts', type:"negative", width: 20, required: false},
    { label:"最小包装量（基本单位）", prop:'zxbzl', type:"negative", width: 20, required: false},
    { label:"交货周期（天）", prop:'jhts', type:"negative", width: 20, required: false},
    { label:"重量单位", prop:'zldw', type:"custom", width: 20, required: false},
    { label:"毛重", prop:'mz', type:"floatNum", width: 20, required: false},
    { label:"净重", prop:'jz', type:"floatNum", width: 20, required: false},
    { label:"长", prop:'c', type:"floatNum", width: 20, required: false},
    { label:"宽", prop:'k', type:"floatNum", width: 20, required: false},
    { label:"高", prop:'g', type:"floatNum", width: 20, required: false},
    { label:"体积", prop:'tj', type:"floatNum", width: 20, required: false},
    { label:"体积单位", prop:'tjdw', type:"custom", width: 20, required: false},
    { label:"", prop:'', type:"occupy", width: 60, occupy: true},
]
