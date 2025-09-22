<template>
    <!-- 配方页 -->

    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Beertini</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2016/07/Article-Recipe-Beertini-Red-Beer-North-South-Dakota-Midwest-Beer-Cocktail-Michelada-Recipe.jpg" alt=""></div>
                <div class="section">
                    <p>
                        In certain pockets of the Midwest, the combination of beer and olives is known as the Beertini, a drink deeply engrained in barroom culture. What the drink lacks in a colorful origin story, it makes up for in simple best practices: Craft beer varieties need not apply, and the olives can only be green, the kind most often found swimming in their own juices on dusty bar tops.
                    </p>
                </div>
                </div>
            <div class="outer_receipt">
                <div class="inner_receipt">
                    <h4>INGREDIENTS</h4>
                    <div class="star">
                            <div class="starwarp">      
                                <div class="staroverlay" style="width: 52%;"></div>      
                                    <i id="star" v-for="n in 5"></i>
                                </div>
                            </div>
                    <p class="serving">Serving:1</p>
                    <ul class="ingredients_list">
                        <li>
                        12 ounces beer, preferably Grain Belt
                    </li>
                    <li>
                        4 to 5 green olives
                    </li>
                    <li>
                        1/2 ounce olive brine (optional)
                    </li>

                    </ul>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Pour beer into a chilled mug.</li>
                        <li>Add in the olives and olive brine, if desired.</li>
                    </ol>
                </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
// 引入相应样式
    import '/CSS/receipt.css'
    </script>