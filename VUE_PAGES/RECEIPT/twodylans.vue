<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Two Dylans</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2022/09/29144550/Article2-Lobby-Bar-NYC-Camerons-Kick-Cocktail-Recipe.jpg" alt=""></div>
                <div class="section"><p>Brian Evans knew he wanted to have a Whiskey Sour variation on the menu at the new Lobby Bar in the Hotel Chelsea. He looked to the Cameron’s Kick—an Irish whiskey and Scotch Sour with lemon and orgeat—as a way of incorporating the unexpected modern flavors of tomato, macadamia nut and curry leaf.</p> </div>
                </div>
            <div class="outer_receipt">
                <div class="inner_receipt">
                    <h4>INGREDIENTS</h4>
                    <div class="star">
                            <div class="starwarp">      
                                <div class="staroverlay" style="width: 40%;"></div>      
                                    <i id="star" v-for="n in 5"></i>
                                </div>
                            </div>
                    <p class="serving">Serving:1</p>
                    <ul class="ingredients_list">
                    <li>
                        2 ounces pot still Irish whiskey, preferably Powers Gold Label
                    </li>
                    <li>
                        3/4 ounce lemon juice
                    </li>
                    <li>
                        generous 1/2 ounce macadamia nut orgeat (see Editor’s Note)
                    </li>
                     <li>
                        6 curry leaves
                    </li>
                    <li>
                        2 cherry tomatoes
                    </li>
                            </ul>
                    <p class="garnish"><span>Garnish: </span>fresh curry leaf</p>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                                    <li>Combine all ingredients in a shaker tin and muddle.</li>
                                    <li>Fill tin with cubed ice and hard-shake for 8 to 10 seconds.</li>
                                    <li>Double-strain over cubed ice (or one large cube) into a chilled double rocks glass.</li>
                                    <li>Garnish with a curry leaf.</li>
                            </ol>
                   </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>