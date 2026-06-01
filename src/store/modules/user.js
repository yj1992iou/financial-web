import { sysCode, storageKey, sk, iscRoleSelect } from "@/config";
import { login, getUserInfo, LoginIsc, loginIscRole } from "@/api/login";
import { Message } from "element-ui";
import { removeData, setData, getData } from "@/utils/storage";
import { filterPermission, findAllBtnList } from "@/utils/routes"
import { copy } from "@/utils/auth";
import { SG_sm2Encrypt } from '@/assets/secret/SM'
import { createDialog } from "@/utils/openPop"
import iscRoleSelectVue from "@/views/systemPage/Login/iscRoleSelect.vue"

// 定义setting仓库数据
const state = () => ({
  // 存放层级化以后的路由信息
  menuList: [],
  username: getData('bwUser') ? JSON.parse(getData('bwUser')).userName : '超级管理员',
  token: getData('bwToken') || '',
  //存放原始路由
  oldList: [],
  // 存储全部的按钮列表
  btnList: []
})

// 定义计算属性
const getters = {
  menuList: (state) => state.menuList,
  username: (state) => state.username,
  token: (state) => state.token,
  oldList: ( state) => state.oldList,
  btnList: (state) => state.btnList,
}

// 定义修改方法
const mutations = {
  // 设置token值
  setToken(state, token) {
    state.token = token;
    setData('bwToken', token);
  },
  // 存储menuList权限菜单
  setMenuList(state, menuList){
    console.log(menuList,"-=-=-")
    if (menuList && menuList.length > 0) {
      var lineList = []
      var icons = ['el-icon-menu', 'el-icon-setting', 'el-icon-reading', 'el-icon-monitor',
        'el-icon-s-data', 'el-icon-s-check', 'el-icon-pie-chart', 'el-icon-office-building',
        'el-icon-coin', 'el-icon-table-lamp', 'el-icon-collection-tag', 'el-icon-data-line',
        'el-icon-mouse', 'el-icon-table-lamp', 'el-icon-guide']
      // 递归遍历下属所有路由
      lineList = filterPermission(copy(menuList));  
      // lineList = lineList.filter(item => item.list && item.list.length != 0)
      lineList.forEach((v, i) => {
        v.icon = icons[i]
      })
      state.menuList = lineList;
      state.oldList = menuList;
      state.btnList = findAllBtnList(menuList);
    }else{
      state.menuList = [];
      state.oldList = [];
      state.btnList = [];
    }
  }
}

// 触发修改的方法
const actions = {
  // 获取token信息
  async Login({ commit }, userInfo){
	  let { username, password, randCode, randKey } = userInfo;
    // 此处开放加密，后续会进行完善
    // const { data } = await user({
    //   loginName: SG_sm2Encrypt(username, sk),
    //   passWord: SG_sm2Encrypt(password, sk),
    //   randCode,
    //   randKey,
    // })

    // if (data.tokenId) {
    //   // 存储token信息以及是否更新密码
    //   commit('setToken', data.tokenId);
    //   setData('bwUpdatePwd', data.updatePwd);
    // }else{
    //   throw new Error('请重新登陆')
    // }

    
  },


  // 登录获取角色权限
  async getUserInfo({ commit }) {
    const { data } = await getUserInfo({ sysCode: sysCode });
    // 根据后端返回的列表渲染路由
    if (!data) {
      Message.error("该用户不存在，请重新登录");
      throw new Error("该用户不存在，请重新登录");
    }
    if(!data.menuList || data.menuList.length == 0){
      Message.error('当前用户未配置角色，请配置角色后重新登录!');
      throw new Error("当前用户未配置角色，请配置角色后重新登录!")
    }
    commit('setMenuList', data.menuList);
    setData('bwMenuList', JSON.stringify(data.menuList));
    setData('bwUser', JSON.stringify({
      userName: data.userName,
      loginName: data.loginName,
      userLevel: data.userLevel,
      hierId: data.hierId,
      userId: data.userId
    }));
  },
  
//通过isc登录获取权限信息
  async loginIsc({ commit }, userInfo){
	let data = {};
    // 此处进行isc角色选择判断,是否是单用户多角色的模式
    if(iscRoleSelect){
      let role = await loginIscRole(userInfo);
      // 因为当前这一层就已经返回了用户token了，后续的请求也只是刷新用户的资源列表。token不变.且isc环境下不需要修改密码，所以写死为true
      data = { ...role.data, updatePwd: true };
      // 塞入token
      commit('setToken', role.data.tokenId);
      // 此处唤起角色选择弹窗
      let result = await createDialog(iscRoleSelectVue, { title: '角色选择弹窗', width: 50 }, { roleList: role.data.roleList })
      if (!result) { data = result }
    }else{
      const res = await LoginIsc(userInfo)
      data = res.data;
    }

    if (!data) {
      Message.error("该用户不存在，请重新登录");
      throw new Error("该用户不存在，请重新登录");
    }
    
    if (data.tokenId) {
      // 存储token信息以及是否更新密码
      commit('setToken', data.tokenId);
      setData('bwUpdatePwd', data.updatePwd);
    }else{
      throw new Error('请重新登陆')
    }

  },

  // 设置权限菜单
  setMenuList({ commit }, menuList){
    commit('setMenuList', menuList);
  },

  ResetAll({ commit }){
    storageKey.forEach(v=>{
      removeData(v)
    })
    commit('setMenuList',[]);
    commit('setToken','');
  }
}

export default {
  state,
  getters,
  mutations,
  actions
}