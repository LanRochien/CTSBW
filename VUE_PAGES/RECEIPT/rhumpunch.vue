<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Agricole Rhum Punch with Red Wine</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2022/09/05173604/Article-Agricole-Red-Wine-Punch-Cocktail-Recipe-Bar-Agricole-SF.jpg" alt=""></div>
                <div class="section"><p>At the recently reopened Bar Agricole in San Francisco, the Agricole Rhum Punch with Red Wine is a riff on Charles Baker’s Obispo de Cuba, which is usually made with a dry Cuban rum. While almost all of Bar Agricole’s drinks comprise ingredients or spirits made by the bar, this recipe can be replicated at home with an aged agricole rhum and a light-bodied red wine.</p></div>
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
                        1 ounce aged agricole rhum
                    </li>
                    <li>
                        3/4 ounce light-bodied red wine, such as Beaujolais 
                    </li>
                    <li>
                        1/2 ounce lemon juice
                    </li>
                    <li>
                        1/4 ounce gum syrup
                    </li>
                    </ul>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Add all ingredients to a shaker with ice and shake until chilled.</li>
                        <li>Strain into a stemless glass or coupe of your choice.</li>
                    </ol>
                </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>