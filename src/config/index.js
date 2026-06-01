
// 页面的标题 浏览器的标题
export const title = '财务系统';
// 路由模式，可选值为 history 或 hash
export const routerMode = 'hash';
// 缓存路由的最大数量
export const keepAliveMaxNum =  20;
// token存储位置localStorage sessionStorageconfig/
export const storage = 'localStorage';
// 开启加密后的以下请求忽略加密
export const whiteUrlPath = [];
// 默认布局
export const layout = "Left";
// 默认主题
export const themeName = "green-white";
// 是否显示主题选择器
export const showThemeSetting = false;
// 是否显示全屏按钮
export const showFullScreen = true;
// 是否显示刷新按钮
export const showRefresh = true;
// 是否开启标签
export const showTabs = true;
// 分栏状态下得分栏风格
export const columnStyle = 'vertical'
// 是否展示标签图标
export const showTabsIcon = true
// 卡片风格
export const tabsBarStyle = 'card'
// 是否展示面包屑
export const bread = true
// 是否开启顶部进度条
export const showProgressBar = true

// 登录时的系统编码
export const sysCode = '10'

// 对于数据请求是否国密加密(true表示打开，false表示关闭)
export const sys_req_encryption = false

// 对于数据返回是否解密(true表示打开，false表示关闭)
export const sys_resp_encryption = false

//加密方式，aes：国密4(3,4)弱 ,rsa:国密2（2，3）高
export const encryption_Level = 'rsa'

// 登陆的加密密钥
export const sk = '04DF2D3B9EC0B365C28BC5C23421D3E0F8EBF57D191678DFA2EB9CC8AA8FB99F922C04D54031720DE077ACAC85ECB60D6E53B3285F8B72C1BF249BA243E6BCA8C3'
// office的加密密钥
export const pubk = "04AF2B706AC0128C4E528E25B4554CADA2692C1AFF47EAE08EB169C56B3E69B0CA200F30857351124C95F803DF0D831636F8FB826D2D618A9FCE1C4FA593720593"

//自定义请求头字段key值
export const request = {
  tokenName: 'bwTicket', //自动携带 token 的字段名。
}

// 是否开启安评
export const safetyEvaluation = false

// 服务端请求地址
export const apis = process.env.VUE_APP_URL || process.env.NODE_ENV === "production" ? "/api" : "/api"

// 路由白名单当token不存在时也能跳转进入的页面路由
export const whiteRoute = ['/', '/updatePwd', '/change', '/milestone4','/receipt','/profitAnalysis','/fundAnalysis'];

export const storageKey = ['bwToken','bwUpdatePwd','bwMenuList','bwUser', 'bwTheme']

//预览文件配置
export const viewType = "pageOffice"  //kkFile dop pageOffice onlyOffice预览组件切换

// 设置上传模式（localUpload本地,aliUpload阿里云上传,obsUpload华为云上传）
export const uploadType = "localUpload"

// 分片上传地址
export const uploadUrl = `${apis}/sys/att/`;

// 文件上传超时时间S
export const timeOut = 900000;

//本地上传开启fast dfs服务
export const fastDfs = false

//是否全局的上传组件出现预览按钮
export const showUploadPreview = false

// 默认文件分片大小
export const chunkSize = 2 * 1024 * 1024;

// 是否需要在qiankun环境下隐藏布局直接展示内容
export const showQiankunLayout = true

// 是否开启isc角色选择弹窗（应对isc一个用户多个角色的身份）
export const iscRoleSelect = false

// 是否开启登录验证码功能
export const hasRandCode = false

// 文件上传（阿里云， 华为云）配置项
export const uploader = {
  oss:{
    optionUrl: '',
    requestSuccessUrl: '',
    showListUrl: '',
    aliUploadUrl: '',
    removeUrl: '',
  },
  obs: {
    optionUrl: '',
    requestSuccessUrl: '',
    showListUrl: '',
    uploadUrl: '',
    removeUrl: '',
  },
  minio: {
    optionUrl: '/sys/att/getMinioPostPolicy', //获取minio临时KeyToken接口
    requestSuccessUrl: '/sys/att/saveUploadMinioFileInfo',
    showListUrl: '/sys/att/list.do',
    uploadUrl: '/sys/att/downloadMinioFile',
    removeUrl: '/sys/att/delete.do',
  }
}