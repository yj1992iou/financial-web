import axios from "axios";
import router from "@/router";
import { getData } from "./storage"
import { showFullScreenLoading, tryHideFullScreenLoading, resetMessage, logOut } from '@/utils/auth';
import { sys_req_encryption, encryption_Level, sys_resp_encryption, request, apis, uploadUrl } from "@/config";


const { hex_md5 } = require('@/assets/secret/md5.js')
const { bzcbSm2decrypt, bzcbSm2Encrypt } = require('@/assets/secret/smreq.js')

// 生成随机6位随机数
function MathRand() { var Num = ""; for (var i = 0; i < 6; i++) { Num += Math.floor(Math.random() * 10); } return Num }

const http = axios.create({
  baseURL: apis,
  timeout: 30000000,
  headers:{
    'Content-Type': 'application/json;charset=UTF-8'
  }
})

// axios的请求拦截器
http.interceptors.request.use(config => {
  // 文件上传不需要遮罩
  const requestUrl = (config.baseURL ? config.baseURL : '') + (config.url ? config.url : '');
  if (requestUrl.indexOf(uploadUrl) == -1 && !config.headers.FullScreenLoading && config.url.indexOf('sysMessage/user/conn')==-1) {
    showFullScreenLoading()
  }

  // 防重放请求设置
  config.headers.timestamp = new Date().getTime()
  config.headers.nonce = MathRand()
  config.headers.signature = hex_md5(config.headers.timestamp + "=" + config.headers.nonce + "function")
  // 添加请求头token
  if (getData('bwToken')) {
    config.headers[request.tokenName] = getData('bwToken')
  }
  if(getData("csrfToken")){
    const csrfToken = JSON.parse(getData("csrfToken"))
    config.headers[csrfToken.headerName] = csrfToken.token
  }
  // 时间戳, 解决IE缓存的问题
  if (config.method === 'get') {
    config.params = {
      // t: new Date().getTime(),
      ...config.params
    }
  }

  //对请求体数据进行国密加密(全局)
  if (sys_req_encryption) {
    var encryptOptionData = bzcbSm2Encrypt(JSON.stringify(config.data), encryption_Level)
    config.headers['Content-Type'] = 'application/json;charset=UTF-8';
    config.data = encryptOptionData
  }

  return config
},
  error => {
    tryHideFullScreenLoading();
    Promise.reject(error);
  }
)

// axios的响应拦截器
http.interceptors.response.use( response => {
    tryHideFullScreenLoading();
    if (sys_resp_encryption && response.config.responseType != 'blob') {
      // 发送数据是否解密处理(全局)
      var resOrigin = bzcbSm2decrypt(response.data, encryption_Level)
      response.data = JSON.parse(resOrigin)
    }
    
    if (response.status != 200 && !sys_resp_encryption) {
      return resetMessage.error(response.data.message || '请求发生错误')
    } else {
      if (response.data.code) {
        if (response.data.code == 401) {
          // 用户身份过期
          resetMessage.error(response.data.msg)
          logOut();
        }
        if (response.data.code == 209) {
          // 用户账户被重复登录
          resetMessage.error(response.data.msg)
          logOut();
        }
        if (response.data.code == 1 || response.data.code == 403) {
          resetMessage.error(response.data.msg)
          return Promise.reject(response.data)
        }
      }
      // 数据接口正常，返回正确数据
      if (response.data.code == 0 || !response.data.code) {
        // 上传组件下载文件返回文件名
        if (response.config.url.indexOf('/download.do') > -1 || response.config.responseType == 'blob') {
          return {
            blob: response.data,
            fileName: response.headers['content-disposition'] && decodeURI(response.headers['content-disposition'].split("=")[1])
          }
        }
        return response.data
      } else {
        return Promise.reject(response.data)
      }
    }
  },
  error => {
    // 当响应报错的时候，给予用户一定的提示
    if (error && error.response) {
      switch (error.response.status) {
        case 401:
          error.message = '未授权，请重新登录'
          router.push('/')
          break
        case 403:
          error.message = '拒绝访问'
          break
        case 404:
          error.message = '服务器暂无响应，请您稍后重试'
          break
        case 408:
          error.message = '请求超时'
          break
        case 429:
		  // 被服务治理流控了
          error.message = '您的操作太频繁，请稍微再试'
          break
        case 500:
          error.message = '服务器端出错'
          break
        case 502:
          error.message = '网络错误'
          break
        case 503:
          error.message = '服务不可用'
          break
        case 504:
          error.message = '网络超时'
          break
        default:
          error.message = `未知错误${error.response.status}`
      }
    } else {
      error.message = '连接到服务器失败'
    }
    tryHideFullScreenLoading()
    resetMessage({
      message: error.message,
      type: 'error',
      duration: 2 * 1000
    })
    // 返回接口返回的错误信息
    return Promise.reject(error)
  }
)

export default http