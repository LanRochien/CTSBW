// 项目路由文件
import { createRouter,createWebHashHistory } from "vue-router";
// 引入成员介绍页面
import Intro from '/VUE_PAGES/INTRODUCTION.vue'
// 引入 loader界面
import LOADER from '/components/Loader.vue'
// 引入 index more 界面
import INDEX from '/VUE_PAGES/INDEX.vue'
import MORE from '/VUE_PAGES/MORE.vue'
// 引入receipt archive界面（顶部菜单栏一级菜单子页面
import archive_cocktail from '/VUE_PAGES/COCKTAIL/COCKTAIL.vue'
import archive_beer from '/VUE_PAGES/BEER/BEER.vue'
import archive_spirit from '/VUE_PAGES/SPIRIT/SPIRIT.vue'
import archive_wine from '/VUE_PAGES/WINE/WINE.vue'
// 引入 receipt页面 顶部彩带男篮一级菜单子页面的子页面
import receipt_brightside from '/VUE_PAGES/RECEIPT/brightside.vue'
import receipt_beertini from '/VUE_PAGES/RECEIPT/beertini.vue'
import receipt_cosmojito from '/VUE_PAGES/RECEIPT/cosmojito.vue'
import receipt_crystal from '/VUE_PAGES/RECEIPT/crystal.vue'
import receipt_etonico from '/VUE_PAGES/RECEIPT/etonico.vue'
import receipt_feliceslos from '/VUE_PAGES/RECEIPT/feliceslos.vue'
import receipt_ginger from '/VUE_PAGES/RECEIPT/ginger.vue'
import receipt_rabbitszn from '/VUE_PAGES/RECEIPT/rabbitszn.vue'
import receipt_redtexas from '/VUE_PAGES/RECEIPT/redtexas.vue'
import receipt_rhumpunch from '/VUE_PAGES/RECEIPT/rhumpunch.vue'
import receipt_tinto from '/VUE_PAGES/RECEIPT/tinto.vue'
import receipt_twodylans from '/VUE_PAGES/RECEIPT/twodylans.vue'

// 引入 不同主题 文章页面
import artical_50rec from '/VUE_PAGES/BARDIRECTORY/top50.vue'
import artical_party from '/VUE_PAGES/BARDIRECTORY/party.vue'

import artical_martini from '/VUE_PAGES/COCKTAIL/martini.vue'
import artical_silky from '/VUE_PAGES/COCKTAIL/silky.vue'
import artical_pandan from '/VUE_PAGES/COCKTAIL/pandan.vue'

import artical_iceBeer from '/VUE_PAGES/BEER/iceBeer.vue'
import artical_bigBeer from '/VUE_PAGES/BEER/bigBeer.vue'

import artical_pina from '/VUE_PAGES/SPIRIT/pina.vue'
import artical_chartreuse from '/VUE_PAGES/SPIRIT/chartreuse.vue'

import artical_gothPhase from '/VUE_PAGES/WINE/gothPhase.vue'
import artical_juicy from '/VUE_PAGES/WINE/juicy.vue'
import artical_unicornWine from '/VUE_PAGES/WINE/unicornWine.vue'

const routes=[ 
    // 定义路由实例，对路由地址进行设定
    {
        path:'/',
        component:Intro
    },
    {
        path:'/loader',
        component:LOADER
    },
    {
        path:'/index',
        component:INDEX,
    },
    {
        path:'/index/more',
        component:MORE,
    },
    {
        path:'/index/bardirectory/top50',
        component:artical_50rec
    },
    {
        path:'/index/bardirectory/party',
        component:artical_party
    },
    {
        path:'/index/cocktail/martini',
        component:artical_martini
    },
    {
        path:'/index/cocktail/silky',
        component:artical_silky
    },
    {
        path:'/index/cocktail/pandan',
        component:artical_pandan
    },
    {
        path:'/index/beer/iceBeer',
        component:artical_iceBeer
    },
    {
        path:'/index/beer/bigBeer',
        component:artical_bigBeer
    },
    {
        path:'/index/spirit/Rhum',
        component:artical_pina
    },
    {
        path:'/index/spirit/chartreuse',
        component:artical_chartreuse
    },
    {
        path:'/index/wine/gothPhase',
        component:artical_gothPhase
    },
    {
        path:'/index/wine/juicy',
        component:artical_juicy
    },
    {
        path:'/index/wine/unicornWine',
        component:artical_unicornWine
    },
    {
        path:'/cocktail_archive',
        component:archive_cocktail
    },    
    {
        path:'/spirit_archive',
        component:archive_spirit
    },    
    {
        path:'/beer_archive',
        component:archive_beer
    },    
    {
        path:'/wine_archive',
        component:archive_wine
    },
    {
        path:"/receipes/bright-side",
        component:receipt_brightside
    },
    {
        path:"/receipes/two-dylans",
        component:receipt_twodylans
    },
    {
        path:"/receipes/tinto-de-verano",
        component:receipt_tinto
    },
    {
        path:"/receipes/agricole-rhum-punch-with-red-wine",
        component:receipt_rhumpunch
    },
    {
        path:"/receipes/red-texas-spritz",
        component:receipt_redtexas
    },
    {
        path:"/receipes/rabbit-szn",
        component:receipt_rabbitszn
    },
    {
        path:"/receipes/two-dylans",
        component:receipt_twodylans
    },
    {
        path:"/receipes/whiskey-ginger",
        component:receipt_ginger
    },
    {
        path:"/receipes/felices-los-4",
        component:receipt_feliceslos
    },
    {
        path:"/receipes/two-dylans",
        component:receipt_twodylans
    },
    {
        path:"/receipes/e-tonico",
        component:receipt_etonico
    },
    {
        path:"/receipes/crystal-visions",
        component:receipt_crystal
    },
    {
        path:"/receipes/cosmojito",
        component:receipt_cosmojito
    },
    {
        path:"/receipes/beertini",
        component:receipt_beertini
    },
]

export default createRouter({
    // 设置路由模式，设置每次加载新路由地址，页面位置顶部开始
    history:createWebHashHistory(),
    routes,
    scrollBehavior(){
        return {top:0}
    }
})