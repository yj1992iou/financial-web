// 基本信息
export const cols = [
    { label:"单据编号", prop:'djbh', type:"text", width: 20, required: true},
    { label:"结算客户", prop:'jskh', type:"custom", width: 20, required: true},
    { label:"单据日期", prop:'djrq', type:"date", width: 20, required: true},
    { label:"部门", prop:'bm', type:"custom", width: 20},
    { label:"业务员", prop:'ywy', type:"custom", width: 20},
    { label:"汇率", prop:'hl', type:"floatNum", width: 20, required: true},
    { label:"币别", prop:'bb', type:"custom", width: 20, required: true},
    { label:"应收款余额", prop:'yskye', type:"floatNum", width: 20},
    { label:"上次欠款", prop:'scqk', type:"floatNum", width: 20},
    { occupy: true,width: 20},
    { label:"单据备注", prop:'djbz', type:"textarea", width: 100},
]

export const tableList = [
    { label: "收款账户", prop: "skzh", type: "text", },
    { label: "收款方式", prop: "skfs", type: "text", },
    { label: "收款金额", prop: "skje", type: "text", },
    { label: "收款金额本位币", prop: "skjebwb", type: "text", },
    { label: "手续费", prop: "sxf", type: "text", },
    { label: "手续费本位币", prop: "sxfbwb", type: "text", },
    { label: "交易号/票据号", prop: "jyh", type: "text", },
    { label: "收款备注", prop: "skbz", type: "text", },
]

export const tableListYd = [
    { label: "源单日期", prop: "skzh", type: "text", },
    { label: "源单类型", prop: "skfs", type: "text", },
    { label: "源单编号", prop: "skje", type: "text", },
    { label: "源单结算日期", prop: "skjebwb", type: "text", },
    { label: "源单客户", prop: "sxf", type: "text", },
    { label: "源单币别", prop: "sxfbwb", type: "text", },
    { label: "源单汇率", prop: "jyh", type: "text", },
    { label: "源单备注", prop: "skbz", type: "text", },
    { label: "源单税额", prop: "skbz", type: "text", },
    { label: "源单税额本位币", prop: "skbz", type: "text", },
    { label: "源单金额", prop: "skbz", type: "text", },
    { label: "源单金额本位币", prop: "skbz", type: "text", },
    { label: "源单已核销金额", prop: "skbz", type: "text", },
    { label: "源单未核销金额", prop: "skbz", type: "text", },
    { label: "本次核销金额", prop: "skbz", type: "text", },
    { label: "本次核销金额本位币", prop: "skbz", type: "text", },
    { label: "优惠分摊金额", prop: "skbz", type: "text", },
    { label: "优惠分摊金额本位币", prop: "skbz", type: "text", },
    { label: "备注", prop: "skbz", type: "text", },
]

export const rzCols = [
    { label:"制单人", prop:'zdr', type:"text", width: 100, disabled: true},
    { label:"制单日期", prop:'zdrq', type:"text", width: 100, disabled: true},
    { label:"审核人", prop:'shr', type:"text", width: 100, disabled: true},
    { label:"审核日期", prop:'shrq', type:"text", width: 100, disabled: true},
    { label:"最后修改人", prop:'zhxgr', type:"text", width: 100, disabled: true},
    { label:"最后修改日期", prop:'zhxgrq', type:"text", width: 100, disabled: true},
]

