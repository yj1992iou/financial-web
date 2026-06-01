import request from "@/utils/request"
// 轮播图列表【保存】
export const Main$RotationManage$rotationList$save = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationManage/rotationList/save.do',
	method:'post',
	data
})

// 轮播图图片列表【保存】
export const Main$RotationPicture$pictureList$save = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationPicture/pictureList/save.do',
	method:'post',
	data
})

// 下移
export const Main$MoveDown = (data) => request({
	url:'/rotation/rotationManagePage/main/moveDown.do',
	method:'post',
	data
})

// 图片表单【删除】
export const Main$RotationPicture$pictureForm$delete = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationPicture/pictureForm/delete.do',
	method:'post',
	data
})

// 图片表单【保存】
export const Main$RotationPicture$pictureForm$save = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationPicture/pictureForm/save.do',
	method:'post',
	data
})

// 轮播图列表【查询列表】
export const Main$RotationManage$rotationList$queryList = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationManage/rotationList/queryList.do',
	method:'post',
	data
})

// 获得最大序号
export const Main$GetBiggestOrder = (data) => request({
	url:'/rotation/rotationManagePage/main/getBiggestOrder.do',
	method:'post',
	data
})

// 轮播图表单【获取】
export const Main$RotationManage$rotationManageForm$getById = (params) => request({
	url:`/rotation/rotationManagePage/main/rotationManage/rotationManageForm/getById/${params}`,
	method:'get',
})

// 轮播图图片列表【删除】
export const Main$RotationPicture$pictureList$delete = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationPicture/pictureList/delete.do',
	method:'post',
	data
})

// 上移
export const Main$MoveUp = (data) => request({
	url:'/rotation/rotationManagePage/main/moveUp.do',
	method:'post',
	data
})

// 删除图片
export const Main$DeletePicture = (data) => request({
	url:'/rotation/rotationManagePage/main/deletePicture.do',
	method:'post',
	data
})

// 图片表单【获取】
export const Main$RotationPicture$pictureForm$getById = (params) => request({
	url:`/rotation/rotationManagePage/main/rotationPicture/pictureForm/getById/${params}`,
	method:'get',
})

// 轮播图表单【保存】
export const Main$RotationManage$rotationManageForm$save = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationManage/rotationManageForm/save.do',
	method:'post',
	data
})

// 轮播图图片列表【查询列表】
export const Main$RotationPicture$pictureList$queryList = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationPicture/pictureList/queryList.do',
	method:'post',
	data
})

// 轮播图列表【删除】
export const Main$RotationManage$rotationList$delete = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationManage/rotationList/delete.do',
	method:'post',
	data
})

// 轮播图表单【删除】
export const Main$RotationManage$rotationManageForm$delete = (data) => request({
	url:'/rotation/rotationManagePage/main/rotationManage/rotationManageForm/delete.do',
	method:'post',
	data
})

