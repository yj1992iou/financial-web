<template>
  <!-- 此组件为系统minio上传组件 -->
  <div>
    <upload v-bind="$attrs" :disabled="disabled" class="bw-upload" ref="upload" :multiple="multiple"
      with-credential="true" :show-file-list="showFileList" :accept="suffixName"
      :limit="cover ? limitFileNum + 1 : limitFileNum" :on-exceed="handleExceed" :on-preview-file="defaultViewFile"
      :on-preview="handlePreview" :before-remove="beforeRemove" :on-remove="removeFile" :on-success="onSuccess"
      :file-list="fileList" :http-request="startUpload" :before-upload="beforeUpload" :auto-upload="autoUpload"
      :showPreview="showPreview">
      <template v-if="$slots.custom">
        <slot name="custom"></slot>
      </template>
      <template v-if="!$slots.custom && showUploadBtn">
        <el-button slot="trigger" size="small" type="primary">{{ autoUpload ? '上传文件' : '选择文件' }}</el-button>
        <el-button v-if="!autoUpload" style="margin-left: 10px;" size="small" type="primary"
          @click="submitUpload">开始上传</el-button>
        <div slot="tip" class="el-upload__tip">
          <template>
            <span>仅支持上传{{ this.limitFileNum }}个</span>
            <span v-if="suffixName">{{ this.suffixName }}类型的</span>
            <span v-if="!suffixName">{{ this.limitFileSize }}M以内的</span>
            <span>文件。</span>
            <span v-if="noAllowFileType">不允许上传{{ this.noAllowFileType }}类型的文件。</span>
          </template>
        </div>
      </template>
    </upload>
  </div>
</template>

<script>
const { hex_md5 } = require('@/assets/secret/md5.js')
import { guid } from "@/utils/auth";
import request from "@/utils/request";
import {
  uploadUrl, apis, timeOut, chunkSize, uploader, showUploadPreview
} from "@/config";
import { uploadProps } from '../localUpload/public';
import upload from "@/components/system/BwUpload/localUpload/index.vue";
const Minio = require('./minio')
const stream = require('stream')
import { viewFile } from '@/utils/auth';

