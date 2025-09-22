<template>
    <!-- 顶部悬浮菜单 -->
    <div class="menu">
    <Menu ></menu></div>
        <!-- 分割线 -->
    <div class="crosslinewarp"><div class="crossline">MORE</div></div>
    <!-- grid布局图文混排 -->
<div class="content-grid">
<div class="image1">
    <a href="#/index/wine/gothPhase" class="gridimga">
    <img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/05/01212726/Article-Natural-Wine-Glou-Glou-Goth-Phase-1200x675.jpg" alt="">
</a>
</div>
<div class="content1">
    <div class="textarearight">
        <a class="post" href="#/wine_archive">Wine</a>
        <h3>You Can Call It Natural Wine's Goth Phase</h3>
        <p>The movement is no longer content to just play the hits.</p>
    </div>
</div>
<div class="content2">
    <div class="textarealeft">
        <a class="post" href="#/wine_archive">Wine</a>
        <h3>The “Juice” Has Gone Bad,&nbsp; But “Juicy” Is Forever</h3>
        <p>The two wine terms are separated by more than just a single letter.</p>
    </div>
</div>
<div class="image2">
    <a href="#/index/wine/juicy" class="gridimga">
    <img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/04/19072646/Article-Juicy-Wine.jpg" alt="">
</a>
</div>
<div class="image3">
    <a href="#/index/wine/unicornWine" class="gridimga">
        <img src="https://assets-prd.punchdrink.com/wp-content/uploads/2021/12/05164615/Article-Unicorn-Wine.jpg" alt="">
    </a>
</div>
<div class="content3">
    <div class="textarearight">
        <a class="post" href="#/wine_archive">Wine</a>
        <h3>To Catch a “Unicorn” Wine</h3>
        <p>The term emerged in the mid-2010s as sommelier shorthand for a faddish rarity.<br> Is it a dying breed?</p>
    </div>
</div>
<div class="content">
    <div class="textarealeft">
        <a class="post" href="#/beer_archive">Beer</a>
        <h3>When Craft Beer Became Big Beer</h3>
        <p>In the final installment of a three-part series, Aaron Goldfarb examines the 2010s, when rarity was king and the meaning of “craft” was called into question.</p>
    </div>
</div>
<div class="image4">
    <a href="#/index/beer/bigBeer" class="gridimga">
        <img src="https://assets-prd.punchdrink.com/wp-content/uploads/2021/10/20211144/Article-NFT-Cryptocurrency-Blockbar.jpg" alt="">
    </a>
</div>
</div>
    <bottom></bottom>
</template>
<style>
.menu{
    height: 70px;
    width: 100%;
}
/* 分割线样式 */
.crosslinewarp{
    position: relative;
    margin-top: 50px;
    height: 30px;
    line-height: 40px;
}
/* 画分割线 */
.crosslinewarp::before{
    content: '';
        position: absolute;
        left: 0px;
        top: 19px;
        background-color: #37bad1;
        width: 10%;
        height: 3px;
}
.crosslinewarp::after{
    content: '';
        position: absolute;
        right: 0px;
        top: 19px;
        background-color: #37bad1;
        width: 80%;
        height: 3px;
}
.crossline{
    position: relative;
    color: #37bad1;
    width: fit-content;
    left: 15%;
    transform: translate(-50%,0);
}
/* grid布局进行图文混排，定义grid区域 */
.content-grid{
    margin: 20px 20px;
    display: grid;
    width: auto;
    height: auto;
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: repeat(4,330px);
    grid-template-areas: "image1 image1 content1"
                        "content2 image2 image2"
                        "image3 image3 content3"
                        "content4 image4 image4";
    gap: 30px 0px;
}
.image1{
    grid-area: image1;
}
.image2{
    grid-area: image2;
}
.image3{
    grid-area: image3;
}
.image4{
    grid-area: image4;
}
/* 分配grid区域 */
.content1{grid-area: content1;}
.content2{grid-area: content2;}
.content3{grid-area: content3;}
.content4{grid-area: content4;}
.content-grid .gridimga{
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
}
.content-grid img{
    position: relative;
    width: 100%;
    height: 100%;
    z-index: 0;
    transition: all 0.22s ease;
}
.content-grid img:hover{
    transform: scale(1.1);
}
/* 文字在右侧时文字区域样式 */
.content-grid .textarearight{
background-color: rgb(253, 253, 253);
  box-shadow:0 2px 5px  rgba(0, 0, 0, 0.5), 30px 20px   rgb(17, 209, 183),
  30px -20px   rgb(17, 209, 183);
  width: 100%;
  height: 180px;
  text-align: center;
  position: relative;
  top: 50%;
  left: -30px;
  transform: translate(0 ,-50%);
}
/* 文字左侧时文字区域样式 */
.content-grid .textarealeft{
background-color: rgb(253, 253, 253);
  box-shadow:0 2px 5px  rgba(0, 0, 0, 0.5), -30px 20px   rgb(17, 209, 183),-30px -20px   rgb(17, 209, 183);
  width: 100%;
  height: 180px;
  text-align: center;
  position: relative;
  top: 50%;
  left: 30px;
  transform: translate(0 ,-50%);
  z-index: 1;
}
/* post按钮样式 */
.content-grid .post{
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
/* 文字区域题目，摘要等样式 */
.content-grid h3{
    margin: 3px 3px;
}
.content-grid p{
  margin: 30px 0px;
  font-size: 12px;
  transform: scale(0.83);
  color: #858585;
}
</style>