
export const tableList = [
    { label: "商户号", prop: "shh", type: "custom",width: 160,align: 'left' },
    { label: "支付通道", prop: "zftd", type: "text",width: 200,align: 'left' },
    { label: "门店名称", prop: "mdmc", type: "text",width: 140,align: 'left' },
    { label: "状态", prop: "zt", type: "text",width: 160,align: 'left' },
    { label: "修改人", prop: "xgr", type: "custom",width: 160,align: 'left' },
    { label: "修改时间", prop: "xgsj", type: "text",width: 100,align: 'left' },
    { label: "状态", prop: "status", type: "custom",width: 120,align: 'left' },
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

export const passScaleTableList = [
    { label: "门店", prop: "skzh", type: "text",width: 120  },
    { label: "型号", prop: "skzh", type: "text",width: 120  },
    { label: "IP地址", prop: "skzh", type: "text",width: 120  },
    { label: "端口", prop: "skzh", type: "text",width: 120  },
    { label: "收银机编号", prop: "skzh", type: "text",width: 120  },
]