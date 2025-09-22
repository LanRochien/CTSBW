<template>
    <!-- 成员介绍页面 -->
<ul class="warp">
<li><div class="introconten">
    <img src="/images/lpj.jpeg" alt="">
    <h5 class="name">罗培嘉</h5>
    <p class="number">2021015936</p>
    <p class="class">计算机类21-2班</p>
    <p class="intro">水流而不盈，行险而不失其信</p>
</div></li>
<li><div class="introconten">
    <img src="/images/lh.jpg" alt="">
    <h5 class="name">吕灏</h5>
    <p class="number">2021015904</p>
    <p class="class">计算机类21-1班</p>
    <p class="intro">使沙漠显得美丽的，是它在什么地方藏着一口水井</p>
</div></li>
<li><div class="introconten">
    <img src="/images/lcl.jpg" alt="">
    <h5 class="name">柳成林</h5>
    <p class="number">2021015347</p>
    <p class="class">计算机类21-1班</p>
    <p class="intro">温柔的金色彗星</p>
</div></li>
<li><div class="introconten">
    <img src="/images/bxw.jpg" alt="">
    <h5 class="name">边鑫玮</h5>
    <p class="number">2021015268</p>
    <p class="class">计算机类21-2班</p>
    <p class="intro">假若阴云中缺少一枚太阳，还请掬一捧河面的粼光。</p>
</div></li>
<li>
<div class="introconten">
    <img src="/images/zyc.jpg" alt="">
    <h5 class="name">赵宇辰</h5>
    <p class="number">2021015890</p>
    <p class="class">计算机类21-2班</p>
    <p class="intro">在这个真实的太过分的世界里，每个人都需要仰望星空</p>
</div>
</li>
</ul>
<div class="button">
<a href="#/loader" class="toINDEX">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    Link Start
    </a></div>
</template>
<script setup>
import {onMounted} from 'vue'
onMounted(()=>{//添加北京样式
    document.querySelector('body').setAttribute('style','background-color:#262626')
})

</script>
<style>
.warp{
    /* 简介容器 */
    width: 100%;
    margin: 0 auto;
    display: flex;
    white-space: nowrap;
    position: absolute;
    top: 50%;
    transform: translate(0%,-50%);
    overflow: hidden;
}
.warp>li{
    width: 160px;
    color: #fff;
    float: left;
    padding: 45px;
    line-height: 2;
}
/* 左侧成员进入动画 */
.warp>li:nth-child(1) img,
.warp>li:nth-child(2) img,
.warp>li:nth-child(1) img+h5,
.warp>li:nth-child(2) img+h5{
    animation: slide-left 1.5s ease;
}
/* 右侧成员进入动画 */
.warp>li:nth-child(4) img,
.warp>li:nth-child(5) img,
.warp>li:nth-child(4) img+h5,
.warp>li:nth-child(5) img+h5{
    animation: slide-right 1.5s ease;
}
/* 中间成员进入动画 */
.warp>li:nth-child(3) img,
.warp>li:nth-child(3) img+h5{
    animation: fade-in 1.5s ease;
}
/* 介绍文字淡入动画 */
.warp>li h5~p{
    animation: slide-bottom 1.5s ease;
}
/* 成员简介内容块 */
.introconten{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
.introconten>img{
    width: 100px;
    height: auto;
    clip-path: circle();
}
.introconten>.name{
    font-weight: bold;
    font-family: sans-serif;
    font-size: 18px;
}
.introconten>.number{
    font-weight: 400;
    font-size: 16px;
    font-family:sans-serif ;
}
.introconten>.class{
    font-weight: 400;
    font-size: 13px;
}
.introconten>.intro{
    margin-top: 20px;
    font-size: 12px;
    line-height: 1.5;
    white-space: normal;
    zoom: 0.7;
    color: #858585;
}
/* 底部按钮盒子，用于定位 */
.button{
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translate(-50%,0);
}
/* 按钮样式 */
.toINDEX{
    position: relative;
    display: inline-block;
    padding: 15px 26px;
    color: #03e9f4;
    font-weight: bolder;
    letter-spacing: 2px;
    transition: 0.5s;
    overflow: hidden;

}
.toINDEX:hover{
    background-color: #03e9f4;
    color: #262626;
    box-shadow: 0 0 5px #03e9f4,
                0 0 15px #03e9f4,
                0 0 750px #03e9f4;
}
.toINDEX span{
    position: absolute;
    display: block;
}
/* 按钮顶部光点定义 */
.toINDEX span:nth-child(1){
    top: 0;
    left: -100%;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg,transparent,#03e9f4);
    animation: topline 1s linear  infinite;
}
/* 按钮右侧光点定义 */
.toINDEX span:nth-child(2){
    top: -100%;
    right: 0;
    width: 2px;
    height: 100%;
    background: linear-gradient(180deg,transparent,#03e9f4);
    animation: rightline 1s linear 0.25s infinite;
    
}
/* 按钮底部光点定义 */
.toINDEX span:nth-child(3){
    bottom: 0;
    right: -100%;
    width: 100%;
    height: 2px;
    background: linear-gradient(270deg,transparent,#03e9f4);
    animation: bottomline 1s linear .5s infinite;
}
/* 按钮左侧光点定义 */
.toINDEX span:nth-child(4){
    bottom: -100%;
    left: 0;
    width: 2px;
    height: 100%;
    background: linear-gradient(360deg,transparent,#03e9f4);
    animation: leftline 1s linear .75s infinite;
}
@keyframes slide-left{
    0%{
        transform: translateX(-200%);
    }
    100%{
        transform: translateX(0%);
    }
}
@keyframes slide-right{
    0%{
        transform: translateX(200%);
    }
    100%{
        transform: translateX(0%);
    }
}
@keyframes fade-in{
    0%{
        opacity: 0;
    }
    100%{
        opacity: 1;
    }
}
@keyframes slide-bottom{
    0%{
        transform: translateY(400%);
    }
    100%{
        transform: translateY(0%);
    }
}
@keyframes topline{
    0%{
        left: -100%;
    }
    50%,100%{
        left: 100%;
    }
}
@keyframes rightline{
    0%{
        top: -100%;
    }
    50%,100%{
        top:100%;
    }
}
@keyframes bottomline{
    0%{
        right: -100%;
    }
    50%,100%{
        right: 100%;
    }
}
@keyframes leftline{
    0%{
        bottom: -100%;
    }
    50%,100%{
        bottom:100%;
    }
}
</style>