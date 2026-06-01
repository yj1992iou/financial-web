export const optionZhyefb = {
  tooltip:{
    show: true
  },
  xAxis: {
    type: 'category',
    data: ['现金', '中国农业银行', '中国建设银行', '中国工商银行', '中国交通银行', '存款']
  },
  grid:{
    top: '20px',
    left: '90px',
    bottom: '40px',
  },  
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: [922070.33, 30825.00, 6027.14, 1695.00, 791.00, 143457.33,],
      type: 'bar'
    }
  ]
}
export const optionYskye = {
  tooltip:{
    show: true
  },
  xAxis: {
    type: 'category',
    data: ['客户1', '客户2', '客户3', '客户4', '客户5', '客户6']
  },
  grid:{
    top: '20px',
    left: '90px',
    bottom: '40px',
  },  
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: [922070.33, 30825.00, 6027.14, 1695.00, 791.00, 143457.33,],
      type: 'bar'
    }
  ]
}
export const optionLeft = {
  tooltip: {
    trigger: 'axis',
    position: function (pt) {
      return [pt[0], '10%'];
    }
  },
  title: {
    show: false,
    left: 'center',
    text: 'Large Ara Chart'
  },
  legend:{
    show: false,
  },
  toolbox: {
    show: false,
    feature: {
      dataZoom: {
        yAxisIndex: 'none'
      },
      restore: {},
      saveAsImage: {}
    }
  },
  xAxis: {
    type: 'time',
    boundaryGap: false
  },
  yAxis: {
    type: 'value',
    boundaryGap: [0, '100%']
  },
  dataZoom: [
    {
      type: 'inside',
      start: 0,
      end: 20
    },
    {
      start: 0,
      end: 20
    }
  ],
  series: [
    {
      name: 'Fake Data',
      type: 'line',
      smooth: true,
      symbol: 'none',
      areaStyle: {},
      data: []
    }
  ]
}

export const optionPie = {
  tooltip: {
    trigger: 'item'
  },
  legend:{
    show: false,
    },
  series: [
    {
      name: 'Access From',
      type: 'pie',
      radius: ['60%', '80%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        position: 'center'
      },
      
      emphasis: {
        label: {
          show: true,
          fontSize: 40,
          fontWeight: 'bold'
        }
      },
      labelLine: {
        show: false
      },
      data: [
        { value: 784082.72, name: '销售收入' },
        { value: 5000.00, name: '付款优惠' },
      ]
    }
  ]
}
export const fbList = [
    {
        name: "销售收入",
        num:"784,083.72",
        zb:"99.99",
    },
    {
        name: "手续费",
        num:"0.00%",
        zb:"0.00%",
    },
    {
        name: "付款优惠",
        num:"50.00",
        zb:"0.01%",
    },
    {
        name: "办公费",
        num:"0.00%",
        zb:"0.00%",
    },
    {
        name: "未知分类",
        num:"0.00%",
        zb:"0.00%",
    },
    {
        name: "其他",
        num:"0.00%",
        zb:"0.00%",
    },
]

export const topLeft = [
    {
        name: '客户1',
        num: '642,305.53',
        zb: 100,
    },
    {
        name: '客户2',
        num: '92,080.00',
        zb: 20,
    },
    {
        name: '客户3',
        num: '20,110.00',
        zb: 5,
    },
    {
        name: '客户4',
        num: '17,699.12',
        zb: 4,
    },
    {
        name: '客户5',
        num: '2,950.27',
        zb: 3,
    },
    {
        name: '客户6',
        num: '2,265.49',
        zb: 3,
    },
    {
        name: '客户7',
        num: '2,025.00',
        zb: 2,
    },
    {
        name: '客户8',
        num: '1,305.31',
        zb: 2,
    },
    {
        name: '客户9',
        num: '1000.00',
        zb: 1,
    },
    {
        name: '客户10',
        num: '1000.00',
        zb: 1,
    },
]
export const topRight = [
    {
        name: '客户1',
        num: '642,305.53',
        zb: 100,
    },
    {
        name: '客户2',
        num: '1,270.27',
        zb: 20,
    },
    {
        name: '客户3',
        num: '679.80',
        zb: 5,
    },
    {
        name: '客户4',
        num: '132.00',
        zb: 4,
    },
    {
        name: '客户5',
        num: '0.00',
        zb: 0,
    },
    {
        name: '客户6',
        num: '0.00',
        zb: 0,
    },
    {
        name: '客户7',
        num: '0.00',
        zb: 0,
    },
    {
        name: '客户8',
        num: '0.00',
        zb: 0,
    },

]