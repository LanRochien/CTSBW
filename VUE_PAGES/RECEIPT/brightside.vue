<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Bright Side</h1>
            </div>
            <div class="content">
               <div class="img"> <img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/05/16170901/Article-Bright-Side-Cocktial-Oregon-Voysey-Cocktail-Bar.jpg" alt=""></div>
                <div class="section">
                    <p>Pisco is also the star of Portland, Oregon’s bestselling drink, the Bright Side. The refreshing drink features tropical staples like rum, pineapple juice and mango purée, but it also gets the surprising addition of turmeric syrup, which the bar makes by combining fresh-squeezed turmeric juice, water and cane sugar.</p>
                </div>
            </div>
            <div class="outer_receipt">
                <div class="inner_receipt">
                    <h4>INGREDIENTS</h4>
                    <div class="star">
                        <div class="starwarp">      
                            <div class="staroverlay" style="width: 20%;"></div>      
                                <i id="star" v-for="n in 5"></i>
                            </div>
                        </div>
                    <p class="serving">Serving:1</p>
                    <ul class="ingredients_list">
                    <li>
                        1 ounce pisco, preferably Capurro 
                    </li>
                                        
                    <li>
                        1 ounce rum, preferably Plantation 3 Stars 
                    </li>
                    
                    <li>
                        3/4 ounce lemon juice
                    </li>
                   
                    <li>
                        3/4 ounce turmeric syrup (1 part fresh turmeric juice, 1 part filtered water, 2 parts cane sugar)
                    </li>
                   
                    <li>
                        1/2 ounce pineapple juice
                    </li>
                    
                    <li>
                        1/2 ounce mango puree, such as Boiron or Perfect Puree
                    </li>
                            </ul>
                    <p class="garnish"><span>Garnish: </span>pineapple frond, pineapple slice, cocktail umbrella (optional)</p>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Add all ingredients to a shaker and short-shake with a few large ice cubes.</li>
                        <li>Strain over cobbled ice into a tall glass.</li>
                        <li>Garnish with a pineapple frond and slice, and an optional cocktail umbrella.</li>
                    </ol>
                </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>