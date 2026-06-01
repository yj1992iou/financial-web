import { max } from "mathjs"

// 基本信息
export const cols = [
    { label:"门店类型", prop:'storeType', type:"select", width: 20, required: true,select:[
        {text: "线下",value: "线下"},
        {text: "线上",value: "线上"},
        {text: "线上+线下",value: "线上+线下"},
    ]},
    { label:"门店编码", prop:'storeCode', type:"text", width: 20, required: true},
    { label:"门店名称", prop:'storeName', type:"text", width: 20, required: true},
    { label:"门店组别", prop:'storeGroup', type:"custom", width: 20, required: true},
    { label: "经营方式", prop:'businessModel', type:"select", width: 20, required: true, select:[
        {text: "自营",value: "自营"},
        {text: "加盟",value: "加盟"},
        {text: "联营",value: "联营"},
    ]},
    { label:"对应仓库", prop:'correspondingRepository', type:"custom", width: 20, required: true},
    { label:"所属部门", prop:'affiliatedStore', type:"custom", width: 20, required: true},
    { label:"联系人", prop:'contact', type:"floatNum", width: 20, required: true},
    { label:"手机号码", prop:'mobilePhone', type:"floatNum", width: 20, required: true},
    { label:"门店标签", prop:'storeLabel', type:"text", width: 20},
    { label:"建筑面积", prop:'floorArea', type:"text", width: 20},
    { label:"经营面积", prop:'operatingArea', type:"text", width: 20},
    { label:"租金", prop:'rent', type:"text", width: 20},
    { label:"备注", prop:'remark', type:"text", width: 20},
    { occupy: true, width: 20},
]

export const colsMd = [
    { label:"编码", prop:'mdbm', type:"text", width: 100, required: true},
    { label:"名称", prop:'mdmc', type:"text", width: 100, required: true},
    { label:"上级组别", prop:'sjzb', type:"custom", width: 100},
    { label:"备注", prop:'bz', type:"text", width: 100},
]
export const tableListMd = [
    { label: "编码", prop: "mdbm", type: "text", },
    { label: "名称", prop: "mdmc", type: "text", },
    { label: "状态", prop: "zt", type: "text", },
    { label: "级次", prop: "jc", type: "text", },
    { label: "是否叶子", prop: "sfyz", type: "custom", },
]   

// 对应仓库
export const warehouseCols = [
    { label:"仓库编码", prop:'ckbm', type:"text", width: 30, required: true},
    { label:"仓库名称", prop:'ckmc', type:"text", width: 30, required: true},
    { label:"仓库类型", prop:'cklx', type:"select", width: 30,select:[
        {text: "普通仓",value: "普通仓"},
        {text: "不核算成本仓",value: "不核算成本仓"},
    ]},
    { label:"允许负库存", prop:'yxfkc', type:"custom", width: 30},
    { label:"启用仓位管理", prop:'qycwgl', type:"custom", width: 30},
    { label:"仓库分类", prop:'ckfl', type:"custom", width: 30},
    { label:"仓管", prop:'cg', type:"custom", width: 30},
    { label:"手机", prop:'sj', type:"text", width: 30},
    { label:"电话", prop:'dh', type:"text", width: 30},
    { label:"行政区划", prop:'xzqh', type:"custom", width: 30},
    { label:"详细地址", prop:'xxdz', type:"text", width: 30},
    { label:"备注", prop:'bz', type:"text", width: 30},
    
]
export const addressCols = [
    { label:"行政区划", prop:'administrativeDivision', type:"custom", width: 50},
    { label:"详细地址", prop:'detailedAddress', type:"text", width: 50, disabled: true},
    { label:"经度", prop:'longitude', type:"text", width: 20, disabled: true},
    { label:"纬度", prop:'latitude', type:"text", width: 20, disabled: true},
    { occupy: true, width: 60},
]

// 仓库分类
export const colsCkfl = [
    { label:"编码", prop:'bm', type:"text", width: 100, required: true},
    { label:"名称", prop:'mc', type:"text", width: 100, required: true},
    { label:"上级分类", prop:'sjfl', type:"custom", width: 100},
    { label:"备注", prop:'bz', type:"text", width: 100},
]

export const tableListCkfl = [
    { label: "仓库分类编码", prop: "bm", type: "text", },
    { label: "仓库分类名称", prop: "mc", type: "text", },
    { label: "上级分类编码", prop: "sjfl", type: "text", },
    { label: "上级分类名称", prop: "sjflmc", type: "text", },
]

// 仓管
export const colsCg = [
    { label:"职员编码", prop:'zybm', type:"text", width: 50, required: true},
    { label:"职员名称", prop:'zymc', type:"text", width: 50, required: true},
    { label:"所属部门", prop:'ssbm', type:"custom", width: 50},
    { label:"部门负责人", prop:'bmfzr', type:"custom", width: 50},
    { label:"手机", prop:'sj', type:"text", width: 50},
    { label:"性别", prop:'xb', type:"custom", width: 50},
    { label:"银行账号", prop:'yhzh', type:"text", width: 50},
    { label:"开户行", prop:'khh', type:"text", width: 50},
    { label:"生日", prop:'sr', type:"text", width: 50},
    { label:"微信号", prop:'wxh', type:"text", width: 50},
    { label:"入职日期", prop:'rzrq', type:"date", width: 50},
    { label:"离职日期", prop:'lzrq', type:"date", width: 50},
    { label:"证件类型", prop:'zjlx', type:"select", width: 50},
    { label:"证件号码", prop:'zjhm', type:"text", width: 50},
    { label:"邮箱", prop:'yx', type:"text", width: 50},
]
export const colsCx = [
    { label:"结算账户", prop:'jszh', type:"custom", width: 50,},
    { label:"结算方式", prop:'jsfs', type:"custom", width: 50,},
]


