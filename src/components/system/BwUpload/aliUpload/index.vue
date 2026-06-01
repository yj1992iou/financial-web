<template>
  <!-- 此组件为系统阿里云上传组件 -->
  <div>
    <upload
      v-bind="$attrs"
      :disabled="disabled"
      class="bw-upload"
      ref="upload"
      :multiple="multiple"
      with-credential="true"
      :show-file-list="showFileList"
      :accept="suffixName"
      :limit="limitFileNum"
      :on-exceed="handleExceed"
      :on-preview-file="previewFileFun"
      :on-preview="handlePreview"
      :before-remove="beforeRemove"
      :on-remove="removeFile"
      :on-success="onSuccess"
      :file-list="fileList"
      :http-request="startUpload"
      :before-upload="beforeUpload"
      :auto-upload="autoUpload"
      :showPreview="showPreview"
    >
      <template v-if="$slots.custom">
        <slot name="custom"></slot>
      </template>
      <template v-if="!$slots.custom && showUploadBtn">
        <el-button slot="trigger" size="small" type="primary">{{autoUpload ? '上传文件' : '选择文件'}}</el-button>
        <el-button
          v-if="!autoUpload"
          style="margin-left: 10px;"
          size="small"
          type="primary"
          @click="submitUpload"
        >开始上传</el-button>
        <div slot="tip" class="el-upload__tip">
          <template>
            <span>仅支持上传{{ this.limitFileNum }}个</span>
            <span v-if="suffixName">{{ this.suffixName }}类型的</span>
            <span v-if="!suffixName">{{this.limitFileSize}}M以内的</span>
            <span>文件。</span>
            <span v-if="noAllowFileType">不允许上传{{ this.noAllowFileType }}类型的文件。</span>
          </template>
        </div>
      </template>
    </upload>
  </div>
</template>

<script>
import request from '@/utils/request';
import FileSaver from 'file-saver';
import { guid } from "@/utils/auth";
import {
  uploadUrl, apis, timeOut, chunkSize, uploader, showUploadPreview
} from '@/config/index';
import upload from "@/components/system/BwUpload/localUpload/upload.vue";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const OSS = require('ali-oss');

