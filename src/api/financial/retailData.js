import request from "@/utils/request"
// 查询方案
// 新增查询方案
export const saveSolutionInquiry = (data) => request({
    url:'/financial/saveSolutionInquiry',
    method:'post',
    data
})
// 获取查询方案
export const getScheme = (params) => request({
    url:'/financial/getScheme',
    method:'get',
    params
})
// 删除方案
export const deleteSolutionInquiry = (params) => request({
    url:'/financial/deleteSolutionInquiry',
    method:'get',
    params
})
// 下拉查询
export const storeSelectAll = (data) => request({
    url:'/financial/storeSelectAll',
    method:'get',
    data
})

// 对应仓库-新增
export const addWarehouse = (params) => request({
    url:'/financial/addWarehouse',
    method:'get',
    params
})
// 对应仓库-新增保存
export const saveWarehouse = (data) => request({
    url:'/financial/saveWarehouse',
    method:'post',
    data
})

// 门店组别查询
export const getStoreGroup = (params) => request({
    url:'/financial/getStoreGroup',
    method:'get',
    params
})
// 点击新增门店组别
export const addStoreGroup = (params) => request({
    url:'/financial/addStoreGroup',
    method:'get',
    params
})
// 门店组别保存
export const saveStoreGroup = (data) => request({
    url:'/financial/saveStoreGroup',
    method:'post',
    data
})
// 门店组别编辑保存
export const updateStoreGroup = (data) => request({
    url:'/financial/updateStoreGroup',
    method:'post',
    data
})
export const deleteStoreGroup = (data) => request({
    url:'/financial/deleteStoreGroup',
    method:'post',
    data
})
// 仓库分类
// 仓库分类-点击新增
export const addWarehouseClassification = (data) => request({
    url:'/financial/addWarehouseClassification',
    method:'get',
    data
})
// 仓库分类-新增保存
export const saveWarehouseClassification = (data) => request({
    url:'/financial/saveWarehouseClassification',
    method:'post',
    data
})
// 仓库分类-列表查询
export const queryWarehouseClassification = (data) => request({
    url:'/financial/queryWarehouseClassification',
    method:'get',
    data
})

// 仓管-新增
export const addStaff = (data) => request({
    url:'/financial/addStaff',
    method:'get',
    data
})
// 仓管-新增保存
export const saveStaff = (data) => request({
    url:'/financial/saveStaff',
    method:'post',
    data
})


// 门店资料保存
export const saveStoreInformation = (data) => request({
    url:'/financial/saveStoreInformation',
    method:'post',
    data
})
// 门店资料列表
export const getStoreList = (data) => request({
    url:'/financial/getStoreList',
    method: 'post',
    data
})
// 模糊查询分页
export const getQueryStoreInformations = (data) => request({
    url:'/financial/getQueryStoreInformations',
    method: 'post',
    data
})
// 门店树结构
export const queryStoreGroupTree = (data) => request({
    url:'/financial/queryStoreGroupTree',
    method: 'post',
    data
})

// 启用禁用
export const updateStoreStatus = (data) => request({
    url:'/financial/updateStoreStatus',
    method: 'post',
    data
})
// 更新
export const updateStoreInformation = (data) => request({
    url:'/financial/updateStoreInformation',
    method: 'post',
    data
})
// 删除
export const deleteStoreInformation = (data) => request({
    url:'/financial/deleteStoreInformation',
    method: 'post',
    data
})
// 详情
export const queryStoreByCode = (data) => request({
    url:'/financial/queryStoreByCode',
    method: 'post',
    data
})









