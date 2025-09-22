<!-- 首页 -->
<template>
  <!-- 悬浮菜单栏 -->
    <div id="top" class="menu">
    <Menu></menu>
    </div>
    <!-- 一键回到顶部组件 -->
    <Cup></Cup>
    <!-- 轮播图 -->
    <div class="index_Carousel">
    <el-carousel height="460px" :interval="5000" :autoplay="true">
      <!-- 轮播图子件 -->
      <el-carousel-item >
        <a class="aimg" id="img1" href="#/index/cocktail/pandan"></a>
        <div class="overlay">
          <a class="overlayLink" href="#/index/cocktail/pandan"></a>
          <!-- 特点描述 -->
          <div class="feature">
            <h6>Cocktail</h6>
            <h3>Pandan Your Way to a Better Tropical Drink</h3>
            <div class="checkout"><a  href="#/index/cocktail/pandan">Details...</a></div>
          </div>
          </div> 
      </el-carousel-item>
      <el-carousel-item >
        <a class="aimg" id="img2" href="#/index/bardirectory/top50"></a>
        <div class="overlay">
          <a class="overlayLink" href="#/index/bardirectory/top50"></a>
          <div class="feature">
            <h6>bardirectory</h6>
            <h3>North America's 50 Best Bars 2023</h3>
            <div class="checkout"><a  href="#/index/bardirectory/top50">Details...</a></div>
          </div>
          </div>
         </el-carousel-item>
      <el-carousel-item >
        <a class="aimg" id="img3" href="#/index/bardirectory/party"></a>
        <div class="overlay">
          <a class="overlayLink" href="#/index/bardirectory/party"></a>
          <div class="feature">
            <h6>bardirectory</h6>
            <h3>The Holiday PAR-TAY You've All Been Waiting For</h3>
            <div class="checkout"><a  href="#/index/bardirectory/party">Details...</a></div>
          </div>
          </div>
      </el-carousel-item>
      <el-carousel-item >
        <a class="aimg" id="img4" href="#/index/beer/iceBeer"></a>
        <div class="overlay">
          <a class="overlayLink" href="#/index/beer/iceBeer"></a>
          <div class="feature">
            <h6>Beer</h6>
            <h3>Ice Beer, Beyond Bud</h3>
            <div class="checkout"><a  href="#/index/beer/iceBeer">Details...</a></div>
          </div>
          </div> 
      </el-carousel-item>
      <el-carousel-item >
        <a class="aimg" id="img5" href="#/index/spirit/Rhum"></a>
        <div class="overlay">
          <a class="overlayLink" href="#/index/spirit/Rhum"></a>
          <div class="feature">
            <h6>Spirit</h6>
            <h3>Rhum Arrangé Est Arrivé</h3>
            <div class="checkout"><a  href="#/index/spirit/Rhum">Details...</a></div>
          </div>
          </div> 
      </el-carousel-item>
    </el-carousel>
    </div>
    <!-- 轮播图结束 -->
    <!-- 图文混排 -->
    <!-- 使用grid布局 -->
    <div class="artical-grid">
      <!-- 展示content1内布局细节 -->
      <div class="content1">
        <a class='gridimg' href="#/index/cocktail/silky"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2022/09/14141915/Article-lactic-syrup.jpg" alt=""></a>
        <div class="textarea">
          <a href="#/cocktail_archive" class="post">Cocktail</a>
          <h3>Make Your Simple Syrup Silky</h3>
          <p>To add a textural boost to highballs, sours and more, mix lactic acid into any sweetener.</p>
          <a class="detail" href="#/index/cocktail/silky">see more...</a>
        </div>
      </div>
      <div class="content2">
        <a class="gridimg" href="#/index/spirit/chartreuse"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2022/07/06035326/Article-hierbas-ibicencas-Ibiza-Answer-to-Chartreuse.jpg" alt=""></a>
        <div class="textarea">
          <a class="post" href="#/spirit_archive">Spirit</a>
          <h3>Ibiza's Answer to Chartreuse</h3>
          <p >Meet <i>hierbas ibicencas</i>, the geographically protected herbal liqueur made in homes and distilleries across the Spanish island.
			    </p>
          <a class="detail" href="#/index/spirit/chartreuse">see more...</a>
        </div></div>
      <div class="content3">
        <a class="gridimgbottom" href="#/index/cocktail/martini"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/04/24084253/Article2-Freezer-Martini-Cocktail-Recipe.jpg" alt=""></a>
        <div class="textarea">
          <a class="post" href="#/cocktail_archive">Cocktail</a>
          <h3>The Freezer Martini Wasn't Born Yesterday</h3>
          <p>Despite being a symbol of the modern cocktail zeitgeist, the ice-cold preparation is nearly as old as the freezer itself.Today's Martini zeitgeist, however, centers on the savagely cold “freezer Martini”—that is, a Martini pre-mixed to optimal dilution, then bottled and plunged into subzero temps for a lush, velvety texture. </p>
          <a class="detail" href="#/index/cocktail/martini">see more...</a>
          </div>
        </div>
     </div>  
        <div class="cupback"></div>

      

    <bottom></bottom>
