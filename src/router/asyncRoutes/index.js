/**
 *  此处声明的都是动态态路由(就是需要权限验证的路由)
 */ 
import system from './system'
import el from "@/router/asyncRoutes/el";
import { forMatRouteMetaConfigFn } from "@/config/routeMetaConfiguration"
const asyncRoutes = [ 
   ...system,
   ...forMatRouteMetaConfigFn(el)

]
export default asyncRoutes