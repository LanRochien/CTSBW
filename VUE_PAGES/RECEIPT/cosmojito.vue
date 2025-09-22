<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Cosmojito</h1>
            </div>
            <div class="content">
                <div class="img" ><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2021/05/20090507/Article2-Cosmopolitan-Mojito-Cosmojito-Recipe-Dante-NYC--1000x617.jpg" alt=""></div>
                <div class="section">
                    <p>
                        The concept of the cocktail mash-up shows no sign of slowing. In fact, it’s evolved to the point where two discrete genres—tiki and aperitivo—have formed an entirely new mashup entity: aperitiki. It’s into this category that drinks like the White Negroni Piña Colada and the Zombie Spritz reside. Adding to the growing canon of cocktail mashups, the bar team at Dante NYC has introduced both the Cosmojito and the Cosmo Spritz to the spring lineup. Here, the Cosmo and Mojito join forces to create a fruity, vibrant drink.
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
                        2 ounces orange vodka, preferably Grey Goose L’Orange
                    </li>
                    <li>
                        1/2 ounce Cointreau
                    </li>
                    <li>
                        3/4 ounce lime juice
                    </li>
                    <li>
                        7-8 leaves fresh mint
                    </li>
                    <li>
                        1/2 ounce cranberry syrup (see Editor’s Note)
                    </li>
                    <li>
                        2 ounces cranberry juice 
                    </li>
                    <li>
                         sparkling water, preferably San Pellegrino, to top
                    </li>
                    </ul>
                    <p class="garnish"><span>Garnish: </span>orange wheels, mint sprigs</p>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Combine all ingredients in a spritz glass over ice. </li>
                        <li>Stir to integrate. </li>
                        <li>Garnish with orange wheels and mint sprigs. </li>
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