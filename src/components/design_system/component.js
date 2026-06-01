
import path from 'path'

export const importSystemComponents = () => {
  /**
   * 批量引入
   */
  const importAll = require.context('@/components/design_system', true, /\.(js|ts|vue)$/)

  //获取文件名
  const patten = new RegExp(/^(\.{0,2}\/)*([\w]*\/)*([\w-_]*)(\.(js|ts))$/)

  const modules = {}
  importAll.keys().forEach((key) => {
    const name = path.basename(key, '.vue')
    if(!patten.test(name)){
      // 存储全局注册组件
      if(!['index', 'public', 'custom'].includes(name)){
        modules[name] = importAll(key).default || importAll(key)
      }
    }
  })

  return modules
}