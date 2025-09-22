// vite配置文件
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
// 使用html link引入组件库所用插件
import externalGlobals from 'rollup-plugin-external-globals';
let globals = externalGlobals({
    vue: 'Vue',
    'vue-i18n': 'VueI18n',
    'vue-router': 'VueRouter',
    'element-plus': 'ElementPlus',
    '@smallwei/avue': 'AVUE'
});


// https://vitejs.dev/config/
export default defineConfig({
  build:{
    rollupOptions:{
        external: ['vue', 'element-plus'],
        plugins: [
            externalGlobals({
                vue: 'Vue',
                'element-plus': 'ElementPlus',
            }),
        ],
    }
  },
  plugins: [
    vue(),
    AutoImport({
      imports: ['vue'],
      resolvers: [ElementPlusResolver(),

        ],
    }),
    Components({
      dirs:['components'],
      resolvers: [ 
        
        ElementPlusResolver()],
    }),
    
  ],
  
  })