export default {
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
    },
    // 单个文件限制大小单位M
    limitFileSize: {
      default: 50,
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
    // 预览文件方法
    previewFileFun: {
      type: Function,
    },
    // 上传忽略mainId
    ignoreMainId: {
      type: Boolean,
      default: false,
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
  },
  components: { upload },
  data() {
    return {
      suffixName: this.allowFileType,
      limitFileNum: this.fileNum,
      uploadUrl: `${uploadUrl.replace(apis, '')}`,
      thisMianId: this.mainId,
      thisMainType: this.mainType,
      isConfigRemove: true,
      fileList: [],
      files: [],
      allFiles: [],
      filePath: '',
      // 阿里云生成实例
      client: '',
    };
  },
  watch: {
    // 监听重新获取上传列表
    mainId() {
      this.thisMianId = this.mainId;
      this.getUploadList();
    },
    mainType() {
      this.thisMainType = this.mainType;
      this.getUploadList();
    },
    // 文件监听
    fileList: {
      handler() {
        const temp = this.keyIsInAarry(this.files, this.fileList, 'uid');
        this.allFiles = JSON.parse(JSON.stringify(temp));
        this.$emit('input', temp);
      },
      immediate: true,
      deep: false,
    },
    files: {
      handler() {
        const temp = this.keyIsInAarry(this.files, this.fileList, 'uid');
        this.allFiles = JSON.parse(JSON.stringify(temp));
        this.$emit('input', temp);
      },
      immediate: true,
      deep: false,
    },
  },
  methods: {
    getFilePath(fileNames) {
      const d = new Date();
      const year = d.getFullYear();
      const month = d.getMonth() + 1;
      const date = d.getDate();
      const path = `${this.filePath}/${year}${month > 9 ? month : `0${month}`}${date}/${fileNames}`;
      return path;
    },
    // 获取ali-oss配置
    async initOssOption() {
      if (!uploader.oss.optionUrl) { return this.$message.error('请设置阿里云参数获取接口!'); }
      const res = await request.post(uploader.oss.optionUrl, {});
      this.client = new OSS({
        accessKeyId: res.data.accessKeyId, // 临时KEY
        accessKeySecret: res.data.accessKeySecret, // 临时KEYSECRET
        bucket: res.data.bucket, // OSS bucket 名称
        region: res.data.region, // bucket 所在地址
        stsToken: res.data.securityToken, // 上传文件临时token
        secure: true, // 默认使用https请求
        // 刷新临时访问凭证。
        refreshSTSToken: async () => {
          const refreshRes = await request.post(uploader.oss.optionUrl, {});
          return {
            accessKeyId: refreshRes.data.accessKeyId, // 临时KEY
            accessKeySecret: refreshRes.data.accessKeySecret, // 临时KEYSECRET
            bucket: refreshRes.data.bucket, // OSS bucket 名称
            region: refreshRes.data.region, // bucket 所在地址
            stsToken: refreshRes.data.securityToken, // 上传文件临时token
            secure: true, // 默认使用https请求
          };
        },
      });
      // 设置alioss上传地址
      this.filePath = res.data.filePath ? res.data.filePath : 'temp';
    },
    // 获取OSS 下载路径 传filename表示下载地址  无表示预览地址
    getOSSUrl(path, filename) {
      let response = {};
      if (filename) {
        response = {
          'content-disposition': `attachment; filename=${encodeURIComponent(filename)}`,
        };
      }
      return this.client.signatureUrl(path, { response });
    },
    // 开始上传
    async startUpload(option) {
      this.$emit('startUpload', option);
      // 当单个文件上传是执行覆盖 删除当前文件
      if (this.cover && this.allFiles.length == 1) {
        const temp = JSON.parse(JSON.stringify(this.allFiles[0]));
        this.removeFileById(temp.uid);
        this.removeFile(temp.attId);
      }
      try {
        const { file } = option; // 拿到 file
        const date = new Date().getTime();
        const fileNames = `${date}_${file.name}`;
        // 拼接文件名，保证唯一，这里使用时间戳+原文件名, 上传文件,这里是上传到OSS的 uploads文件夹下
        const filePath = this.getFilePath(fileNames);
        // this.client.multipartUpload(filePath, file).then((res) => {
        this.client.put(filePath, file).then((res) => {
          if (res.res.statusCode === 200) {
            // 单个文件上传成功
            const model = {
              fileName: file.name,
              filePath: res.name,
              fileSize: file.size,
              mainId: this.thisMianId,
              mainType: this.mainType,
            };
            // 结束完的回调（做绑定关系，如果ignoreMainId为true,则清空mainId）
            if (this.ignoreMainId) { model.mainId = null; }
            request.post(uploader.oss.saveFile, model).then((rjs) => {
              if (this.cover) {
                this.fileList = [];
              }
              const resFile = {
                name: file.name,
                attId: rjs.data.fileId,
                uid: file.uid,
                fileSize: file.size,
                filePath: res.name,
              };
              if (this.showFileUrl) {
                resFile.fileUrl = window.URL && window.URL.createObjectURL(file);
              }
              this.files = this.files.concat([resFile]);
              this.$emit('onSuccess', resFile);
            });
          } else {
            this.fail(file, option);
          }
        });
      } catch (e) {
        this.fail(option.file, option);
      }
    },
    // 单个文件上传成功
    onSuccess(response, file, fileList) {
      // 预留事件
      //  console.log('onSuccess');
    },
    fail(file, option) {
      option.onError(file);
      this.$message.error(`${file.name}上传文件失败!`);
    },
    // 限制
    handleExceed(files, fileList) {
      const msg = `当前限制选择${this.limitFileNum}个文件，本次选择了${
        files.length
      }个文件，共选择了${files.length + fileList.length}个文件`;
      this.$message.error(msg);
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
      const isLtM = file.size / 1024 / 1024 < this.limitFileSize;
      const reName = !this.getFileById(fileName, 'name'); // 文件名重名检测

      if (!isSuffix && !isLtM) {
        this.$message.error(`上传文件类型必须是${this.suffixName}格式且上传文件大小不能超过${this.limitFileSize}MB!`);
        this.isConfigRemove = false;
      } else if (!isSuffix) {
        this.$message.error(`上传文件类型必须是${this.suffixName}格式!`);
        this.isConfigRemove = false;
      } else if (!isLtM) {
        this.$message.error(`上传文件大小不能超过${this.limitFileSize}MB!`);
        this.isConfigRemove = false;
      } else if (!reName) {
        this.$message.error('已上传文件列表中存在重名文件!');
        this.isConfigRemove = false;
      } else if (!isNoAllowFileType) {
        this.$message.error(`${this.noAllowFileType}格式文件不允许上传!`);
        this.isConfigRemove = false;
      }
      const msg = await this.beforeUploadFun(file);
      let flag = true;
      if (isSuffix && isLtM && reName && isNoAllowFileType && msg && typeof msg === 'string') {
        this.$message.error(msg);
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
      } else {
        delFile = this.getFileById(file.uid);
        attId = delFile ? delFile.attId : '';
      }
      if (attId) {
        request.post(uploader.oss.getFileById, { fileId: attId }).then(async (res) => {
          await this.client.delete(res.data.filePath); // oss删除
          await request.post(uploader.oss.removeFile, { fileIds: [attId] }); // 附件表删除
          if (fileList) {
            this.fileList = fileList;
            this.removeFileById(delFile.uid);
          }
          this.$emit('onRemove', file);
        });
        //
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
      // const config = { responseType: 'blob', timeout: this.timeOut };
      request.post(uploader.oss.getFileById, { fileId: attId }).then((res) => {
        const downUrl = this.getOSSUrl(res.filePath, res.fileName);
        FileSaver.saveAs(downUrl, res.fileName);
      });
    },
    // 获取已上传的文件并显示
    async getUploadList() {
      if (!uploader.oss.getList) { return this.$message.error('请于config/index.js设置ali回显请求地址'); }
      if (this.thisMianId) {
        request.post(uploader.oss.getList, { mainId: this.thisMianId, mainType: this.thisMainType }).then((res) => {
          if (res.code == 0) {
            this.appendFile(res);
          } else {
            this.$message.error(res.msg);
          }
        });
      }
    },
    // 添加文件
    appendFile(res) {
      this.fileList = [];
      res.data = res.data ? res.data : [];
      for (let i = 0; i < res.data.length; i++) {
        const resFile = {
          filePath: res.data[i].filePath,
          name: res.data[i].fileName,
          attId: res.data[i].fileId,
          uid: res.data[i].fileId,
        };
        if (this.showFileUrl) {
          resFile.fileUrl = this.getOSSUrl(resFile.filePath);
        }
        this.fileList.push(resFile);
      }
      this.$emit('onUploadList', this.fileList);
    },
    // 清空文件
    clearFiles() {
      this.$refs.upload.clearFiles();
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
  async mounted() {
    // 获取阿里云上传参数
    await this.initOssOption();
    if (this.thisMianId) {
      this.getUploadList();
    } else {
      this.thisMianId = guid();
    }
  },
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
</style>
