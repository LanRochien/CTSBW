
<template> 
<!-- 导航栏div -->
 <div class="nav">
    <!-- 使用svg插入logo（AdobeAI设计导出） -->
    <div class="logo">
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
    <!-- 导航栏选项 一级菜单-->
        <ul class="bar" >
            <!-- cocktail 菜单-->
            <li id="cocktail">
                <a id="acocktail" href="#/cocktail_archive"><div class="slide"></div></a>
                <!-- 二级菜单 -->
                <ul class="dropdown" id="cocktailu">
                <li><a href="#/index/cocktail/martini">Freezer Martini</a></li>
                <li><a href="#/index/cocktail/silky">Syrup Silky</a></li>
                </ul>
            </li>
            <!-- spirit菜单 -->
            <li id="spirit">
                <a id="aspirit" href="#/spirit_archive"><div class="slide"></div></a>
                <!-- 二级菜单 -->
                <ul class="dropdown" id="spiritu">
                <li><a href="#/index/spirit/Rhum">Rhum Arrangé Est Arrivé</a></li>
                <li><a href="#/index/spirit/chartreuse">Ibiza's Answer</a></li>
                </ul>
            </li>
            <!-- beer菜单 -->
            <li id="beer">
                <a id="abeer" href="#/beer_archive"><div class="slide"></div></a>
                <!-- 二级菜单 -->
                <ul class="dropdown" id="beeru">
                <li><a href="#/index/beer/iceBeer">Ice Beer, Beyond Bud</a></li>
                <li><a href="#/index/beer/bigBeer"> Craft Beer,Big Beer</a></li>
                </ul>
            </li>
            <!-- wine菜单 -->
            <li  id="wine">
                <a id="awine" href="#/wine_archive"><div class="slide"></div></a>
                <!-- 二级菜单 -->
                <ul class="dropdown" id="wineu">
                <li><a href="#/index/wine/gothPhase">Natural Wine's Goth Phase</a></li>
                <li><a href="#/index/wine/juicy">“Juicy” Is Forever</a></li>
                <li><a href="#/index/wine/unicornWine">To Catch a “Unicorn” Wine</a></li>
                </ul>
            </li>
            <!-- more页面 -->
            <li id="more">
                <a class="more" href="#/index/more"><div class="slide"></div></a>
                
            </li>
        </ul>
        <!-- 定义外链按钮图标，推特，脸书，抖音，和作者邮箱 -->
        <ul class="icon">
            <li><a class="twitter" href="https://twitter.com">
                <svg width="26px" height="23px" viewBox="0 0 27 23" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                     <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                        <path d="M23.1891933,3.63621262 C24.3031385,2.91860465 25.1578833,1.7807309 25.559027,0.425249169 C24.5160533,1.09136213 23.3635365,1.5730897 22.1338767,1.83388704 C21.1526174,0.704318937 19.7501572,0 18.1980396,0 C15.2203188,0 12.807285,2.59966777 12.807285,5.80564784 C12.807285,6.26079734 12.8520279,6.70431894 12.9445996,7.12790698 C8.46413269,6.88538206 4.49126691,4.57641196 1.82983255,1.06146179 C1.36543154,1.92192691 1.10005953,2.91860465 1.10005953,3.98172757 C1.10005953,5.99501661 2.05200446,7.77242525 3.49920761,8.81561462 C2.61514854,8.78571429 1.78354673,8.52159468 1.05531658,8.089701 L1.05531658,8.16112957 C1.05531658,10.9750831 2.91292062,13.3222591 5.38304027,13.8538206 C4.92943929,13.9900332 4.45423825,14.0581395 3.9605229,14.0581395 C3.61337928,14.0581395 3.27394997,14.0232558 2.94686355,13.9551495 C3.63189361,16.2607973 5.62372651,17.9418605 7.98430307,17.986711 C6.13749906,19.5448505 3.81240829,20.4717608 1.28674565,20.4717608 C0.851658994,20.4717608 0.421200916,20.4468439 0,20.3920266 C2.38680519,22.038206 5.22103992,23 8.26664654,23 C18.1872395,23 23.6088513,14.1528239 23.6088513,6.48006645 C23.6088513,6.22757475 23.6057656,5.97674419 23.5949656,5.72923588 C24.6487393,4.910299 25.5651984,3.88704319 26.2857143,2.72259136 C25.3183408,3.18438538 24.2784528,3.49667774 23.1891933,3.63621262 Z" fill="#000000"></path>
                    </g>
                </svg>
            </a></li>
            <li><a class="facebook" href="https://www.facebook.com">
                <svg width="12px" height="23px" viewBox="0 0 12 25" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                        <path d="M7.97967893,25 L2.65880919,25 L2.65880919,12.4984221 L0,12.4984221 L0,8.19079778 L2.65880919,8.19079778 L2.65880919,5.60464529 C2.65880919,2.09069679 4.15931721,0 8.42511685,0 L11.9756147,0 L11.9756147,4.30920222 L9.75655355,4.30920222 C8.09591546,4.30920222 7.98618167,4.91116511 7.98618167,6.03461878 L7.97886608,8.19079778 L12,8.19079778 L11.529364,12.4984221 L7.97886608,12.4984221 L7.97886608,25 L7.97967893,25 Z" id="facebook" fill="#000000"></path>
                    </g>
                </svg>
            </a></li>
            <li><a class="tiktok" href="https://www.tiktok.com">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
                    <g id="icomoon-ignore"></g>
                        <path fill="#000" d="M512 0c-282.782 0-512 229.218-512 512s229.218 512 512 512c282.782 0 512-229.218 512-512s-229.218-512-512-512zM641.885 159.941c0.022 10.652 3.347 164.664 174.401 174.263 0 44.398 0.044 76.603 0.044 118.985-12.949 0.702-112.607-6.137-174.642-58.397l-0.197 231.637c2.362 160.779-122.866 258.604-286.592 224.798-282.283-79.764-188.477-475.27 94.966-432.96 0 127.696 0.076-0.021 0.076 127.696-117.081-16.273-156.267 75.745-125.13 141.644 28.304 59.978 144.893 72.976 185.568-11.645 4.604-16.552 6.89-35.45 6.89-56.652v-459.948z"></path>
                    </svg>
            </a></li>
            <li><a class="email" href="mailto:rochienlan@gmail.com">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z">
                    </path>
                </svg>            
                </a></li>
    </ul>
    </div>

