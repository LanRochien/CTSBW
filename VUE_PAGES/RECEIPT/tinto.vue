<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Tinto de Verano</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2021/05/31190403/Article-Tinto-de-Verano-Spritz-Recipe.jpg" alt=""></div>
                <div class="section"> <p>Perhaps the Tinto de Verano (literally “summer red wine”) is Spain’s equivalent of a basic spritz. There it’s cut with gaseosa, a lemon-flavored soda, and can be found already mixed and bottled at the grocery store. Simpler than Sangria and lower in alcohol than the country’s other national obsession, the “Gin-Tonic” as they call it, this version freshens up the typical formula with red wine, homemade lemon syrup, and a long pour of soda water for a surprisingly light and poppy Spanish spritz.
Reprinted with permission from Spritz: Italy’s Most Iconic Aperitivo Cocktail, with Recipes by Talia Baiocchi and Leslie Pariseau, copyright © 2016. Published by Ten Speed Press, an imprint of Penguin Random House.</p> </div>
                </div>
            <div class="outer_receipt">
                <div class="inner_receipt">
                    <h4>INGREDIENTS</h4>
                    <div class="star">
                            <div class="starwarp">      
                                <div class="staroverlay"></div>      
                                    <i id="star" v-for="n in 5"></i>
                                </div>
                            </div>
                    <p class="serving">Serving:1</p>
                    <ul class="ingredients_list">
                    <li>
                        3 ounces red wine (full-bodied and dry) 
                    </li>
                    <li>
                        1 ounce lemon syrup (see Editor’s Note) 
                    </li>
                    <li>
                         Soda, to top
                    </li>
                    </ul>
                    <p class="garnish"><span>Garnish: </span>lemon, orange, or other seasonal fruit</p>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Add wine and lemon syrup to a shaker. </li>
                        <li>Add ice and shake gently until chilled. </li>
                        <li>Pour over ice into a tumbler or wine glass. </li>
                        <li>Top with soda and garnish.</li>
                    </ol>
                </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>
    <style>
</style>