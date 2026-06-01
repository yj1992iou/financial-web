export const cols = [
    { label:"单据编号", prop:'djbh', type:"text", width: 20, required: true},
    { label:"结算客户", prop:'jskh', type:"select", width: 20, required: true},
    { label:"单据日期", prop:'djrq', type:"date", width: 20, required: true},
    { label:"部门", prop:'bm', type:"select", width: 20},
    { label:"业务员", prop:'ywy', type:"text", width: 20},
    { label:"汇率", prop:'hl', type:"floatNum", width: 20, required: true},
    { label:"币别", prop:'bb', type:"select", width: 20, required: true},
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