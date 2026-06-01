
export const tableList = [
    { label: "本位币", prop: "bwb", type: "text",width: 160,align: 'left' },
    { label: "兑换币种", prop: "dhbz", type: "text",width: 200,align: 'left' },
    { label: "汇率", prop: "hl", type: "text",width: 140,align: 'right' },
    { label: "说明", prop: "sn", type: "text",width: 160,align: 'left' },
    { label: "状态", prop: "status", type: "text",width: 160,align: 'left' },
    { label: "制单人", prop: "zdr", type: "text",width: 100,align: 'left' },
    { label: "生效时间", prop: "sxTime", type: "text",width: 120,align: 'left' },
    { label: "创建时间", prop: "createTime", type: "text",width: 120,align: 'left' },
    { label: "备注", prop: "remark", type: "text",width: 120,align: 'left' },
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

