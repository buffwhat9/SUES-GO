import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/fupan',
    name: 'fupan',
    // route level code-splitting
    // this generates a separate chunk (fupan.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "fupan" */ '../views/FuPanView.vue')
  },
  {
    path: '/sihuo',
    name: 'sihuo',
    component: () => import(/* webpackChunkName: "sihuo" */ '../views/SiHuoView.vue'),
    //子路由
    children:[
    {
        path: 'sihuotixunlian',
        name: 'sihuotixunlian',
        component: () => import(/* webpackChunkName: "sihuotixunlian" */ '../views/SiHuoTiXunLianView.vue')
    },
    {
        path: 'zhuantixunlian',
        name: 'zhuantixunlian',
        component: () => import(/* webpackChunkName: "zhuantixunlian" */ '../views/ZhuanTiXunLianView.vue')
    },
    {
        path: 'wodechuotiben',
        name: 'wodechuotiben',
        component: () => import(/* webpackChunkName: "wodechuotiben" */ '../views/WoDeChuoTiBenView.vue')
    },
    {
        path: 'wodeshouchangjia',
        name: 'wodeshouchangjia',
        component: () => import(/* webpackChunkName: "wodeshouchangjia" */ '../views/WoDeShouChangJiaView.vue')
    },
    {
        path: 'shihuotishoushuo',
        name: 'shihuotishoushuo',
        component: () => import(/* webpackChunkName: "shihuotishoushuo" */ '../views/ShiHuoTiShouShuoView.vue')
    },
      {
        path: 'zhuoyemb',
        name: 'zhuoyemoban',
        component: () => import(/* webpackChunkName: "zhuoyemoban" */ '../views/ZhuoYeMoBanView.vue')
      },
      {
        path: 'zhuoyelb',
        name: 'zhuoyeliebiao',
        component: () => import(/* webpackChunkName: "zhuoyeliebiao" */ '../views/ZhuoYeLieBiaoView.vue')
      },
      {
        path: 'zhuoyetj',
        name: 'zhuoyetongji',
        component: () => import(/* webpackChunkName: "zhuoyetongji" */ '../views/ZhuoYeTongJiView.vue')
      },
      {
        path: 'zhuotitj',
        name: 'zhuotitongji',
        component: () => import(/* webpackChunkName: "zhuotitongji" */ '../views/ZhuoTiTongJiView.vue')
      },
      {
        path: 'yuedutj',
        name: 'yuedutongji',
        component: () => import(/* webpackChunkName: "yuedutongji" */ '../views/YueDuTongJiView.vue')
      },
      {
        path: 'chuotibentj',
        name: 'chuotibentongji',
        component: () => import(/* webpackChunkName: "chuotibentongji" */ '../views/ChuoTiBenTongJiView.vue')
      },
      {
        path: 'zhuotils',
        name: 'zhuotilishi',
        component: () => import(/* webpackChunkName: "zhuotilishi" */ '../views/ZhuoTiLiShiView.vue')
      },
      {
        path: 'zhuixingPaiHB',
        name: 'zhuixingPHB',
        component: () => import(/* webpackChunkName: "zhuixingPHB" */ '../views/ZhuiXingPHBView.vue')
      },
      {
        path: 'lishiPaiHB',
        name: 'lishiPHB',
        component: () => import(/* webpackChunkName: "lishiPHB" */ '../views/LiShiPHBView.vue')
      }    
    ]
  },
  {
    path: '/texun',
    name: 'texun',
    component: () => import(/* webpackChunkName: "texun" */ '../views/TeXunView.vue')
  },
  {
    path: '/dingshi',
    name: 'dingshi',
    component: () => import(/* webpackChunkName: "dingshi" */ '../views/DingShiView.vue')
  },
  {
    path: '/nengli',
    name: 'nengli',
    component: () => import(/* webpackChunkName: "nengli" */ '../views/NengLiView.vue')
  },
  {
    path: '/caijv',
    name: 'caijv',
    component: () => import(/* webpackChunkName: "caijv" */ '../views/CaiJvView.vue')
  },
  {
    path: '/taolun',
    name: 'taolun',
    component: () => import(/* webpackChunkName: "taolun" */ '../views/TaoLunView.vue')
  }

]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
