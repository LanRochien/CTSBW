<!-- 长页面右下角杯子组件，功能为回到顶部 -->
<template>
  <!-- 定义cup形状，使用AdobeAI原创设计 -->
        <div class="cup"  @click="backTop()">
          <!-- 定义波浪层 -->
          <div class="wave" >
            <!-- 绘制cup图形 -->
            <svg id="cup" viewBox="0 0 161 233" xmlns="http://www.w3.org/2000/svg">
              <!-- 裁剪cup路径 -->
              <clipPath id="clipcup">
              <path class="svgcup" d="m160.96,15.25l-.1.72v.03s-.01.03-.01.04c-1.54,5.33-18.46,9.91-42.76,12.26-11.16,1.08-23.87,1.69-37.36,1.69-11.98,0-23.36-.48-33.57-1.35C20.73,26.4,2.07,21.6.6,15.97l-.1-.72C.5,9.41,18.93,4.37,45.67,1.98c10.6-.95,22.49-1.48,35.06-1.48,14.23,0,27.59.68,39.18,1.88,24.5,2.52,41.05,7.34,41.05,12.87Z"/>
              <path class="svgcup" d="m133.9,216.31c0,.59-.12,1.16-.37,1.73-3.09,7.31-25.51,12.97-52.7,12.97s-49.62-5.66-52.71-12.97c-.25-.57-.37-1.14-.37-1.73,0-8.12,23.77-14.7,53.08-14.7h.01c29.31,0,53.06,6.58,53.06,14.7Z"/>
              <path class="svgcup" d="m156.51,105.82c-4.97,42.33-13.45,79.46-22.59,110.49h-.03c0-8.12-23.75-14.7-53.06-14.7h-.01c-29.31,0-53.08,6.58-53.08,14.7-9.14-31.03-17.62-68.16-22.59-110.49C1.31,73.15.25,43.2.7,16.74c1.47,5.63,20.13,10.43,46.56,12.67,10.21.87,21.59,1.35,33.57,1.35,13.49,0,26.2-.61,37.36-1.69,24.3-2.35,41.22-6.93,42.76-12.26,0-.01,0-.03.01-.04.45,26.45-.61,56.39-4.45,89.05Z"/>
            </clipPath>
            </svg>
            </div>
        </div>
</template>
<script setup>

function backTop(){
  // 回到顶部函数
    window.scrollTo({
      // js内置对象
      top:0,
      // 平滑过渡
      behavior:"smooth"
    })

  }

</script>
<style>

.cup{
position: fixed;
right: -20px;
bottom: -60px;
width: 161px;
height: 233px;
transform: scale(0.3);
background-color: rgba(255, 255, 255, 0.5);
overflow: hidden;
clip-path: url(#clipcup);
animation: rot 16s ease  infinite;
z-index: 98;
cursor: pointer;
}
/* 定义波浪css */
 .wave{
  width: 400px;
  height: 400px;
  position: absolute;
  background:radial-gradient(circle,#c83838, #771c9b);
  border-radius: 30%;
  animation: wave 16s linear infinite;
}
 #cup{
  transform: scale(0.3);
 }
 /* 定义波浪动画 */
@keyframes wave{
  0%{
bottom:-500px;
left: -50%;
  }

  37.5%{
transform: rotate(360deg);
bottom: -150px;
left: -50%;

  }
 50%{
transform: rotate(360deg);
bottom: -150px;
left: -50%;

  }

87.5%{
transform: rotate(720deg);
bottom: -500px;
left: -50%;
  }
100%{
transform: rotate(720deg);
bottom: -500px;
left: -50%;
}
}
/* 定义杯子旋转动画 */
@keyframes rot{
39.6%{
  
  transform: rotate(0deg) scale(0.3);
}
50%{
  transform: rotate(180deg) scale(0.3);
}
87.5%{
  transform: rotate(180deg) scale(0.3);
}
100%{
  transform: rotate(360deg) scale(0.3);
}
}
</style>