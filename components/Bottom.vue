<!-- 定义底部logo组件，因内容容量，仅展示logo图标，如有需要可添加其他信息内容 -->
<template>
    <div class="bottomLine">
        <div class="logobottom">
        <a href="#/index">
        <svg  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 199 81.21">
        <rect class="logoback" x="13" y="28.21" width="186" height="53"/>
    <text class="logoct" transform="translate(0 45.44) scale(.6 1)"><tspan class="ls" x="0" y="0">Cock</tspan>
    <tspan class="T" x="160.03" y="0">T</tspan><tspan class="ls" x="192.46" y="0">ail</tspan></text>
    <text/>
    <text class="by" transform="translate(140.4 71.96)">
    <tspan class="ls"><tspan x="0" y="0">BY LIN </tspan></tspan>
    <tspan class="ls"><tspan x="0" y="7.2">WEB Test ONLY</tspan></tspan></text>
    </svg></a>
    </div>
    </div>
</template>
<style>
/* 底部组件分割线css */
.bottomLine{
    position: relative;
    width: auto;
    height: 120px;
    text-align: center;
    font-size: 12px;
    color: #ccc;
    
 }
.bottomLine::before {
        content: '';
        position: absolute;
        left: 0px;
        top: 50%;
        z-index: 1;
        background-color: #797979;
        width: 35%;
        height: 2px;
    }
 
.bottomLine::after {
        content: '';
        position: absolute;
        right: 0px;
        top: 50%;
        z-index: 1;
        background-color: #797979;
        width: 35%;
        height: 2px;
    }

.logobottom{
    background-color: white;
    width: 200px;
    height: 66px;
    border: 3px solid #797979;
    box-sizing: content-box;
    position: absolute;
    overflow: visible;
    left:50%;
    top: 50%;
    transform: translate(-50%,-50%);
}   
    .logobottom>a{
        display: block;
        position: relative;
        width: 200px;
        height: 66px;
    }
    .logobottom svg{
            position: absolute;
            left: 28px;
            top: 11px;
            width: 200px;
    }
    .logobottom .logoback{
        fill:#00dbdf;
    }
    .logobottom .ls{
        letter-spacing: -.05em;
    }
	.logobottom .logoct tspan{
        display: block;
        font-family:'Castellar';
        font-size:52.99px;
    }
	.logobottom .T{
        letter-spacing: -.11em;
    }
	.logobottom .by tspan{
        font-family:'AdobeSongStd-Light-GBpc-EUC-H';
        font-size:6px;
        font-weight: 300;
    }
 </style>
