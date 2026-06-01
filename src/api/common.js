import request from "@/utils/request"

// 拉取页面字典
export const queryDict = (data, proCode) => request({
  url: `${proCode}/common/queryDict.do`,
  method: 'post',
  data
})

// 发起流程
export const workflowCall = (name, data) => {
  return request({
    url: `/common/workflowCall/${name.replace('$', '/')}`,
    method: 'post',
    data
  })
}

// 完成用户任务
export const completeUserTask = (data) => request({
 	url: `/common/completeUserTask.do`,
    method: 'post',
    data
})

const get = (url, data) => {
  return request({
    url,
    method: 'get',
    params: data,
  });
};
export const costPreview = (data) => get('/costPreview/preview', data)

export const costMenus = (data) => get('/costPreview/menus', data)


export const findByRotationCode = (data) => request({
  url: "/rotation/findByRotationCode.do",
  method: 'post',
  data
})

export const getImage = (url) => request({
  url,
  method: 'get',
  responseType: 'blob',
})


export const getMenus = (params) =>
  request({
    url: "/zjPreview/menuList",
    method: 'get',
    params
  })


export const getPreview = (params) =>
  request({
    url: "/zjPreview/preview",
    method: 'get',
    params
  })

  export const hello = (params) =>
  request({
    url: "/hello",
    method: 'get',
    params
  })