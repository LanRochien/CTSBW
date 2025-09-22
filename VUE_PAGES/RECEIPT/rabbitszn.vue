<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Rabbit Szn</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/05/16170855/Article-Rabbit-Szn-Cocktail-R-and-D-Philadelphia-1000x562.jpg" alt=""></div>
                <div class="section">
                    <p>
                        At R&D in Philadelphia, the most popular cocktail at the moment is “a bright and easy crowd-pleaser,” the Rabbit Szn. A mix of blanco tequila, lime juice and ginger syrup, the bestseller gets topped with club soda and a float of sweet vermouth from Fell to Earth, a local Philadelphia producer. 
                    </p>
                </div>
                </div>
            <div class="outer_receipt">
                <div class="inner_receipt">
                    <h4>INGREDIENTS</h4>
                    <div class="star">
                            <div class="starwarp">      
                                <div class="staroverlay" style="width: 12%;"></div>      
                                    <i id="star" v-for="n in 5"></i>
                                </div>
                            </div>
                    <p class="serving">Serving:1</p>
                    <ul class="ingredients_list">
                        <li>
                        1 1/2 ounce blanco tequila, preferably Teremana 
                    </li>
                    <li>
                        3/4 ounce lime juice
                    </li>
                    <li>
                        3/4 ounce ginger syrup
                    </li>
                    <li>
                        1/2 ounce sweet vermouth, preferably Fell to Earth, to float
                    </li>
                    <li>
                         club soda, to top
                    </li>
                    </ul>
                    <p class="garnish"><span>Garnish: </span>spring of mint</p>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Add the first three ingredients to a shaker and whip-shake with a few ice cubes. </li>
                        <li>Strain into a Collins glass.</li>
                        <li>Top with club soda, add ice, then float sweet vermouth on top. </li>
                        <li>Garnish with a sprig of mint.</li>
                    </ol>
                </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>