import request from "@/utils/request"
// 新增初始化
export const addGathering = (params) => request({
    url:'/financial/addGathering',
    method:'get',
    params
})

// 查询
export const listGathering = (params) => request({
    url:'/financial/listGathering',
    method:'get',
    params
})
// 新增收款
export const addGatheringSave = (data) => request({
    url:"/financial/addGatheringSave",
    method:"post",
    data
})
// 更新收款
export const updateGathering = (data) => request({
    url:"/financial/updateGathering",
    method:"post",
    data
})
// 获取客户下拉
export const getCustomerList = (params) => request({
    url:'/financial/getCustomerList',
    method:'get',
    params
})
// 所有下拉
export const selectAll = (params) => request({
    url:'/financial/selectAll',
    method:'get',
    params
})
// 查询客户分类
export const queryCustomerClassification = (params) => request({
    url:'/financial/queryCustomerClassification',
    method:'get',
    params
})
// 查询客户列表
export const searchCustomer = (params) => request({
    url:'/financial/searchCustomer',
    method:'get',
    params
})

// 部门
export const insertDepartment = (data) => request({
    url:'/financial/insertDepartment',
    method:'post',
    data
})
export const queryDepartmentTree = (params) => request({
    url:'/financial/queryDepartmentTree',
    method:'get',
    params
})
export const queryDepartmentByCode = (params) => request({
    url:'/financial/queryDepartmentByCode',
    method:'get',
    params
})
// 收款单-收款信息-收款账户
export const moreAccountCredited = (params) => request({
    url:'/financial/moreAccountCredited',
    method:'get',
    params
})
// 收款单-收款信息-支付方式
export const getPaymentTerm = (params) => request({
    url:'/financial/getPaymentTerm',
    method:'get',
    params
})













