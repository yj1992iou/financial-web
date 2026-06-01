/**
 * 此处存放组件公共配置（进行逻辑抽象）
 */
import { timeOut, chunkSize, showUploadPreview } from '@/config';
import { XUpload } from "lowCodeComponentProps"

/**
 * 公共props
 */
export const uploadProps = {
  // v-model属性
  value: {
    type: Array,
    default: () => [],
  },
  // 是否直接上传
  autoUpload: {
    type: Boolean,
    default: true,
  },
  // 上传文件时 覆盖上传并删除前一个文件
  cover: {
    type: Boolean,
    default: false,
  },
  // 是否使用自定义样式
  custom: {
    type: Boolean,
    default: false,
  },
  //是否显示上传按钮和展示文本
  showUploadBtn: {
    type: Boolean,
    default: true
  },
  // 是否显示上传文件列表
  showFileList: {
    type: Boolean,
    default: true,
  },
  // 是否可以选择多个文件
  multiple: {
    type: Boolean,
    default: false,
  },
  // 可上传文件个数
  fileNum: {
    default: 1,
    type: [String, Number],
  },
  // 允许上传的文件类型
  allowFileType: {
    default: '',
  },
  // 不允许上传的文件类型
  noAllowFileType: {
    default: '',
  },
  // 上传文件时mainType
  mainType: {
    default: 'mainFile',
  },
  // 上传文件时mainId
  mainId: {
    default: '',
  },
  // 上传文件时文件分片大小
  chunkSize: {
    default: chunkSize,
  },
  // 上传接口超时时间
  timeOut: {
    default: timeOut,
    type: [String, Number],
  },
  // 单个文件限制大小单位M
  limitFileSize: {
    default: 50,
    type: [String, Number],
  },
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false,
  },
  // 上传文件前方法
  beforeUploadFun: {
    type: Function,
    default: () => true,
  },
  // 删除文件前方法
  beforeRemoveFun: {
    type: Function,
    default: null,
  },
  // 是否出现预览按钮
  showPreview: {
    type: Boolean,
    default: showUploadPreview
  },
  // 预览内容是否可复制 下载 打印，在线编辑 ['dataGainEnable', 'updateEnable']
  previewEnauble:{
    type: String,
    default: ''
  },
  // 预览文件方法
  previewFileFun: {
    type: Function,
    default: null
  },
  listType: {
    default: 'text',
    type: String,
  },
  // 是否需要预览路径 一般图片上传可以开启  文件过多不建议开启
  showFileUrl: {
    type: Boolean,
    default: false,
  },
  // 忽略mainId(严苛模式)
  harsh: {
    type: Boolean,
    default: false,
  },
  // 是否显示提示语
  showTips: {
    type: Boolean,
    default: true,
  },
  //是否需要上传警告
  hasUploadWarning: {
    type: Boolean,
    default: XUpload.hasUploadWarning
  },
  // 上传警告提示语
  uploadWarningHTML: {
    type: String,
  	default: XUpload.uploadWarningHTML
  },
}