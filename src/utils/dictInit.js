// 页面预览运行时模块
import { queryDict } from '@/api/common';

class DeferredPromise {
    constructor() {
        const _this = this
        this.promise = new Promise((resolve, reject) => {
            _this.resolve = resolve;
            _this.reject = reject;
        })
        Object.freeze(this);
    }
}

let _dictPendingList = {} // 等待响应请求
let _dictWaitingList = {} // 等待发送请求
let _dictTimer = 0
let _dict = {}


// 获取字典键值
export const loadDict = async function(dictName, forceReload = false) {
    // 不强制更新且之前已获取过，直接返回结果
    if (!forceReload && _dict[dictName]) {
        return _dict[dictName]
    }

    // 请求已经发出去了，等待响应
    if (_dictPendingList[dictName]) {
        await _dictPendingList[dictName].promise
        return _dict[dictName]
    }

    // 在等待发送列表中，等待发送
    if (_dictWaitingList[dictName]) {
        await _dictWaitingList[dictName].promise
        return _dict[dictName]
    }

    // 加入等待队列
    _dictWaitingList[dictName] = new DeferredPromise()
    clearTimeout(_dictTimer)
    _dictTimer = setTimeout(async() => {
        // 获取所有待请求字典名，移动promise到等待响应队列
        const dictNames = Object.keys(_dictWaitingList)
        const deferredList = { ..._dictWaitingList }
        dictNames.forEach(name => {
            _dictPendingList[name] = _dictWaitingList[name]
            delete _dictWaitingList[name]
        })

        try {
            const { data } = await queryDict(dictNames, "")
            for (const name in data) {
                const map = {}
                for (const item of data[name]) {
                    map[item.value] = item.label
                }
                _dict[name] = map
                deferredList?.[name].resolve(_dict[name])
            }
        } catch (err) {
            dictNames.forEach(name => {
                deferredList?.[name].reject(err)
            })
        } finally {
            dictNames.forEach(name => {
                delete _dictPendingList[name]
            })
        }
    }, 100)

    return _dictWaitingList[dictName].promise
}



