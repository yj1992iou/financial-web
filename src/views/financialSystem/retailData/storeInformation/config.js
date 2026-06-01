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
    { label: "状态", prop: "status", type: "text", },
    { label: "门店编码", prop: "storeCode", type: "custom", },
    { label: "门店名称", prop: "storeName", type: "text", width: 200,align: "left"},
    { label: "门店组别", prop: "storeGroup", type: "text", },
    { label: "对应仓库", prop: "correspondingRepository", type: "text", },
    { label: "联系人", prop: "contact", type: "text", },
    { label: "关联客户", prop: "glkh", type: "text", },
    { label: "结算客户", prop: "jskh", type: "text", },
    { label: "所属部门", prop: "affiliatedStore", type: "text", },
    { label: "门店类型", prop: "storeType", type: "text", },
    { label: "经营方式", prop: "businessModel", type: "text", },
    { label: "会员共享组", prop: "memberSharing", type: "text", },
    { label: "备注", prop: "remark", type: "text",width: 180,align: "left" },
    { label: "标签", prop: "storeLabel", type: "text", },
]