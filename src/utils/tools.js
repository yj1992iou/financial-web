import FileSaver from 'file-saver'
import { Loading as ElLoading } from "element-ui"
import { resetMessage, logOut } from './auth'

/**
 * 下载文件方法
 * @param res { blob, fileName } blob字段必填
 * @param fileName 下载文件名
 * @param loading elementUI Loading.service(....
 */
export const downloadFile = (res, fileName, loading) => {
  var { blob } = res
  var reader = new FileReader();
  reader.readAsText(blob)
  reader.onload = function (e) {
    var result = e.target.result;
    // 此处对fileReader读出的结果进行JSON解析 可能会出现错误，需要进行捕获 处理下载失败的情况
    try {
      var resultData = JSON.parse(result);
      if (resultData) {
        // 下载失败
        if (resultData.code == "1") {
          resetMessage.error(resultData.msg);
          loading && loading.close();
          return false;
        }
        if (resultData.code == "401") {
          resetMessage.error(resultData.msg);
          loading && loading.close();
          logOut()
          return false;
        }
      }
    } catch (err) {}
	blob = new Blob([res.blob]);
    FileSaver.saveAs(blob, fileName || res.fileName);
    if (loading) { loading.close() }
  }
}

// 导出loading方法
export const Loading = ElLoading
