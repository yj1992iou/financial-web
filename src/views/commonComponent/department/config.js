export const tableListBm = [
    { label: "编码", prop: "departmentCode", type: "text" },
    { label: "名称", prop: "departmentName", type: "text" },
]
// 部门
export const bmCols = [
    { label:"部门编码", prop:'departmentCode', type:"text", width: 100,required: true,max: 100},
    { label:"部门名称", prop:'departmentName', type:"text", width: 100,required: true,max: 100},
    { label:"上级部门", prop:'departmentSjbm', type:"custom", width: 100,required: true},
    { label:"描述", prop:'departmentMs', type:"text", width: 100},
]
// 源单信息
export const tableListYdxx = [
    { label: "客户编码", prop: "khbm", type: "custom",width: 120},
]