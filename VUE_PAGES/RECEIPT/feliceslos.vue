<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Felices Los 4</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2022/07/15130321/Article-Michael-Aredes-Cocteleria-Cocktail-2-Recipe.jpg" alt=""></div>
                <div class="section">
                    <p>
                        Named after a song by Colombian singer Maluma, this spirit-forward mixture combines bourbon, aged rum, Pedro Ximénez sherry and a splash of peated whisky. Despite its spirituous construction, Michael Aredes describes the drink as “crushable and delicious.”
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
                        1 ounce bourbon, preferably Elijah Craig
                    </li>
                    <li>
                        1 ounce rum, preferably Santa Teresa 1796 
                    </li>
                    <li>
                        1/2 ounce Pedro Ximénez sherry, preferably Lustau
                    </li>
                    <li>
                        1 scant bar spoon Scotch whisky, preferably Laphroaig 10 Year
                    </li>
                    <li>
                        4 drops Bittermens ‘Elemakule Tiki bitters
                    </li>
                    </ul>
                    <p class="garnish"><span>Garnish: </span>banana leaf, orange twist</p>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Insert a banana leaf into the glass and trim so that it is flush with the rim. </li>
                        <li>Combine all ingredients in a mixing glass and stir until chilled. </li>
                        <li>Strain over a large cube into a rocks glass. </li>
                        <li>Express the orange peel over the drink, then insert into the glass. </li>
                </ol>
                </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>