// 结算客户新增编辑
export const jskhFromCols = [
    { label:"客户编号", prop:'khbh', type:"text", width: 20, required: true},
    { label:"客户名称", prop:'khmc', type:"custom", width: 40, required: true},
    { label:"客户分类", prop:'khfl', type:"custom", width: 20},
    { label:"结算客户", prop:'jskh', type:"custom", width: 20},
    { label:"价格登记", prop:'jgdj', type:"custom", width: 20},
    { label:"部门", prop:'bm', type:"custom", width: 20,},
    { label:"业务员", prop:'ywy', type:"custom", width: 20,},
    { label:"信用额度", prop:'xyed', type:"text", width: 20},
    { label:"结算期限", prop:'jsqx', type:"custom", width: 20},
    { label:"自动抵扣预付款", prop:'zddkyfk', type:"custom", width: 20},
    { label:"来源", prop:'ly', type:"text", width: 80,disabled: true},
]
export const cwxxFromCols = [
    { label:"增值税税率（%）", prop:'zzssl', type:"text", width: 20},
    { label:"开票名称", prop:'kpmc', type:"custom", width: 20},
    { label:"开票税号", prop:'kpsh', type:"text", width: 20},
    { label:"银行账号", prop:'yhzh', type:"text", width: 20},
    { label:"开户银行", prop:'khyh', type:"text", width: 20},
    { label:"开户地址电话", prop:'khdzdh', type:"text", width: 20},
    { label:"发票类型", prop:'fplx', type:"text", width: 20, required: true},
    { label:"收票邮箱", prop:'spyx', type:"text", width: 20},
    { label:"收票手机号", prop:'spsjh', type:"custom", width: 40},
]

// 结算客户更多
export const tableListJskh = [
    { label: "客户编码", prop: "khbm", type: "text", },
    { label: "客户名称", prop: "khmc", type: "text", },
    { label: "客户洞察", prop: "khdc", type: "custom", },
    { label: "客户分类", prop: "khflmc", type: "text", },
    { label: "价格等级", prop: "jgdj", type: "text", },
    { label: "部门", prop: "bm", type: "text", },
    { label: "业务员", prop: "ywy", type: "text", },
    { label: "收票邮箱", prop: "spyx", type: "text", },
    { label: "收票手机号", prop: "spsjh", type: "text", },
    { label: "状态", prop: "ztmc", type: "text", },
    { label: "下次更近时间", prop: "xcgjsj", type: "text", },
    { label: "车架号", prop: "cjh", type: "text", },
    { label: "积分", prop: "jf", type: "text", },
]
export const tableListBm = [
    { label: "编码", prop: "bmBm", type: "custom" },
    { label: "名称", prop: "bmMc", type: "text" },
]
// 部门
export const bmCols = [
    { label:"部门编码", prop:'bmBm', type:"text", width: 100,required: true,max: 100},
    { label:"部门名称", prop:'bmMc', type:"text", width: 100,required: true,max: 100},
    { label:"上级部门", prop:'bmSjbm', type:"custom", width: 100,required: true},
    { label:"描述", prop:'bmMs', type:"text", width: 100},
]
// 收款信息
export const tableListSkxx = [
    { label: "序号", prop: "xh", type: "custom",width: 100},
    { label: "收款账户", prop: "skzh", type: "custom",width: 200},
    { label: "收款方式", prop: "skfs", type: "custom",width: 140},
    { label: "收款金额", prop: "skje", type: "custom",width: 120},
    { label: "", prop: "khbm", type: "custom",width: 120},
    { label: "收款金额本位币", prop: "skjebwb", type: "text",width: 120,align:"right"},
    { label: "手续费", prop: "sxf", type: "custom",width: 120},
    { label: "手续费本位币", prop: "sxfbwb", type: "text",width: 120,align:"right"},
    { label: "交易号/票据号", prop: "jyhpjh", type: "custom",width: 120},
    { label: "收款备注", prop: "bz", type: "custom",width: 120},
]
// 收款信息-银行账户
export const tableListYhzh = [
    { label: "账户编码", prop: "zhbm", type: "text",width: 100,align:"left"},
    { label: "账户名称", prop: "zhmc", type: "text",width: 200,align:"left"},
    { label: "银行帐号", prop: "yhzh", type: "text",width: 160,align:"left"},
    { label: "开户行", prop: "khh", type: "text",width: 200,align:"left"},
    { label: "是否默认", prop: "sfmr", type: "text",width: 120,align:"left"},
    { label: "银企互联状态", prop: "yqhlzt", type: "text",width: 120,align:"left"},
    { label: "申请结果", prop: "sqjg", type: "text",width: 120,align:"left"},
]
export const tableListSkfs = [
    { label: "结算方式名称", prop: "jsfsmc", type: "text",width: 400,align:"left"},
]
// 源单信息
export const tableListYdxx = [
    { label: "客户编码", prop: "khbm", type: "custom",width: 120},
]