</template>
<script setup>
// 引入vue生命周期组件
import { onMounted } from 'vue';
// 轮播图hover效果
// 定义轮播图片数目
const imgnum=5
function imghover(laylink,aimg){
  // 为每个轮播图片添加事件监听器，事件为mouseover和mouseout
  for(let i=0;i<imgnum;i++){
    laylink[i].addEventListener("mouseover",()=>{
      // 鼠标移入为该节点添加active类，classList为html原生属性
      aimg[i].classList.toggle('active')
    })
    laylink[i].addEventListener("mouseout",()=>{
      // 鼠标移出为该节点移除active类
      aimg[i].classList.remove('active')
    })
  }
}
// onmounted在dom节点生成完毕，vue渲染页面之前，获取轮播图元素
onMounted(()=>{
  var laylink=document.getElementsByClassName('overlayLink')
  var aimg=document.getElementsByClassName('aimg')
  imghover(laylink,aimg)
})
// 轮播图hover效果结束
</script>
<style>
/* 菜单样式 */
.menu{
    height: 70px;
    width: 100%;
}
/* 轮播图css */
.index_Carousel{
  position: relative;
  height: 460px;
  width: 100%;
}
.index_Carousel .aimg{
  position: absolute;
  display: block;
  width: 80%;
  height: 100%;
  background-size: 100% 100%;
  background-position: center;
  transition: all 0.3s 0s ease;
  }
.index_Carousel .aimg.active{
  background-size: 110% 110%;
}
#img1{
  background-image: url('https://assets-prd.punchdrink.com/wp-content/uploads/2022/11/28174610/Article-Salt-Rim-Cocktail.jpg');
  background-repeat: no-repeat;
}
#img2{
  background-image: url('https://assets-prd.punchdrink.com/wp-content/uploads/2023/02/19183829/Article-Amaro-Cocktail-Recipe.jpg');
  background-repeat: no-repeat;
}
#img3{
  background-image: url('https://assets-prd.punchdrink.com/wp-content/uploads/2023/03/07105637/article-tiny-ice-trend.jpg');
  background-repeat: no-repeat;
}
#img4{
  background-image: url('https://assets-prd.punchdrink.com/wp-content/uploads/2021/04/23142438/Article-Ice-Beer-Beyond-Bud.jpg');
  background-repeat: no-repeat;
}
#img5{
  background-image: url('https://assets-prd.punchdrink.com/wp-content/uploads/2022/10/31171200/Article-Rhum-Arrange.jpg');
  background-repeat: no-repeat;
}
/* 轮播图片渐变遮罩 */
.index_Carousel .overlay{
    position: relative;
    width: 100%;
    height: 100%;
    background:linear-gradient(to right,rgba(0,0,0,0) 50%,rgba(0,0,0,1)80%);
}
.index_Carousel .overlayLink{
  position: absolute;
  display: block;
  width: 100%;
  height: 100%;
}
/* 轮播遮罩上特点介绍 */
.feature{
  display: block;
  position: absolute;
  height:120px;
  width: 250px;
  top: 50%;
  right:10px;
  transform: translate(0,-50%);
  color: #fff;
}
.feature h3{
  width: 100%;
  text-align: center;
  font-size: medium;
}
.feature h6{
  font-size: 12px;
  transform: scale(0.65);
  text-align: center;
  margin-top: 10%;
  margin-bottom: 3px;
}
.feature .checkout{
  margin-top: 5px;
  text-align: center;
}
.feature .checkout>a{
  display: inline-block;
  color: #fff;
  font-weight: bolder;
  font-size: small;
  transform: scale(0.5);
}
/* 轮播图css结束  */
/* grid布局图文混排 */
.artical-grid{
  width: auto;
  height: auto;
  margin: 20px 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: repeat(2,auto);
  /* 定义grid布局区域 */
  grid-template-areas: "content1 content2"
                       "content3 content3";
  gap: 20px 20px;
}
/* 为内容分配grid布局区域 */
.artical-grid>.content1{
  position: relative;
  grid-area: content1;
}
.artical-grid>.content2{
  position: relative;
  grid-area: content2;

}
.artical-grid>.content3{
  position: relative;
  grid-area: content3;

}
.artical-grid img{
  width: 100%;
  transition: all 0.22s ease;
}
.artical-grid img:hover{
  transform: scale(1.1);
}
.artical-grid .gridimg{
  width: 100%;
  height: 230px;
  display: block;
  line-height: 0;
  overflow: hidden;
}
.artical-grid .textarea{
  background-color: rgb(253, 253, 253);
  box-shadow: 30px 20px   rgb(17, 209, 183);
  width: 90%;
  height: 150px;
  text-align: center;
  position: relative;
  top: -5%;
  margin-left: 5%;
}
.artical-grid .gridimgbottom{
  width: 100%;
  height: 430px;
  display: block;
  line-height: 0;
  overflow: hidden;
}
/* 文字区域上方小方块 */
.artical-grid .textarea>.post{
  display: inline-block;
  position: relative;
  background-color: #fff;
  top: -10%;
  margin-bottom: 5px;
  padding: 5px;
  border: 2px solid #29dbdf;
  font-size: 10px;
  letter-spacing: 2px;
  color: #266c00;
}
.artical-grid .textarea p{
  width: 100%;
  margin-top: 20px;
  font-size: 12px;
  transform: scale(0.83);
  color: #858585;
}
.artical-grid .textarea>.detail{
  display: inline-block;
  margin-top: 8px;
  font-size: 13px;
  color: #858585;

}
/* 首页底部大图 */
.cupback{
width: 100%;
height: 460px;
background-image: url(https://media-s3-us-east-1.ceros.com/popsugar/images/2023/04/11/876dbc7662e8b66535c24e86f1c9cd09/margs-header-4.gif);
background-position: center;
background-size: 100% 100%;
margin-bottom: 20px;
transition: all 0.33s ease;
}
.cupback:hover{
  background-size: 105% 105%;
}



</style>