export default {
  props: uploadProps,
  components: {
    upload
  },
  data() {
    return {
      suffixName: this.allowFileType,
      limitFileNum: Number(this.fileNum),
      uploadUrl: `${uploadUrl.replace(apis, "")}`,
      thisMianId: this.mainId,
      thisMainType: this.mainType,
      isConfigRemove: true,
      fileList: [],
      files: [],
      allFiles: [],
      // minio生成实例
      client: '',
      // minio bucket地址
      bucket: '',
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
        const temp = this.keyIsInAarry(this.files, this.fileList, "uid");
        this.allFiles = JSON.parse(JSON.stringify(temp));
        this.$emit("input", temp);
        this.$baseEventBus.$emit('updateFile', temp)
      },
      immediate: true,
      deep: false
    },
    files: {
      handler() {
        const temp = this.keyIsInAarry(this.files, this.fileList, "uid");
        this.allFiles = JSON.parse(JSON.stringify(temp));
        this.$emit("input", temp);
        this.$baseEventBus.$emit('updateFile', temp)
      },
      immediate: true,
      deep: false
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
    // 获取obs-oss配置
    async initMinioOption() {
      if (!uploader.minio.optionUrl) {
        return this.$message.error('请设置minIo参数获取接口!')
      }
      const res = await request.post(uploader.minio.optionUrl, {});
      this.client = new Minio.Minio.Client({
        endPoint: res.data.ip,
        port: Number(res.data.port),
        accessKey: res.data.accessKey, //username
        secretKey: res.data.secretKey, //password,
        sessionToken: res.data.sessionToken,
        useSSL: false,
      });

      console.log(this.client)

      this.bucket = res.data.bucketName;
    },
    // 开始上传
    async startUpload(option) {
      // 获取minio上传参数
      try {
        await this.initMinioOption();
        // 当单个文件上传是执行覆盖 删除当前文件
        if (this.cover) {
          const temp = JSON.parse(JSON.stringify(this.allFiles));
          for (let index = 0; index < temp.length; index++) {
            const element = temp[index];
            this.removeFileById(element.uid);
            this.removeFile(element.attId);
          }
        }
      } catch (error) {
        console.log(error)
      }

      try {
        const { file } = option // 拿到 file
        const date = guid();
        const year = new Date().getFullYear();
        const month = new Date().getMonth() + 1;
        const day = new Date().getDate()
        const fileNames = `/${year}/${month}/${day}/${date}/${file.name}`; // 拼接文件名，保证唯一，这里使用时间戳+原文件名

        let reader = new FileReader();
        reader.readAsArrayBuffer(file);

        const metadata = {
          'content-type': file.type,
          'content-length': file.size
        }

        reader.onload = (e) => {
          let res = e.target.result; //ArrayBuffer
          const bufferStream = new stream.PassThrough()
          bufferStream.end(Buffer.from(res))
          try {
            this.client.putObject(this.bucket, fileNames, bufferStream, metadata, (err, etag) => {
              if (err) {
                this.fail(option.file, option);
              } else {
                option.onSuccess({
                  newFileName: fileNames,
                  ...etag,
                  file
                })
              }
            });
          } catch (error) {
            this.fail(option.file, option);
          }
        };
      } catch (e) {
        this.fail(option.file, option);
      }

    },
    // 单个文件上传成功
    onSuccess(res, file) {
      if (res) {
        const model = {
          attId: res.etag, // 必填
          attachType: this.thisMainType, // 非必填
          mainId: this.harsh ? null : this.thisMianId, // 非必填
          fileSize: res.file.size, // 必填
          fileName: res.file.name, // 必填
          description: '', // 非必填
          filePath: res.newFileName, // 非必填
          md5: this.getMd5(file), // 非必填
        };
        // 结束完的回调（做绑定关系，如果ignoreMainId为true,则清空mainId）
        if (this.ignoreMainId) {
          model.mainId = null
        }
        request.post(uploader.minio.requestSuccessUrl, model).then(rjs => {
          const resFile = {
            name: file.name,
            attId: rjs.data.attId,
            uid: file.uid,
            fileSize: file.size,
            url: rjs.url,
          };
          if (this.cover) {
            this.fileList = [{ ...resFile }];
          }
          this.files = this.files.concat([resFile]);
          this.$nextTick(()=> {
            this.$emit("onSuccess", resFile);
          })
        })
      }
    },
    fail(file, option) {
      option.onError(file);
      this.$message.error(`${file.name}上传文件失败!`);
    },
    // 限制
    handleExceed(files, fileList) {
      const msg = `当前限制选择${this.limitFileNum}个文件，本次选择了${files.length
        }个文件，共选择了${files.length + fileList.length}个文件`;
      this.$message.error(msg);
    },
    // 上传前验证
    async beforeUpload(file) {
      const fileName = file.name;
      const suffix = fileName.substring(fileName.lastIndexOf(".") + 1).toUpperCase();
      let isSuffix = false;
      isSuffix = this.suffixName.toUpperCase().indexOf(suffix) !== -1;
      if (this.suffixName == "") {
        isSuffix = true;
      } else {
        const suffixNameAry = this.suffixName.toUpperCase().split(",");
        for (let i = 0; i < suffixNameAry.length; i++) {
          if (suffixNameAry[i] == suffix && suffixNameAry[i] != "") {
            isSuffix = true;
          }
        }
      }
      let isNoAllowFileType = true;
      if (this.noAllowFileType == "") {
        isNoAllowFileType = true;
      } else {
        const noAllowFileTypeAry = this.noAllowFileType.toUpperCase().split(",");
        for (let i = 0; i < noAllowFileTypeAry.length; i++) {
          if (noAllowFileTypeAry[i] == suffix && noAllowFileTypeAry[i] != "") {
            isNoAllowFileType = false;
          }
        }
      }
      const isLtM = file.size / 1024 / 1024 < Number(this.limitFileSize);
      const reName = !this.getFileById(fileName, "name"); // 文件名重名检测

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
        this.$message.error("已上传文件列表中存在重名文件!");
        this.isConfigRemove = false;
      } else if (!isNoAllowFileType) {
        this.$message.error(`${this.noAllowFileType}格式文件不允许上传!`);
        this.isConfigRemove = false;
      } else if(file.size == 0){
        resetMessage.error(`文件内容为空，不允许上传!`);
        return false
      }
      const msg = this.beforeUploadFun(file);
      let flag = true;
      if (isSuffix && isLtM && reName && isNoAllowFileType && msg && typeof msg === "string") {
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
      return this.$confirm(`确定删除 ${file.name} 文件？`, "提示信息");
    },
    // 获取文件
    getFileById(uid, key) {
      key = key || "uid";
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
      
      let attId = "";
      let delFile = null;
      if (typeof file == "string") {
        attId = file;
        delFile = { uid: attId }
      } else {
        delFile = this.getFileById(file.uid);
        attId = delFile ? delFile.attId : "";
      }

      // 当开启严苛模式时，删除只是本地移除文件，不会走接口进行移除
      if(this.harsh){
        fileList && (this.fileList = fileList);
        this.removeFileById(delFile.uid);
        this.$emit('onRemove', file);
        return 
      }

      if (attId) {
        await request.post(uploader.minio.removeUrl, {
          id: attId
        });
        if (fileList) {
          this.fileList = fileList;
          this.removeFileById(delFile.uid);
        }
        this.$emit("onRemove", file);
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
      request.post(uploader.minio.uploadUrl, { id: attId }).then(res => {
        window.open(res.data);
        // let a = document.createElement('a')
        // a.style.display = 'none'
        // a.href = res.data
        // document.body.appendChild(a)
        // a.click()
        // document.body.removeChild(a)
      });
    },
    // 获取已上传的文件并显示
    async getUploadList() {
      if (!uploader.minio.showListUrl) {
        return this.$message.error('请于config/index.js设置minio回显请求地址')
      }
      if (this.thisMianId) {
        request.post(uploader.minio.showListUrl, {
          mainId: this.thisMianId,
          mainType: this.thisMainType
        }).then(res => {
          if (res.code == 0) {
            this.clearFiles()
            this.appendFile(res)
          } else {
            this.$message.error(res.msg);
          }
        })
      }
    },
    // 添加文件
    appendFile(res) {
      this.fileList = [];
      res.data = res.data ? res.data : [];
      for (let i = 0; i < res.data.length; i++) {
        this.fileList.push({
          name: res.data[i].fileName,
          attId: res.data[i].id,
          uid: res.data[i].id
        });
      }
      this.$emit("onUploadList", this.fileList);
    },
    // 清空文件
    clearFiles() {
      this.fileList = [];
      this.files = []
      this.$refs.upload.clearFiles();
    },
    // 获取文件MD5
    getMd5(file) {
      // eslint-disable-next-line no-underscore-dangle
      return hex_md5(file.name + file.size + file.type + file.lastModified,);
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
    }
  },
  created() {
    this.initMinioOption()
  },
  mounted() {
    if (this.thisMianId) {
      this.getUploadList();
    } else {
      this.thisMianId = guid();
    }
  },
  beforeDestroy() {
    this.$baseEventBus.$off('updateFile')
  }
};
</script>

<style scoped>
.bw-upload {
  padding: 0px;
}

.bw-upload>>>.el-upload-list__item-name {
  max-width: 600px;
  text-overflow: nomal;
  white-space: normal;
  line-height: 1.2;
  display: flex;
  padding: 5px;
}

.bw-upload>>>.el-icon-close-tip {
  display: none;
  visibility: hidden;
}

.bw-upload>>>.el-upload__tip {
  display: inline-block;
  margin-left: 5px;
  margin-top: 0;
}

.bw-upload>>>.el-upload-list__item {
  transition: none !important;
}
</style>
