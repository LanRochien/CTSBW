<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Crystal Visions</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2017/07/Article-St-Germain-Cucumber-Cocktail.jpg" alt=""></div>
                <div class="section">
                    <p>
                        When creating this wine-based aperitif, Lauren Corriveau of New York’s Nitecap was inspired by her ideal white wine: “It’s dry, crisp, vegetal and refreshing. You could drink a bottomless glass, or be in no rush to finish it at all. And obviously, bubbles make everything better.” Alongside Salers and fennel liqueur, the addition of St-Germain brings out the inherent floral elements of the drink.
                    </p>
                </div>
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
                        2 ounces dry white wine, preferably sauvignon blanc
                    </li>
                    <li>
                        3/4 ounce Salers
                    </li>
                    <li>
                        1/2 ounce St-Germain
                    </li>
                    <li>
                        1/4 ounce fennel liqueur, preferably Don Ciccio &amp; Figli
                    </li>
                    <li>
                        1 dash Terra Spice eucalyptus extract 
                    </li>
                    <li>
                        2 dashes citric acid solution (see Editor's Note)
                    </li>
                    <li>
                        1 1/4 ounces sparkling water
                    </li>
                    </ul>
                    <p class="garnish"><span>Garnish: </span>cucumber ribbon</p>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Combine all ingredients in a wine glass over ice.</li>
                        <li>Stir to integrate.</li>
                        <li>Garnish with cucumber ribbon.</li>
                    </ol>
                    </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>