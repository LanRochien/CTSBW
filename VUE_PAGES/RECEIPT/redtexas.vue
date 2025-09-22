<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Red Texas Spritz</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2017/06/Article-Aperol-Spritz-Recipe-Abigail-Gullo-Red-Texas-Spritz.jpg" alt=""></div>
                <div class="section">
                    <p>In riffing on the classic Aperol Spritz, New Orleans’ Abigail Gullo likes to infuse the Italian bitter liqueur with the likes of fruit and herbs—here, lemongrass and blackberry, which lend an extra dose of botanical complexity.The drink takes its name from a beer made by Houston’s Saint Arnold Brewing Company, namely a Berliner Wiesse brewed with raspberry purée for a tart, fruity beer with a distinctly rosy hue. However, any sour beer can be substituted, though Gullo prefers those made with fruit.</p>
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
                        2 ounces lemongrass- and blackberry-infused Aperol (see Editor's Note)
                    </li>
                    <li>
                        3 ounces  raspberry-flavored beer, preferably Saint Arnold Raspberry AF
                    </li>
                    <li>
                        3 ounces coconut sparkling water, preferably LaCroix
                    </li>

                    </ul>
                    <p class="garnish"><span>Garnish: </span>fresh blackberries and raspberries</p>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Combine all ingredients in a pilsner glass over ice and stir.</li>
                        <li>To garnish, float fresh berries in the glass or spear on a pick.</li>
                    </ol>
                </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>