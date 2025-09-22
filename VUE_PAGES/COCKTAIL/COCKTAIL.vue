<template>
        <!-- 顶部悬浮菜单 -->

    <div id="top" class="menu">
    <Menu></menu>
    </div>
            <!-- 分割线 -->

    <div class="crosslinewarp"><div class="crossline">Cocktail</div></div>
        <!-- 配方集合容器 -->

<div class="receipes_warp">
        <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/bright-side"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/05/16170904/Thumb-Brightside-Cocktial-Oregon-Voysey-Cocktail-Bar.jpg" alt=""></a></div>
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/bright-side">
                Bright Side
          </a></h2>
            <div class="excerpt">
                <p>
                    Pisco is also the star of Portland, Oregon’s bestselling drink, the Bright Side. The refreshing drink features tropical staples like rum, pineapple juice and mango purée, but it also …
                </p>
            </div>
        </div>
        <div class="star">
            <div class="starwarp">      
                <div class="staroverlay" style="width: 20%;"></div>      
            <i id="star" v-for="n in 5"></i>
            </div>
        </div>
    </div>
        <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/rabbit-szn"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/05/16170853/Thumb-Rabbit-Szn-Cocktail-R-and-D-Philadelphia.jpg" alt=""></a></div>
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/rabbit-szn">
                 Rabbit Szn
            </a>
            </h2>
            <div class="excerpt">
                <p>At R&D in Philadelphia, the most popular cocktail at the moment is “a bright and easy crowd-pleaser,” the Rabbit Szn. A mix of blanco tequila, lime juice and …</p>
            </div>
        </div>
        <div class="star">
            <div class="starwarp">      
                <div class="staroverlay" style="width: 12%;"></div>       
            <i id="star" v-for="n in 5"></i>
            </div>
        </div>
    </div>
        <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/whiskey-ginger"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/03/23182022/Thumb-Whiskey-Ginger-Three-Sheets-London.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/whiskey-ginger">
            Whiskey Ginger
            </a></h2>
            <div class="excerpt">
                <p>This is not your mom’s whiskey and ginger ale. At Three Sheets, one of London’s top cocktail bars, the team has reimagined this simple, long-standing highball as …</p>
            </div>
        </div>
        <div class="star">
            <div class="starwarp">
                <div class="staroverlay"></div>                
            <i id="star" v-for="n in 5"></i>
            </div>
        </div>
    </div>
    
</div>
<bottom></bottom>
</template>
<script setup>
// 引入对应css样式表
import  '/CSS/receipt_archive.css'
</script>