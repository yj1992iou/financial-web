/**
 * 此为合并当前路由表meta配置文件的信息
 */
export const routeMetaConfig = {}

/**
 * 合并路由meta参数信息，进行定制化操作
 * @param {*} routes 
 */
export const forMatRouteMetaConfigFn = (routes) => {
  const fn = (route) => {
    route.forEach(v=> {

      if(routeMetaConfig[v.meta.code] && typeof routeMetaConfig[v.meta.code] == 'object'){
        Object.assign(v.meta, routeMetaConfig[v.meta.code])
      }

      if(v.children && v.children.length){
        fn(v.children)
      }
    })
  }

  fn(routes)

  return routes
}