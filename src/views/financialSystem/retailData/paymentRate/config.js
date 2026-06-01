
export const tableList = [
    { label: "商户号", prop: "shh", type: "custom",width: 160,align: 'left' },
    { label: "支付通道", prop: "zftd", type: "text",width: 200,align: 'left' },
    { label: "门店名称", prop: "mdmc", type: "text",width: 140,align: 'left' },
    { label: "状态", prop: "zt", type: "text",width: 160,align: 'left' },
    { label: "修改人", prop: "xgr", type: "custom",width: 160,align: 'left' },
    { label: "修改时间", prop: "xgsj", type: "text",width: 100,align: 'left' },
    { label: "状态", prop: "status", type: "custom",width: 120,align: 'left' },
]

// 支付汇率
export const zfhlCols = [
    { label:"本位币", prop:'bwb', type:"text", width: 100, required: false, disabled: true},
    { label:"兑换币种", prop:'dhbz', type:"custom", width: 100, required: true},
    { label:"汇率", prop:'hl', type:"text", width: 100, required: true},
    { label:"生效时间", prop:'sxsj', type:"custom", width: 100, required: true},
    { label:"备注", prop:'bz', type:"text", width: 100, required: false, disabled: false},
]
export const tableListBb = [
    { label: "币别编码", prop: "bbbm", type: "custom",width: 120,align: 'left' },
    { label: "币别名称", prop: "bbmc", type: "custom",width: 120,align: 'left' },
    { label: "折算方式", prop: "zsfs", type: "custom",width: 120,align: 'left' },
]

