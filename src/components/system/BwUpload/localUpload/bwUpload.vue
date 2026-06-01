<template>
  <upload v-bind="$attrs" :disabled="disabled" class="bw-upload" ref="upload" :multiple="multiple" with-credential="true" :show-file-list="showFileList"
  :accept="suffixName" :limit="cover ? limitFileNum + 1 : limitFileNum" :on-exceed="handleExceed" :on-preview-file="defaultViewFile"
  :on-preview="handlePreview" :showPreview="showPreview" :before-remove="beforeRemove" :on-remove="removeFile" :on-success="onSuccess"
  :file-list="fileList" :http-request="startUpload" :before-upload="beforeUpload" :auto-upload="autoUpload" :list-type="listType">
    <template v-if="$slots.custom">
      <slot name="custom"></slot>
    </template>
    <template v-if="!$slots.custom && showUploadBtn">
      <el-button slot="trigger" size="small" type="primary">{{autoUpload ? '上传文件' : '选择文件'}}</el-button>
      <el-button v-if="!autoUpload" style="margin-left: 10px;" size="small" type="primary" @click="submitUpload">开始上传</el-button>
      <div slot="tip" class="el-upload__tip" v-if="showTips">
        <template>
          <span>仅支持上传{{ this.limitFileNum }}个</span>
          <span v-if="suffixName">{{ this.suffixName }}类型的</span>
          <span v-if="!suffixName">{{this.limitFileSize}}M以内的</span>
          <span>文件。</span>
          <span v-if="noAllowFileType">不允许上传{{ this.noAllowFileType }}类型的文件。</span>
        </template>
      </div>

      <div class="uploadWarnText" v-if="hasUploadWarning">
        <div class="title">
          <svg t="1747279020622" class="icon mr-2" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1661" width="28" height="28"><path d="M1001.661867 796.544c48.896 84.906667 7.68 157.013333-87.552 157.013333H110.781867c-97.834667 0-139.050667-69.504-90.112-157.013333l401.664-666.88c48.896-87.552 128.725333-87.552 177.664 0l401.664 666.88zM479.165867 296.533333v341.333334a32 32 0 1 0 64 0v-341.333334a32 32 0 1 0-64 0z m0 469.333334v42.666666a32 32 0 1 0 64 0v-42.666666a32 32 0 1 0-64 0z" fill="#d81e06" p-id="1662"></path></svg>
          保密风险提示
        </div>
        <div class="context" v-html="uploadWarningHTML"></div>
      </div>
    </template>
  </upload>
</template>

<script>
import request from '@/utils/request';
import {
  uploadUrl, apis, timeOut, chunkSize, fastDfs, showUploadPreview
} from '@/config';
import { hex_md5 } from '@/assets/secret/md5'
import upload from './index.vue';
import { viewFile } from '@/utils/auth';
import { resetMessage, guid, asyncExport } from '@/utils/auth';
import { XUpload } from "lowCodeComponentProps"

