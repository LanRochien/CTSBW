<template>
    <!-- 顶部悬浮菜单 -->
    <div id="top" class="menu">
    <Menu></menu></div>
        <!-- 分割线 -->
<div class="crosslinewarp"><div class="crossline">Wine</div></div>
<div class="receipes_warp">
    <!-- 配方集合容器 -->
        <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/agricole-rhum-punch-with-red-wine"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2022/09/05173621/Thumb-Agricole-Red-Wine-Punch-Cocktail-Recipe-Bar-Agricole-SF.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/agricole-rhum-punch-with-red-wine">
            Agricole Rhum Punch with Red 
            </a></h2>
            <div class="excerpt">
                <p>At the recently reopened Bar Agricole in San Francisco, the Agricole Rhum Punch with Red Wine is a riff on Charles Baker’s Obispo de Cuba, which is usually made …</p>
            </div>
        </div>
        <!-- 推荐指数，星星 -->
        <div class="star">
            <div class="starwarp">
                <div class="staroverlay"></div>                  
            <i id="star" v-for="n in 5"></i>
            </div>
        </div> 
        </div>
            <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/tinto-de-verano"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2021/05/31190409/Thumb-Tinto-de-Verano-Spritz-Recipe.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/tinto-de-verano">
            Tinto de Verano
            </a></h2>
            <div class="excerpt">
                <p>Perhaps the Tinto de Verano (literally “summer red wine”) is Spain’s equivalent of a basic spritz. There it’s cut with gaseosa, a lemon-flavored soda, and can be ...</p>
            </div>
        </div>
        <div class="star">
            <div class="starwarp">
                <div class="staroverlay"></div>                  
            <i id="star" v-for="n in 5"></i>
            </div>
        </div>
        </div>
            <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/crystal-visions"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2017/07/Thumb-St-Germain-Cucumber-Cocktail.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/crystal-visions">
            Crystal Visions
            </a></h2>
            <div class="excerpt">
                <p>When creating this wine-based aperitif, Lauren Corriveau of New York's Nitecap was inspired by her ideal white wine: "It's dry, crisp, vegetal and refreshing. You could drink …</p>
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
// 引入相关css表
import  '/CSS/receipt_archive.css'
</script>