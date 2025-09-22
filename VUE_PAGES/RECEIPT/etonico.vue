<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>E Tonico</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/04/10095320/Article2-Italian-Gin-and-Tonic-Cocktail-Recipe.jpg" alt=""></div>
                <div class="section">
                    <p>
                        This bubbly, rose-tinted aperitivo drink from New York’s Maialino (vicino) reads like a cross between a Negroni and a Gin & Tonic. Instead of Campari, beverage director Patrick Smith turns to Mulassano Bitter, a lighter Italian red bitter with a slightly lower ABV, to reinforce the drink’s refreshing profile, alongside Cocchi’s Vermouth di Torino Extra Dry, a newer aromatized wine from the cult-favorite producer. For Maialino, a restaurant with a notable vermouth service, the chance to spotlight an interesting vermouth in a recipe was an exciting one. “I like the fact that the E Tonico is sort of a bridge from the vermouth service to the cocktail menu,” says Smith.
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
                        3/4 ounce gin, preferably New York Distilling Co.’ Dorothy Parker
                    </li>
                    <li>
                        1/2 ounce navy-strength gin, preferably New York Distilling Co. Perry’s Tot 
                    </li>
                    <li>
                        1/2 ounce dry vermouth, preferably Cocchi di Torino Extra Dry 
                    </li>
                    <li>
                        1 dash saline solution (see Editor’s Note)
                    </li>
                    <li>
                         tonic water, preferably Fever-Tree Mediterranean Tonic, to top
                    </li>

                    </ul>
                    <p class="garnish"><span>Garnish: </span>bay leaf</p>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Combine the first five ingredients in a Collins glass and fill with ice.</li>
                        <li>Top with tonic water.</li>
                        <li>Garnish with a bay leaf.</li>
                    </ol>
                </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>