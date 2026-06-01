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
    { label: "状态", prop: "skzh", type: "text", },
    { label: "商品编码", prop: "skfs", type: "text", },
    { label: "商品名称", prop: "skje", type: "text",align: "left",width: 200 },
    { label: "服务特性", prop: "skjebwb", type: "text",align: "left" },
    { label: "条形码", prop: "sxf", type: "text", },
    { label: "零售价", prop: "sxfbwb", type: "text",align: "right" },
    { label: "描述", prop: "jyh", type: "text",align: "left",width: 280 },
    { label: "创建时间", prop: "skbz", type: "text", },
    { label: "修改时间", prop: "skbz", type: "text", },
    { label: "修改人", prop: "skbz", type: "text",align: "left" },
]