</template>
<script setup>
import{ onMounted} from 'vue'//vue生命周期组件
function downpage(liID,ulID){
    var dli=document.getElementById(liID);//获取liid
    var dul=document.getElementById(ulID);//获取ulid
   
    dli.addEventListener("mouseover",()=>{//鼠标悬停时展示下拉菜单
        dul.classList.toggle("active");
    })
    dli.addEventListener("mouseout",function(){//鼠标移开时关闭下拉菜单
        dul.classList.remove('active');
    })
}//js下拉菜单函数

onMounted(()=>{//在dom挂载完成后执行下拉菜单函数
    // 传入id参数
    downpage('wine','wineu')
    downpage('spirit','spiritu')
    downpage('beer','beeru')
    downpage('cocktail','cocktailu')


})

</script>
<style>

/* 导航栏 */
.nav{
    width: 100%;
    min-width: 900px;
    height:70px;
    box-shadow:0 2px 10px 0px #303132;
    background-color: #ffffff;
    position: fixed;
    z-index: 99;
    animation: fadeIn ease 1.6s 1;
    animation-fill-mode: forwards;
}
/* 导航淡入淡出动画 */
@keyframes fadeIn{
    0%{
        height: 0px;
        opacity: 0;
    }
    100%{
        opacity: 1;
    }
}
/* 一级菜单 */
.bar{
    position: relative;
    display: flex;
    height: 70px;
    width:380px ;
    left: 37%;
    
}
.bar>li{
    float: left;
    position: relative;
    font-size: 15px;
    margin-top: 40px;
    margin-right: 40px;

}
.bar>li>a{
   
    position: inherit;
    display: block;
    width: auto;
    height: 31px; 
    line-height: 40px;
    color: black;
}
#cocktail>a::before{
content: "Cocktail";
}
#spirit>a::before{
content: "Spirit";
}#beer>a::before{
content: "Beer";
}#wine>a::before{
content: "Wine";}
#more>a::before{
    content: 'MORE';}
/* 定义选项hover时滑块动画 */
.slide{
    position: absolute;
    width: 0px;
    height: 8px;
    background: #33cbc8d3;
    opacity: 0.7;
    transition-property: width;
    transition-duration: 0.33s;
    transition-delay: 0s;
    transition-timing-function: ease;
    bottom: 2px;
    
}
.bar li>a:hover .slide
{
    width: 100%;
}
.bar>li>a:hover{
    color: #1d982f;
}
/* 二级菜单 */
.dropdown{
    position: absolute;
    width: fit-content;
    white-space: nowrap;
    border-radius: 2px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
    visibility: hidden;
    opacity: 0;
    transition: 0.3s;
    background-color: rgb(248, 248, 248);
    padding-top: 3px;
    padding-bottom: 3px;

}
.dropdown.active{
    visibility: visible;
    opacity: 1;
}
.dropdown>li>a{
    display: block;
    position: relative;
    width: 100%;
    height: 100%;
    padding: 5px 10px 5px 3px;
    color: #4d4c4c;
    font-family: sans-serif;
    font-size: 12px;
    box-sizing: border-box;
    border-bottom: 1px solid rgb(224, 224, 224);
    z-index: 1;
}
.dropdown>li{
    position: relative;
    width: 100%;
    height: 100%;

}
/* 二级菜单hover滑块 */
.dropdown>li>a:after{
    display: inline-block;
    width: 0%;
    height: 100%;
    content: ' ';
    position: absolute;
    background-color: #74dcc2;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);  
    top: 0;
    left: 0;
    bottom: 0;
    z-index: -1;
    transition: 0.23s ease;

}
.dropdown>li>a:hover:after{
width: 110%;
}
/* logo图案 */
    .logo{
    background-color: white;
    width: 200px;
    height: 66px;
    border: 3px solid #797979;
    box-sizing: content-box;
    position: absolute;
    overflow: visible;
    top: 20px;
    left:3%;
    transition: transform 0.23s ease;
}   
    .logo>a{
        display: block;
        position: relative;
        width: 200px;
        height: 66px;
    }
    .logo svg{
            position: absolute;
            left: 28px;
            top: 11px;
            width: 200px;
    }
    .logo .logoback{
        fill:#00dbdf;
    }
    .logo .ls{
        letter-spacing: -.05em;
    }
	.logo .logoct tspan{
        display: block;
        font-family:'Castellar';
        font-size:52.99px;
    }
	.logo .T{
        letter-spacing: -.11em;
    }
	.logo .by tspan{
        font-family:'AdobeSongStd-Light-GBpc-EUC-H';
        font-size:6px;
        font-weight: 300;
    }
    .logo:hover{
        transform: scale(1.1);
    }
/* icon */
    .icon{
        position: absolute;
        display: flex;
        bottom: 0;
        right: 5%
    }
    .icon>li{
        padding: 0 10px;
    }
    .icon svg{
        width: 10px;
        height: 10px;
    }
    .icon path{
        transition: all 0.19s ease;
    }
    .icon a:hover path{
        fill: #27d1b7;
    }
</style>