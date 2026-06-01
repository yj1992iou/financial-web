<template>
  <!-- 此组件为系统整数位输入组件 -->
  <el-input v-model="model" @input="Input" :maxlength="item.max" :disabled="item.disabled || disabled" @blur="blurFn(item)" 
  :placeholder="item.place || `请输入`" :size="size"></el-input>
</template>

<script>
import { filterNum } from '@/utils/auth'
export default {
  props:{
    // v-model双向绑定值
    value:{
      type: [String, Number],
      default: ''
    },
    // 配置项约束
    item:{
      type: Object,
      default(){ return {} }
    },
    // 回调的第二参数
    object: {
      type: Object,
      default(){ return {} }
    },
    // 尺寸
    size:{
      type: String,
      default: ''
    },
    type: { // 选择输入正整数还是字符串（number, floatNumber）
      type: String,
      default: 'number'
    },
    minValue:{ // 最小值
      type: Number,
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data(){
    return {
      model: '',
      timer: '',
    }
  },
  watch:{
    value:{
      handler(n){
        this.model = String(n);
        this.Input();
      },
      immediate: true
    }
  },
  methods:{
    /**
     * 判断输入框的整数值
     * 1. 为0的情况
     * 2. 出现0123的情况
     */
    intInput(){
      if(this.model === '0'){
        // 判断为0的情况
        this.model = '0';
      }else{
        // 判断只能输入正整数的情况
        var reg = new RegExp("^[0-9]*[1-9][0-9]*$");
        if(!reg.test(this.model)){
          this.model = this.model.substr(0, this.model.length - 1)
        }
      }
      if(this.model.substr(0,1) === '0' && this.model.length > 1){
        // 判断出现01的情况变成0
        this.model = '0'
      }
      this.$emit('input', this.model)
    },

    /**
     * 判断输入框的整数及其小数值
     */
    floatInput(){
      clearTimeout(this.timer);
      if( this.model != ''){
        let str = this.model.substr(this.model.length -1 , this.model.length);
        if(this.model.length > 1 && str == '.' && this.model.split('.').length < 3){
          this.timer = setTimeout(()=>{
            this.model = filterNum(this.model, (this.item.decimal || 2));
            this.$emit('input', this.model)
          },1000)
        }else{
          this.model = filterNum(this.model, (this.item.decimal || 2));
          this.$emit('input', this.model)
        }
      }
    },
    Input(){
      this.type == 'number' ? this.intInput() : this.floatInput()
    },
    blurFn(item){
      if(this.minValue){
        if(Number(this.model) < this.minValue){
          this.model = ''
        }
      }
      item.fn && item.fn(model, object);
    }
  }
}
</script>