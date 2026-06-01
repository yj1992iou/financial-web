export const profitList = [
    {
        name: '总收入',
        num: '784,033.72',
        tb: '0.00',
        hb: '7860.86',
    },
    {
        name: '销售成本',
        num: '784,033.72',
        tb: '0.00',
        hb: '7860.86',
    },
    {
        name: '总费用',
        num: '784,033.72',
        tb: '0.00',
        hb: '7860.86',
    },
    {
        name: '净利润',
        num: '784,033.72',
        tb: '0.00',
        hb: '7860.86',
    },
    {
        name: '毛利',
        num: '784,033.72',
        tb: '0.00',
        hb: '7860.86',
    },
]

export const optionLeft = {
  tooltip: {
    trigger: 'axis',
    position: function (pt) {
      return [pt[0], '10%'];
    }
  },
  title: {
    left: 'center',
    text: 'Large Ara Chart'
  },
  legend:{
    show: false,
    },
  toolbox: {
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