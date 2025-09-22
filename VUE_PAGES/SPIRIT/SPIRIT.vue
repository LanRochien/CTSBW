<template>
        <!-- 顶部悬浮菜单 -->
    <div id="top" class="menu">
    <Menu></menu></div>
            <!-- 分割线 -->
<div class="crosslinewarp"><div class="crossline">Spirit</div></div>
<div class="receipes_warp">
        <!-- 配方集合容器 -->
<div class="receipt">
    <!-- 配方页面入口 -->
        <div class="imgpart"><a href="#/receipes/cosmojito"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2021/05/19195540/Thumb-Cosmopolitan-Mojito-Cosmojito-Recipe-Dante-NYC.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/cosmojito">
            Cosmojito
            </a></h2>
            <div class="excerpt">
                <p>The concept of the cocktail mash-up shows no sign of slowing. In fact, it’s evolved to the point where two discrete genres—tiki and aperitivo—have formed an …</p>
            </div>
        </div>
        <!-- 推荐指数 星星 -->
        <div class="star">
            <div class="starwarp">
                <div class="staroverlay" style="width: 12%;"></div>                  
            <i id="star" v-for="n in 5"></i>
            </div>
        </div>
    </div>
        <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/two-dylans"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2022/09/29144555/Thumb-Lobby-Bar-NYC-Camerons-Kick-Cocktail-Recipe.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/two-dylans">
            Two Dylans
            </a></h2>
            <div class="excerpt">
                <p>Brian Evans knew he wanted to have a Whiskey Sour variation on the menu at the new Lobby Bar in the Hotel Chelsea. He looked to the Cameron’s Kick …</p>
            </div>
        </div>
        <div class="star">
            <div class="starwarp">
                <div class="staroverlay" style="width: 40%;"></div>      
            <i id="star" v-for="n in 5"></i>
            </div>
        </div>
    </div>
        <!-- 配方页面入口 -->

    <div class="receipt">
        <div class="imgpart"><a href="#/receipes/felices-los-4"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2022/07/15130338/Thumb-Michael-Aredes-Cocteleria-Cocktail-2-Recipe.jpg" alt=""></a></div>        
        <div class="content_part">
            <h2 class="header"><a href="#/receipes/felices-los-4">Felices Los 4</a></h2>
            <div class="excerpt">
                <p>Named after a song by Colombian singer Maluma, this spirit-forward mixture combines bourbon, aged rum, Pedro Ximénez sherry and a splash of peated whisky. Despite its spirituous construction, Michael …</p>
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
import  '/CSS/receipt_archive.css'
</script>