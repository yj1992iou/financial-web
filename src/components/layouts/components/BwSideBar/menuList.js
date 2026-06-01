export const menuListData = [
          {
            name:"老板看板",
            code: "bossBoard",
            id:  "10000",
            parentId: "0",
            children: [
              {
                name:'利润分析',
                path:"/profitAnalysis",
                url:"/profitAnalysis",
                id:"10001",
                parentId: "10000",
                meta:{
                  code: "profitAnalysis",
                }
              },
              {
                name:"资金分析",
                path: "/fundAnalysis",
                url: "/fundAnalysis",
                id: "10002",
                parentId: "10000",
                meta:{
                  code: "fundAnalysis",
                }
              }
            ]
          },
          {
            name:"零售资料",
            code: "retailData",
            id: "20000",
            parentId:"0",
            children: [
                {
                    name:'基础资料',
                    path:"#",
                    url:"#",
                    id: "20001",
                    parentId: "20000",
                    meta:{
                        code: "basicInformation",
                    },
                    children: [
                    {
                      name:'门店资料',
                      path:"/storeInformation",
                      url:"/storeInformation",
                      id: "20001",
                      parentId: "20000",
                      meta:{
                        code: "storeInformation",
                      }
                    },
                    {
                      name:'商品上下架',
                      path:"/productListingDelisting",
                      url:"/productListingDelisting",
                      id: "20002",
                      parentId: "20000",
                      meta:{
                        code: "productListingDelisting",
                      }
                    },
                    {
                      name:'服务商品配置',
                      path:"/serviceGoods",
                      url:"/serviceGoods",
                      id: "20003",
                      parentId: "20000",
                      meta:{
                        code: "serviceGoods",
                      }
                    },
                    {
                      name:'称重商品传秤清单',
                      path:"/weighedGoods",
                      url:"/weighedGoods",
                      id: "20004",
                      parentId: "20000",
                      meta:{
                        code: "weighedGoods",
                      }
                    },
                    {
                      name:'门店收款方式',
                      path:"/storePayment",
                      url:"/storePayment",
                      id: "20005",
                      parentId: "20000",
                      meta:{
                        code: "storePayment",
                      }
                    },  
                    {
                      name:'支付通道设置',
                      path:"/paymentChannelSettings",
                      url:"/paymentChannelSettings",
                      id: "20006",
                      parentId: "20000",
                      meta:{
                        code: "paymentChannelSettings",
                      }
                    }, 
                    {
                      name:'支付汇率',
                      path:"/paymentRate",
                      url:"/paymentRate",
                      id: "20007",
                      parentId: "20000",
                      meta:{
                        code: "paymentRate",
                      }
                    }, 
                    
                  ]
                }
            ],
            
          },
          {
            name:"应付应收",
            id: "30000",
            parentId:'0',
            children:[
              {
                name:"应收单据",
                id: "30001",
                parentId: "30000",
                children:[
                  {
                    name:"收款",
                    path: "/receipt",
                    url: "/receipt",
                    id: "300011",
                    parentId: "30001",
                    meta: {
                      code: "receipt",
                    }
                  },
                  {
                    name:"收款退款",
                    path: "/receiptRefund",
                    url: "/receiptRefund",
                    parentId: "30001",
                    id: "300012",
                    meta:{
                      code: "receiptRefund",
                    }
                  },
                ]
              }
            ]
          }
        ]
      