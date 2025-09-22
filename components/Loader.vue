<!-- 首次加载页面时loader过长动画 -->

<template>
<div class="loader">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
</div>

</template>
<script setup>
import {onMounted} from 'vue'
import {onUnmounted} from 'vue'
import { useRouter } from "vue-router";
const router=useRouter();
var timer;
let r=Math.random()*4000+1000//设置随机时间后加载完成
onMounted(()=>{//路由跳转
     timer=setTimeout(() => {
        router.push('/index')
    }, r);
})
onUnmounted(()=>{//清除背景样式
    document.querySelector('body').removeAttribute('style')
    clearTimeout(timer);//销毁定时器
})
</script>
<style scoped>
/* 定义loader动画 */
.loader{
    position:absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%,-50%) rotate(45deg);
    width: 150px;
    height: 150px;
    border: 10px;
    border: 10px solid #fff;
    box-shadow: 0 2px 8px rgba(255, 255, 255, 0.5);
}
.loader span{
    width: 50px;
    height: 50px;
    background: #fff;
    display: block;
    float: left;
    animation: loaderanimate 2.2s linear infinite;
    border: 1px solid #d2d2d2;
    box-sizing: border-box;
}
.loader span:nth-child(3){
    animation-delay: .8s;

}
.loader span:nth-child(2),
.loader span:nth-child(6){
    animation-delay: .6s;
}
.loader span:nth-child(1),
.loader span:nth-child(5),
.loader span:nth-child(9){
    animation-delay: .4s;
}
.loader span:nth-child(4),
.loader span:nth-child(8){
    animation-delay: .2s;
}
.loader span:nth-child(7){
    animation-delay: 0s;
}
@keyframes loaderanimate{
    0%{
        transform: scale(1);
    }
    30%{
        transform: scale(0);
    }
    50%{
        transform: scale(0);
    }
    75%{
        transform: scale(1);
    }
    100%{
        transform: scale(1);
    }
}
</style>