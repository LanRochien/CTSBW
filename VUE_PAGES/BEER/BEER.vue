<template>
        <!-- 顶部悬浮菜单 -->
<div id="top" class="menu">
    <Menu></menu></div>
                <!-- 分割线 -->

<div class="crosslinewarp"><div class="crossline">Beer</div></div>
    <!-- 配方集合容器 -->

<div class="receipes_warp">
        <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/beertini"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2016/07/Thumb-Recipe-Beertini-Red-Beer-North-South-Dakota-Midwest-Beer-Cocktail-Michelada-Recipe.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/beertini">Beertini</a></h2>
            <div class="excerpt">
                <p>In certain pockets of the Midwest, the combination of beer and olives is known as the Beertini, a drink deeply engrained in barroom culture. What the drink lacks in a …</p>
            </div>
        </div>
        <div class="star">
            <div class="starwarp">
                <div class="staroverlay" style="width: 52%;"></div>                  
            <i id="star" v-for="n in 5"></i>
            </div>
        </div>
    </div>
        <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/red-texas-spritz"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2017/06/Thumb-Aperol-Spritz-Recipe-Abigail-Gullo-Red-Texas-Spritz.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/red-texas-spritz">Red Texas Spritz</a></h2>
            <div class="excerpt">
                <p>… Arnold Brewing Company, namely a Berliner Wiesse brewed with raspberry purée for a tart, fruity beer with a distinctly rosy hue. However, any sour beer can be substituted, though Gullo …</p>
            </div>
        </div>
        <div class="star">
            <div class="starwarp">
                <div class="staroverlay" ></div>                  
            <i id="star" v-for="n in 5"></i>
            </div>
        </div>
    </div>
        <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/e-tonico"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/04/10095326/Thumb-Italian-Gin-and-Tonic-Cocktail-Recipe.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/e-tonico">E Tonico</a></h2>
            <div class="excerpt">
                <p>This bubbly, rose-tinted aperitivo drink from New York’s Maialino (vicino) reads like a cross between a Negroni and a Gin & Tonic. Instead of Campari, beverage director Patrick Smith …</p>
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