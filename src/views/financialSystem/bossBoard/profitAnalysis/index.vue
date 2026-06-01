<template>
    <div>
        <div class="white-box">
            <p>利润分析</p>
            <div class="d-flex jc-between mt-10">
                <div class="d-flex jc-start">
                    <el-date-picker v-model="searchDate" type="daterange" value-format="yyyy-MM-dd" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" style="width: 230px;"></el-date-picker>
                    <p v-if="updateTime" class="ml-10" style="margin-top: 6px;">最新更新时间：{{ updateTime }}</p>
                </div>
                <el-button size="mini" type="default" @click="refreshPage">刷新</el-button>
            </div>
        </div>
        <div class="mt-10 d-flex jc-start profit-list">
            <div v-for="(item,index) in profitList" :key="item.name+index" class="white-box">
                <p class="profit-name">{{ item.name }}</p>
                <p class="profit-num">{{ item.num }}</p>
                <p class="profit-tb">同比<span>{{ item.tb }}%</span></p>
                <p class="profit-hb">环比<span>{{ item.hb }}%</span></p>
            </div>
        </div>
        <div class="white-box mt-10">
            <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
                <el-tab-pane label="总收入" name="1"></el-tab-pane>
                <el-tab-pane label="销售成本" name="2"></el-tab-pane>
                <el-tab-pane label="总费用" name="3"></el-tab-pane>
                <el-tab-pane label="净利润" name="4"></el-tab-pane>
                <el-tab-pane label="毛利" name="5"></el-tab-pane>
            </el-tabs>
            <div>
                <div class="d-flex jc-between">
                    <div style="width: 40%;">
                        <p>
                            <span class="tabs-title">看趋势</span>
                            <span class="tabs-dec">总收入的变化趋势如何?</span>
                        </p>
                        <div class="white-box charts-left mt-10 echarts-box">
                            <p class="tabs-sub-title">总收入趋势图</p>
                            <div ref="myEcharts-left" style="width: 100%;height: 248px;"></div>
                        </div>
                    </div>
                    <div style="width: calc(60% - 20px);margin-left: 20px;">
                         <p>
                            <span class="tabs-title">看分布</span>
                            <span class="tabs-dec">总收入是由哪些收入来源构成的?</span>
                        </p>
                        <div class="white-box charts-right mt-10 echarts-box">
                            <div class="d-flex jc-between">
                                <span class="tabs-sub-title">{{ tabsRightTitle }}</span>
                                <el-radio-group v-model="tabsRightValue" size="mini">
                                    <el-radio-button label="正值"></el-radio-button>
                                    <el-radio-button label="负值"></el-radio-button>
                                </el-radio-group>
                            </div>
                            <div class="d-flex jc-between  mt-10">
                                <div ref="myEcharts-right" style="width: 40%;height: 220px;"></div>
                                <div class="d-flex jc-start fb-list">
                                    <div v-for="(item,index) in fbList" :key="iundex">
                                        <p>
                                            <span>{{item.name}}</span>
                                            <span>{{item.zb}}</span>
                                        </p>
                                        <p>{{ item.num }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mt-10">
                <p>
                    <span class="tabs-title">看排行</span>
                    <span class="tabs-dec">总收入的主要贡献排行如何?</span>
                </p>
                <div class="d-flex jc-between">
                    <div class="white-box mt-10 phLeft">
                        <p>TOP10 客户 销售收入贡献</p>
                        <div v-for="(item,index) in topLeft" :key-="index" class="d-flex jc-start">
                            <p class="ph-index">{{ index+1 }}</p>
                            <p class="ph-name">{{ item.name }}</p>
                            <el-progress style="width: calc(100% - 200px);margin-top: 12px;" :color="'#6b5fec'" :show-text="false" :percentage="item.zb"></el-progress>
                            <p class="ph-num">{{ item.num }}</p>
                        </div>
                    </div>
                    <div class="white-box mt-10 phRight">
                        <p>TOP10 业务员 销售收入贡献</p>
                        <div v-for="(item,index) in topLeft" :key-="index" class="d-flex jc-start">
                            <p class="ph-index">{{ index+1 }}</p>
                            <p class="ph-name">{{ item.name }}</p>
                            <el-progress style="width: calc(100% - 200px);margin-top: 12px;" :show-text="false" :percentage="item.zb"></el-progress>
                            <p class="ph-num">{{ item.num }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import * as echarts from 'echarts'
import { profitList, optionLeft, optionPie, fbList, topLeft, topRight } from './config.js'
export default{
    data() {
        return {
            searchDate: [this.dateFmt(new Date('2025-01-01'),'yyyy-MM-dd'),this.dateFmt(new Date(),'yyyy-MM-dd')],
            updateTime: '',
            profitList,
            activeName: "1",
            myEchartsLeft: null,
            myEchartsRight: null,
            optionLeft,
            tabsRightTitle: '总收入构成图',
            tabsRightValue: '正值',
            optionPie,
            fbList,
            topLeft,
            topRight,
        }
    },
    mounted(){
        this.initChartLeft();
        this.initChartaRight();
        this.updateTime = this.dateFmt(new Date(),'yyyy-MM-dd');
    },
    methods:{
        // 刷新
        refreshPage(){
            this.updateTime = this.dateFmt(new Date(),'yyyy-MM-dd');
        },
        initChartLeft(){
            this.myEchartsLeft && this.myEchartsLeft.dispose()
            this.$nextTick(()=>{
                let base = +new Date(1988, 9, 3);
                let oneDay = 24 * 3600 * 1000;
                let data = [[base, Math.random() * 300]];
                for (let i = 1; i < 20000; i++) {
                let now = new Date((base += oneDay));
                    data.push([+now, Math.round((Math.random() - 0.5) * 20 + data[i - 1][1])]);
                }
                this.optionLeft.series[0].data = data;
                this.myEchartsLeft = echarts.init(this.$refs["myEcharts-left"]);
                this.myEchartsLeft.setOption(this.optionLeft)
            })
        },
        initChartaRight(){
            this.myEchartsRight && this.myEchartsRight.dispose()
            this.$nextTick(()=>{
                this.myEchartsRight = echarts.init(this.$refs["myEcharts-right"]);
                this.myEchartsRight.setOption(this.optionPie)
            })
        }
    }
}
</script>
<style scoped lang="scss">
.profit-list{
    >div{
        width: calc((100% - 40px) / 5);
        margin-right: 10px;
        padding: 24px;
        >p{
            margin-bottom: 6px;
            font-size: 14px;
            color: #3b3d4f;
        }
    }
    >div:last-child{
        margin-right: 0;
    }
    .profit-name{
        font-size: 14px;
    }
    .profit-num{
        font-size: 24px;
        font-weight: bold;
    }
    .profit-tb,.profit-hb{
        color: #8b9099;
        >span{
            display: inline-block;
            margin-left: 12px;
            padding: 0 4px;
            border: 1px solid #dedfe2;
            border-radius: 2px;
        }
    }
    .profit-tb span{
        background-color: #FAFAFA;
    }
    .profit-hb span{
        background-color: #FDE9E9;
        color: #E62525;
    }
}
.tabs-sub-title{
    font-size: 16px;
    font-weight: bold;
}
.echarts-box{
    padding: 20px 16px;
}
.tabs-title{
    font-size: 20px;
    font-weight: bold;
}
.tabs-dec{
    margin-left: 16px;
}
.fb-list{
    flex-wrap: wrap;
    margin-left: 20px;
    width: 100%;
    >div{
        flex-wrap: wrap;
        width: calc(50% - 46px);
        padding: 10px 20px;
        margin-bottom: 10px;
        margin-right: 10px;
        border-left: 1px solid rgb(107, 95, 236);
        background: rgba(107, 95, 236, 0.063);
    }
    >div:nth-child(even){
        margin-right: 0;
    }
}
.phLeft,.phRight{
    width: calc(50% - 10px);
}
.phRight{
    margin-left: 20px;
}

.ph-index{
    width: 60px;
    padding: 4px 10px;
    text-align: center;
}
.ph-name{
    text-align: left;
}
.ph-num{
    text-align: right;
}
.ph-name,.ph-num{
    width: 100px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    padding: 4px 10px;
}
</style>