<template>
    <div class="menu">
        <Menu ></menu>
    </div>
        <div class="receiptwarp">
            <div class="header">
                <h1>Whiskey Ginger</h1>
            </div>
            <div class="content">
                <div class="img"><img src="https://assets-prd.punchdrink.com/wp-content/uploads/2023/03/23182013/Article-Whiskey-Ginger-Three-Sheets-London-1000x562.jpg" alt=""></div>
                <div class="section">
                    <p>
                        This is not your mom’s whiskey and ginger ale. At Three Sheets, one of London’s top cocktail bars, the team has reimagined this simple, long-standing highball as a study in the bold, complex flavors of pickled ginger, played against the calmer notes of an elegant Japanese whisky.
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
                        heavy 1 ounce ginger whiskey (see Editor’s Note)
                    </li><li>
                        heavy 3/4 ounce pickled ginger cordial (see Editor’s Note)
                    </li>
                    <li>
                         chilled soda water, to top
                    </li>
                    </ul>
                    <h4>DIRECTIONS</h4>
                    <ol class="directions">
                        <li>Add the first two ingredients to a tall glass over a spear of ice.</li>
                        <li>Stir to combine and chill.</li>
                        <li>Top with cold soda water.</li>
                    </ol>
                </div>
            </div>
        </div>
    <bottom></bottom>
    </template>
    <script setup>
    import '/CSS/receipt.css'
    </script>