const el = [
	{
		path: "/",
		component: () => import('@/components/layouts/index.vue'),
		meta: {
			code: "arap",
			title: "应收应付",
		},
		children: [
			{

				path: "/profitAnalysis",
				component: () => import('@/views/financialSystem/bossBoard/profitAnalysis/index.vue'),
				name: "profitAnalysis",
				meta: {
					code: "profitAnalysis",
					title: "老板看板-利润分析"
				}	
			},
			{
				path: "/fundAnalysis",
				component: () => import('@/views/financialSystem/bossBoard/fundAnalysis/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "fundAnalysis",
					title: "老板看板-资金分析"
				}	
			},
			// 零售资料-基础资料-门店资料
			{
				path: "/storeInformation",
				component: () => import('@/views/financialSystem/retailData/storeInformation/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "fundAnalysis",
					title: "门店资料",
					breadcrumb: "零售资料-基础资料-门店资料",
				}	
			},
			// 零售资料-基础资料-门店资料-新增
			{
				path: "/storeInformationAdd",
				component: () => import('@/views/financialSystem/retailData/storeInformation/detail/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "fundAnalysis",
					title: "门店",
					activeMenu: "/storeInformation",
					breadcrumb: "零售资料-基础资料-门店资料",
				}	
			},
			// 零售资料-基础资料-商品上下架
			{
				path: "/productListingDelisting",
				component: () => import('@/views/financialSystem/retailData/productListingDelisting/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "productListingDelisting",
					title: "商品上下架",
					activeMenu: "/productListingDelisting",
					breadcrumb: "零售资料-基础资料-商品上下架",
				}	
			},
			// 零售资料-基础资料-商品上下架-引出结果查询
			{
				path: "/drawConclusion",
				component: () => import('@/views/financialSystem/retailData/productListingDelisting/drawConclusion/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "productListingDelisting",
					title: "商品上下架",
					activeMenu: "/productListingDelisting",
					breadcrumb: "零售资料-基础资料-商品上下架",
				}	
			},
			// 零售资料-基础资料-服务商品配置
			{
				path: "/serviceGoods",
				component: () => import('@/views/financialSystem/retailData/serviceGoods/index.vue'),
				name: "serviceGoods",
				meta: {
					code: "serviceGoods",
					title: "服务商品配置",
					breadcrumb: "零售资料-基础资料-服务商品配置",
				}
			},
			{
				path: "/serviceGoodsAdd",
				component: () => import('@/views/financialSystem/retailData/serviceGoods/detail/index.vue'),
				name: "serviceGoodsAdd",
				meta: {
					code: "serviceGoodsAdd",
					activeMenu: "/serviceGoods",
					title: "商品",
					breadcrumb: "零售资料-基础资料-服务商品配置-新增商品",
				}
			},
			// 零售资料-基础资料-称重商品传秤清单
			{
				path: "/weighedGoods",
				component: () => import('@/views/financialSystem/retailData/weighedGoods/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "weighedGoods",
					title: "称重商品传秤清单",
					activeMenu: "/weighedGoods",
					breadcrumb: "零售资料-基础资料-称重商品传秤清单",
				}	
			},
			{
				path: "/weighedGoodsDetail",
				component: () => import('@/views/financialSystem/retailData/weighedGoods/drawConclusion/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "weighedGoods",
					title: "引入结果查询",
					activeMenu: "/weighedGoods",
					breadcrumb: "零售资料-基础资料-称重商品传秤清单-引入结果查询",
				}	
			},
			{
				path: "/weighedGoodsPassScale",
				component: () => import('@/views/financialSystem/retailData/weighedGoods/drawConclusion/passScale.vue'),
				name: "fundAnalysis",
				meta: {
					code: "weighedGoods",
					title: "传秤记录",
					activeMenu: "/weighedGoods",
					breadcrumb: "零售资料-基础资料-称重商品传秤清单-传秤记录",
				}	
			},
			{
				path: "/storePayment",
				component: () => import('@/views/financialSystem/retailData/storePayment/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "storePayment",
					title: "门店收款方式",
					activeMenu: "/storePayment",
					breadcrumb: "零售资料-基础资料-门店收款方式",
				}	
			},
			{
				path: "/paymentChannelSettings",
				component: () => import('@/views/financialSystem/retailData/paymentChannelSettings/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "paymentChannelSettings",
					title: "支付通道设置",
					activeMenu: "/paymentChannelSettings",
					breadcrumb: "零售资料-基础资料-支付通道设置",
				}	
			},
			{
				path: "/paymentChannelSettingsAdd",
				component: () => import('@/views/financialSystem/retailData/paymentChannelSettings/detail/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "paymentChannelSettings",
					title: "支付通道设置",
					activeMenu: "/paymentChannelSettings",
					breadcrumb: "零售资料-基础资料-支付通道设置-新增",
				}	
			},
			{
				path: "/paymentRate",
				component: () => import('@/views/financialSystem/retailData/paymentRate/index.vue'),
				name: "fundAnalysis",
				meta: {
					code: "paymentRate",
					title: "支付汇率",
					activeMenu: "/paymentRate",
					breadcrumb: "零售资料-基础资料-支付汇率",
				}	
			},
			// 支付汇率
			// 应付应收-收款单
			{
				path: "/receipt",
				component: () => import('@/views/financialSystem/arap/billsReceivable/receipt/index.vue'),
				name: "receipt",
				meta: {
					code: "receipt",
					title: "应付应收-收款单"
				}			 
			},
			{
				path: "/receipt/historyList",
				component: () => import('@/views/financialSystem/arap/billsReceivable/receipt/detail/index.vue'),
				name: "historyList",
				meta: {
					code: "receipt",
					title: "应付应收-收款单-历史单据"
				}
			},
			{
				path: "/receiptRefund",
				component: () => import('@/views/financialSystem/arap/billsReceivable/receiptRefund/index.vue'),
				name: "receiptRefund",
				meta: {
					code: "receiptRefund",
					title: "应付应收-收款退款"
				}			 
			},
			
		]
	}
]
export default el
