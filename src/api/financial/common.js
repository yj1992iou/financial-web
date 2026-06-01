// getToken
import request from "@/utils/request"
// 获取接口密钥token
export const getToken = (params) => request({
    url:'/financial/getToken',
    method:'get',
    params
})