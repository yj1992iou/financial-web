
export const tableList = [
    { label: "", prop: "xh", type: "custom", },
    { label: "结算方式", prop: "jsfs", type: "custom",width: 160,align: 'left' },
    { label: "账户", prop: "zh", type: "custom",width: 200,align: 'left' },
    { label: "币别", prop: "bb", type: "custom",width: 140,align: 'left' },
    { label: "支付类型", prop: "zflx", type: "custom",width: 160,align: 'left' },
    { label: "在线支付方式", prop: "zxzffs", type: "custom",width: 160,align: 'left' },
    { label: "挥卡支付", prop: "hkzf", type: "text",width: 100,align: 'left' },
    { label: "顺序号", prop: "sxh", type: "custom",width: 120,align: 'left' },
    { label: "是否自助", prop: "sfzz", type: "text",width: 140,align: 'right' },
    { label: "启用状态", prop: "qyzt", type: "custom",width: 140,align: 'left' },
    { label: "修改时间", prop: "updateTime", type: "text",width: 140,align: 'left' },
]

export const jsfsCols = [
    { label:"结算方式名称", prop:'jsfsmc', type:"text", width: 50, required: true, disabled: false},
]

export const zhCols = [
    { label:"账户编码", prop:'zhbm', type:"text", width: 50, required: true, disabled: false},
    { label:"账户名称", prop:'zhmc', type:"text", width: 50, required: true, disabled: false},
    { label:"币别", prop:'bb', type:"text", width: 50, required: true, disabled: false},
    { label:"银行账户", prop:'yhzh', type:"text", width: 50, required: false, disabled: false},
    { label:"开户名", prop:'khm', type:"text", width: 50, required: false, disabled: false},
    { label:"开户行", prop:'khh', type:"text", width: 50, required: false, disabled: false},
    { label:"账户类型", prop:'zhlx', type:"select", width: 50, required: false, disabled: false,select:[
        {text: '银行账户', value: '银行账户' },
        {text: '微信', value: '微信' },
        {text: '支付宝', value: '支付宝' },
        {text: '现金账户', value: '现金账户' },
        {text: '其他账户', value: '其他账户' },
    ]},
    { label:"备注", prop:'bz', type:"text", width: 50, required: false, disabled: false},
]
export const bbCols = [
    { label:"币别编码", prop:'bbbm', type:"text", width: 100, required: true, disabled: false},
    { label:"币别名称", prop:'bbmc', type:"text", width: 100, required: true, disabled: false},
    { label:"描述", prop:'ms', type:"text", width: 100, required: false, disabled: false},
    { label:"显示货币符号", prop:'xshbxh', type:"custom", width: 100, required: false, disabled: false},
    { label:"货币符号", prop:'hbfh', type:"custom", width: 100, required: false, disabled: false},
    { label:"汇率类型", prop:'hvlx', type:"select", width: 100, required: true, disabled: false,select:[
        {text: '固定汇率', value: '固定汇率' },
        {text: '浮动汇率', value: '浮动汇率' },
    ]},
    { label:"汇率", prop:'hl', type:"floatNum", width: 100, required: true, disabled: false},
    { label:"折算方式", prop:'zsfs', type:"custom", width: 100, required: false, disabled: false},
    { label:"单价小数位", prop:'djxsw', type:"negative", width: 100, required: false, disabled: false},
    { label:"金额小数位", prop:'jexsw', type:"negative", width: 100, required: false, disabled: false},
]