export default {
  name: 'bwUpload',
  computed: {},
  components: {
    upload,
  },
  props: {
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
      type: [Number, String]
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
      type: [Number, String]
    },
    // 单个文件限制大小单位M
    limitFileSize: {
      default: 50,
      type: [Number, String]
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
  },
  data() {
    return {
      suffixName: this.allowFileType,
      limitFileNum: Number(this.fileNum),
      uploadUrl: `${uploadUrl.replace(apis, '')}`,
      thisMianId: this.mainId,
      thisMainType: this.mainType,
      isConfigRemove: true,
      fileList: [],
      files: [],
      allFiles: [],
    };
  },
  watch: {
    // 监听重新获取上传列表
    mainId(val) {
      this.thisMianId = this.mainId;
      this.getUploadList();
    },
    mainType(val) {
      this.thisMainType = this.mainType;
      this.getUploadList();
    },
    // 文件监听
    fileList: {
      handler(newVal, oldVal) {
        const temp = this.keyIsInAarry(this.files, this.fileList, 'uid');
        this.allFiles = JSON.parse(JSON.stringify(temp));
        this.$emit('input', temp);
        this.$baseEventBus.$emit('updateFile', temp)
      },
      immediate: true,
      deep: false,

    },
    files: {
      handler(newVal, oldVal) {
        const temp = this.keyIsInAarry(this.files, this.fileList, 'uid');
        this.allFiles = JSON.parse(JSON.stringify(temp));
        this.$emit('input', temp);
        this.$baseEventBus.$emit('updateFile', temp)
      },
      immediate: true,
      deep: false,
    },
  },
  methods: {
    // 默认文件预览功能
    defaultViewFile(file){
      if(this.previewFileFun){
        this.previewFileFun(file)
      }else{
        viewFile(file.attId, this.previewEnauble)
      }
    },
    // 开启fasdfs上传
    // 开始上传
    async startUpload(option) {
      this.$emit('startUpload', option);
      // 当单个文件上传是执行覆盖 删除当前文件
      if (this.cover) {
        const temp = JSON.parse(JSON.stringify(this.allFiles));
        for (let index = 0; index < temp.length; index++) {
          const element = temp[index];
          this.removeFileById(element.uid);
          this.removeFile(element.attId);
        }
      }
      const uploadDo = `${this.uploadUrl}upload.do`;
      const loadedSize = {}; // 已上传大小
      const { file } = option;
      const md5 = this.getMd5(file);
      const chunks = Math.ceil(file.size / this.chunkSize); // 计算分片数量
      const chunkPromise = [];
      // 循环分片数量
      let fileDfsPath = "";
      if (chunks > 1 && fastDfs) {
        const chunkFastForm = new FormData();
        chunkFastForm.append('action', 4);
        chunkFastForm.append('fileName', file.name);
        chunkFastForm.append('md5', md5);
        chunkFastForm.append('chunks', chunks);
        fileDfsPath = await request.post(uploadDo, chunkFastForm);
      }
      for (let i = 0; i < chunks; i++) {
        const chunkStart = i * this.chunkSize; // 分片开始值
        const chunkEnd = (i + 1) * this.chunkSize >= file.size ? file.size : (i + 1) * this.chunkSize; // 分片结束值
        // 分片检测
        const chunkForm = new FormData();
        chunkForm.append('action', 1);
        chunkForm.append('md5', md5);
        chunkForm.append('chunks', chunks);
        chunkForm.append('chunkSize', chunkEnd - chunkStart);
        chunkForm.append('chunk', i);
        chunkForm.append('filePath', fileDfsPath)
        // eslint-disable-next-line no-await-in-loop
        await request.post(uploadDo, chunkForm);
        // 分片上传
        const uploadForm = new FormData();
        uploadForm.append('action', 2);
        uploadForm.append('md5', md5);
        uploadForm.append('chunks', chunks);
        uploadForm.append('chunkSize', chunkEnd - chunkStart);
        uploadForm.append('chunk', i);
        uploadForm.append('name', file.name);
        uploadForm.append('type', file.type);
        uploadForm.append('size', file.size);
        uploadForm.append('lastModifiedDate', file.lastModifiedDate);
        uploadForm.append('file', file.slice(chunkStart, chunkEnd), file.name); // 当前分片文件
        uploadForm.append('filePath', fileDfsPath)
        // 上传配置 增加上传进度处理
        let that = this;
        const config = {
          timeout: Number(this.timeOut),
          onUploadProgress(progressEvent) {
            // 对原生进度事件的处理
            const percentage = parseInt((progressEvent.loaded / file.size) * 100);
            loadedSize[i] = percentage; // 当前分片进度
            let allProgress = 0; // 当前文件总进度
            for (const key in loadedSize) {
              allProgress += loadedSize[key];
            }
            // 设置文件进度
            option.onProgress({ percent: allProgress > 100 ? 100 : allProgress });
            that.$emit('progress', { uid: file.uid, name: file.name, size: file.size, attId: file.attId, md5: md5, progress: allProgress > 100 ? 100 : allProgress })
          },
        };
        // eslint-disable-next-line no-await-in-loop
        chunkPromise.push(request.post(uploadDo, uploadForm, config));
      }
      // 开始合并分片
      const mergeForm = new FormData();
      mergeForm.append('action', 3);
      mergeForm.append('md5', md5);
      mergeForm.append('chunks', chunks);
      mergeForm.append('fileName', file.name);
      mergeForm.append('mainId', this.harsh ? null : this.thisMianId);
      mergeForm.append('mainType', this.thisMainType);
      mergeForm.append('fileSize', file.size);
      mergeForm.append('filePath', fileDfsPath)

      Promise.all(chunkPromise).then((result) => {
        // 开始合并分片
        request.post(uploadDo, mergeForm).then((res) => {
          if (res.code == 0) {
            option.onProgress({ percent: 100 });
            option.onSuccess();
            this.$emit('progress', { uid: file.uid, name: file.name, size: file.size, attId: file.attId, md5: md5, progress: 100 })
            const resFile = {
              name: file.name,
              attId: res.data.attId,
              uid: file.uid,
              fileSize: file.size,
            };
            if (this.cover) {
              this.fileList = [{
                name: file.name,
                attId: res.data.attId,
                uid: file.uid,
                fileSize: file.size,
              }];
            }
            if (this.showFileUrl) {
              resFile.path = window.URL && window.URL.createObjectURL(file);
            }
            this.files = this.files.concat([resFile]);
            // 单个文件上传成功
            this.$nextTick(()=> {
              this.$emit('onSuccess', resFile);
            })
          } else {
            this.fail(file, option);
          }
        }).catch((error) => {
          this.fail(file, option);
        });
      }).catch((error) => {
        this.fail(file, option);
      });
    },
    // 单个文件上传成功
    onSuccess(response, file, fileList) {
      // 预留事件
    },
    fail(file, option) {
      // this.clearFiles();
      option.onError(file);
      // resetMessage.error(`${file.name}上传文件失败!`);
      this.$emit('onError', file)
    },
    // 限制
    handleExceed(files, fileList) {
      const msg = `当前限制选择${this.limitFileNum}个文件，本次选择了${
        files.length
      }个文件，共选择了${files.length + fileList.length}个文件`;
      resetMessage.error(msg);
    },
    // 上传前验证
    async beforeUpload(file) {
      const fileName = file.name;
      const suffix = fileName.substring(fileName.lastIndexOf('.') + 1).toUpperCase();
      let isSuffix = false;
      isSuffix = this.suffixName.toUpperCase().indexOf(suffix) !== -1;
      if (this.suffixName == '') {
        isSuffix = true;
      } else {
        const suffixNameAry = this.suffixName.toUpperCase().split(',');
        for (let i = 0; i < suffixNameAry.length; i++) {
          if (suffixNameAry[i] == suffix && suffixNameAry[i] != '') {
            isSuffix = true;
          }
        }
      }
      let isNoAllowFileType = true;
      if (this.noAllowFileType == '') {
        isNoAllowFileType = true;
      } else {
        const noAllowFileTypeAry = this.noAllowFileType.toUpperCase().split(',');
        for (let i = 0; i < noAllowFileTypeAry.length; i++) {
          if (noAllowFileTypeAry[i] == suffix && noAllowFileTypeAry[i] != '') {
            isNoAllowFileType = false;
          }
        }
      }
      const isLtM = file.size / 1024 / 1024 < Number(this.limitFileSize);
      const reName = this.cover ? true : !this.getFileById(fileName, 'name'); // 文件名重名检测

      if (!isSuffix && !isLtM) {
        resetMessage.error(
          `上传文件类型必须是${this.suffixName}格式且上传文件大小不能超过${this.limitFileSize}MB!`,
        );
        this.isConfigRemove = false;
      } else if (!isSuffix) {
        resetMessage.error(`上传文件类型必须是${this.suffixName}格式!`);
        this.isConfigRemove = false;
      } else if (!isLtM) {
        resetMessage.error(`上传文件大小不能超过${this.limitFileSize}MB!`);
        this.isConfigRemove = false;
      } else if (!reName) {
        resetMessage.error('已上传文件列表中存在重名文件!');
        this.isConfigRemove = false;
      } else if (!isNoAllowFileType) {
        resetMessage.error(`${this.noAllowFileType}格式文件不允许上传!`);
        this.isConfigRemove = false;
      } else if(file.size == 0){
        resetMessage.error(`文件内容为空，不允许上传!`);
        return false
      }
      const msg = await this.beforeUploadFun(file);
      let flag = true;
      if (isSuffix && isLtM && reName && isNoAllowFileType && msg && typeof msg === 'string') {
        resetMessage.error(msg);
        this.isConfigRemove = false;
        flag = false;
      }
      return isSuffix && isLtM && reName && isNoAllowFileType && flag;
    },
    // 提交上传
    submitUpload() {
      this.$refs.upload.submit();
    },
    // 移除文件提示
    beforeRemove(file, fileList) {
      if (!this.isConfigRemove) {
        this.isConfigRemove = true;
        return true;
      }
      if (this.beforeRemoveFun) {
        const result = this.beforeRemoveFun(file, fileList);
        return result;
      }
      return this.$confirm(`确定删除 ${file.name} 文件？`, '提示信息');
    },
    // 获取文件
    getFileById(uid, key) {
      key = key || 'uid';
      for (let i = 0; i < this.files.length; i++) {
        if (uid == this.files[i][key]) {
          return this.files[i];
        }
      }
      for (let i = 0; i < this.fileList.length; i++) {
        if (uid == this.fileList[i][key]) {
          return this.fileList[i];
        }
      }
    },
    // 删除文件
    async removeFile(file, fileList) {
      let attId = '';
      let delFile = null;
      if (typeof file == 'string') {
        attId = file;
        delFile = { uid: attId }
      } else {
        delFile = this.getFileById(file.uid);
        attId = delFile ? delFile.attId : '';
      }

      // 当开启严苛模式时，删除只是本地移除文件，不会走接口进行移除
      if(this.harsh){
        fileList && (this.fileList = fileList);
        this.removeFileById(delFile.uid);
        this.$nextTick(()=> {
          this.$emit('onRemove', file);
        })
        
        return 
      }

      if (attId) {
        await request.post(`${this.uploadUrl}delete.do`, {
          id: attId,
        });
        if (fileList) {
          this.fileList = fileList;
          this.removeFileById(delFile.uid);
        }
        this.$nextTick(()=> {
          this.$emit('onRemove', file);
        })
      }
    },
    // 假删除
    removeFileById(uid, fileListDel) {
      const temp = JSON.parse(JSON.stringify(this.files));
      for (let i = 0; i < temp.length; i++) {
        if (uid == temp[i].uid) {
          temp.splice(i, 1);
        }
      }
      if (fileListDel) {
        const temp2 = JSON.parse(JSON.stringify(this.fileList));
        for (let i = 0; i < temp2.length; i++) {
          if (uid == temp2[i].uid) {
            temp2.splice(i, 1);
          }
        }
        this.fileList = temp2;
      }
      this.files = temp;
    },
    // 真删除
    delFileById(id) {
      this.$refs.upload.removeById(id);
    },
    // 点击文件下载文件
    handlePreview(file) {
      const Attfile = this.getFileById(file.uid);
      if (Attfile) {
        this.downFile(Attfile.attId);
      }
    },
    // 文件下载
    downFile(attId) {
      const config = { responseType: 'blob', timeout: Number(this.timeOut) };
      request.post(`${this.uploadUrl}download.do`, { id: attId }, config).then((res) => {
        asyncExport(res)
      });
    },
    // 获取已上传的文件并显示
    async getUploadList() {
      if (this.thisMianId) {
        request.post(`${this.uploadUrl}list.do`, { mainId: this.thisMianId, mainType: this.thisMainType }).then(async (res) => {
          if (res.code == 0) {
            this.clearFiles();
            this.fileList = [];
            this.files = [];
            res.data = res.data ? res.data : [];
            for (let i = 0; i < res.data.length; i++) {
              const file = {
                name: res.data[i].fileName,
                attId: res.data[i].id,
                uid: res.data[i].id,
              };
              if (this.showFileUrl) {
                const config = { responseType: 'blob', timeout: Number(this.timeOut) };
                // eslint-disable-next-line no-await-in-loop
                const fileRes = await request.post(`${this.uploadUrl}download.do`, { id: res.data[i].id }, config);
                file.path = window.URL && window.URL.createObjectURL(new Blob([fileRes.blob]));
              }
              this.fileList.push(file);
            }
            this.$nextTick(()=> {
              this.$emit('onUploadList', this.fileList);
            })
          } else {
            resetMessage({
              type: 'error',
              message: res.msg,
            });
          }
        });
      }
    },
    // 清空文件
    clearFiles() {
      this.fileList = [];
      this.files = [];
      this.$refs.upload && this.$refs.upload.clearFiles();
    },
    // 获取文件MD5
    getMd5(file) {
      // eslint-disable-next-line no-underscore-dangle
      return hex_md5(
        file.name + file.size + file.type + file.lastModified,
      );
    },
    // 获取上传组件mainId
    getMainId() {
      return this.thisMianId;
    },
    // files、file-list文件去重
    keyIsInAarry(array1, array2, key) {
      const returnTemp = [];
      for (let i = 0; i < array2.length; i++) {
        let noHas = true;
        for (let j = 0; j < array1.length; j++) {
          if (array2[i][key] == array1[j][key]) {
            noHas = false;
          }
        }
        if (noHas) {
          returnTemp.push(array2[i]);
        }
      }
      return array1.concat(returnTemp);
    },
  },
  mounted() {
    if (this.thisMianId) {
      this.getUploadList();
    } else {
      this.thisMianId = guid();
    }
  },
  beforeDestroy(){
    this.$baseEventBus.$off('updateFile')
  }
};
</script>

<style scoped>
.bw-upload {
  padding: 0px;
}
.bw-upload >>> .el-upload-list__item-name {
  max-width: 600px;
  text-overflow: nomal;
  white-space: normal;
  line-height: 1.2;
  display: flex;
  padding: 5px;
}
.bw-upload >>> .el-icon-close-tip {
  display: none;
  visibility: hidden;
}
.bw-upload >>> .el-upload__tip {
  display: inline-block;
  margin-left: 5px;
  margin-top: 0;
}
.bw-upload >>> .el-upload-list__item {
  transition: none !important;
}

.uploadWarnText{
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  background: #f5f5f5;
  border: 1px dashed #1a569a;
  border-radius: 5px;
  margin: 10px 0px;
  font-size: 14px;
  color: #666;
  .title{
    font-weight: bold;
    margin-bottom: 6px;
    color: #d03300;
    font-size: 22px;
    display: flex;
    align-items: center;
  }
  .context{
    margin-bottom: 6px;
    .name{
      margin-bottom: 6px;
      color: gray; 
    }
    .text{
      margin-bottom: 6px;
      color: gray;
      text-indent: 16px;
    }
    .danger{
      color: #d03300;
      margin-bottom: 6px;
    }
  }
  
}
</style>
