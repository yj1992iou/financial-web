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
        <div class="d-flex jc-between mt-10">
            <div style="width: 40%;">
                <div class="white-box fund-zhye">
                    <p class="fund-title">账户余额</p>
                    <p class="fond-je">916,369.14</p>
                </div>
                <div class="white-box mt-10">
                    <p class="fund-title">账户余额分布</p>
                    <div ref="myEcharts-zhyefb" style="width: 100%;height: 200px;"></div>
                </div>
            </div>
            <div style="width: calc(60% - 20px);margin-left: 20px;">
                <div class="white-box">
                    <p class="fund-title">账户收支</p>
                    <div class="d-flex jc-between">
                        <div style="width: 40%;">
                            <p class="fund-subtitle mb-10">收入</p>
                            <p class="fond-je mb-10">83,338.90</p>
                            <el-progress :percentage="100"  :show-text="false"  :color="'#6b5fec'"></el-progress>
                        </div>
                        <div style="width: calc(100% - 20px);padding-left: 10px;">
                            <p class="fund-subtitle mb-10" style="text-align: right;">支出</p>
                            <p class="fond-je mb-10" style="text-align: right;">150,408.92</p>
                            <el-progress :percentage="100" :show-text="false"></el-progress>
                        </div>
                    </div>
                    <div ref="myEcharts-zhzc" style="width: 100%;height: 240px;"></div>
                </div>
            </div>
        </div>
        <div class="d-flex jc-between mt-10">
            <div class="white-box" style="width: 56%;">
                <div class="d-flex jc-between ">
                    <p class="fund-title">TOP10 应收账款余额</p>
                    <el-select v-model="value" placeholder="请选择">
                        <el-option label="按客户" value="按客户"></el-option>
                    </el-select>
                </div>
                <p class="fond-je">-117,982.29</p>
                <div ref="myEcharts-yszkye" style="width: 100%;height: 240px;"></div>
            </div>
            <div class="white-box" style="width: calc(44% - 20px);margin-left: 20px;">
                <p class="fund-title">应收账款余额变化趋势</p>
                <div ref="myEcharts-bhqs" style="width: 100%;height: 280px;"></div>
            </div>
        </div>
    </div>
</template>
<script>
import * as echarts from 'echarts'
import { optionZhyefb, optionLeft, optionPie, optionYskye, fbList, topLeft, topRight } from './config.js'
export default{
    data() {
        return {
            searchDate: [this.dateFmt(new Date('2025-01-01'),'yyyy-MM-dd'),this.dateFmt(new Date(),'yyyy-MM-dd')],
            updateTime: '',
            optionZhyefb,
            optionLeft,
            optionYskye,
            myEchartsZhyefb: null,
            myEchartsZhzc: null,
            myEchartsYszkye: null,
            myEchartsBhqs: null,
        }
    },
    mounted(){
        this.initChartZhyefb();
        this.initChartZhzc();
        this.initChartYszkye();
        this.initChartBhqs()
        this.updateTime = this.dateFmt(new Date(),'yyyy-MM-dd');
    },
    methods:{
        // 刷新
        refreshPage(){
            this.updateTime = this.dateFmt(new Date(),'yyyy-MM-dd');
        },
        initChartZhzc(){
            this.myEchartsZhzc && this.myEchartsZhzc.dispose()
            this.$nextTick(()=>{
                let base = +new Date(1988, 9, 3);
                let oneDay = 24 * 3600 * 1000;
                let data = [[base, Math.random() * 300]];
                for (let i = 1; i < 20000; i++) {
                let now = new Date((base += oneDay));
                    data.push([+now, Math.round((Math.random() - 0.5) * 20 + data[i - 1][1])]);
                }
                this.optionLeft.series[0].data = data;
                this.myEchartsZhzc = echarts.init(this.$refs["myEcharts-zhzc"]);
                this.myEchartsZhzc.setOption(this.optionLeft)
            })
        },
        initChartBhqs(){
            this.myEchartsBhqs && this.myEchartsBhqs.dispose()
            this.$nextTick(()=>{
                let base = +new Date(1988, 9, 3);
                let oneDay = 24 * 3600 * 1000;
                let data = [[base, Math.random() * 300]];
                for (let i = 1; i < 20000; i++) {
                let now = new Date((base += oneDay));
                    data.push([+now, Math.round((Math.random() - 0.5) * 20 + data[i - 1][1])]);
                }
                this.optionLeft.series[0].data = data;
                this.myEchartsBhqs = echarts.init(this.$refs["myEcharts-bhqs"]);
                this.myEchartsBhqs.setOption(this.optionLeft)
            })
        },
        initChartZhyefb(){
            this.myEchartsZhyefb && this.myEchartsZhyefb.dispose()
            this.$nextTick(()=>{
                this.myEchartsZhyefb = echarts.init(this.$refs["myEcharts-zhyefb"]);
                this.myEchartsZhyefb.setOption(this.optionZhyefb)
            })
        },
        initChartYszkye(){
            this.myEchartsYszkye && this.myEchartsYszkye.dispose()
            this.$nextTick(()=>{
                this.myEchartsYszkye = echarts.init(this.$refs["myEcharts-yszkye"]);
                this.myEchartsYszkye.setOption(this.optionYskye)
            })
        },
    }
}
</script>
<style scoped lang="scss">
.fund-title{
    font-size: 16px;
    font-weight: bold;
}
.fund-subtitle{
    font-size: 14px;
    font-weight: bold;
}
.echarts-box{
    padding: 20px 16px;
}
.fund-zhye{
    padding: 10px 30px;
    p{
        margin: 10px 0;
    }
}
.fond-je{
    font-size: 24px;
}
</style>