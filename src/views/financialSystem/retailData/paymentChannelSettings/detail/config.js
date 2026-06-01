export const formCols = [
    { label:"支付通道", prop:'djbh', type:"select", width: 50, required: true, disabled: false},
    { label:"商户号", prop:'djbh', type:"select", width: 50, required: true, disabled: false},
    { label:"小程序Appid", prop:'djbh', type:"select", width: 50, required: false, disabled: false},
    { label:"加密密钥(base64格式)", prop:'djbh', type:"select", width: 50, required: true, disabled: false},
    { label:"商户私钥(PKCS8)", prop:'djbh', type:"select", width: 50, required: true, disabled: true},
]
export const tableList = [
    { label: "", prop: "xh", type: "custom",width: 60 },
    { label: "门店名称", prop: "mdmc", type: "custom",width:200,align: 'left' },
    { label: "门店编号", prop: "mdbh", type: "text",width: 200,align: 'left' },
    { label: "状态", prop: "status", type: "text",width: 200,align: 'left' },
]