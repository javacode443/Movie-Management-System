	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import yingyuanxinxi from '@/views/yingyuanxinxi/list'
	import news from '@/views/news/list'
	import discussdianyingxinxi from '@/views/discussdianyingxinxi/list'
	import dianyingxinxi from '@/views/dianyingxinxi/list'
	import fangyingting from '@/views/fangyingting/list'
	import yonghu from '@/views/yonghu/list'
	import chat from '@/views/chat/list'
	import orders from '@/views/orders/list'
	import storeup from '@/views/storeup/list'
	import dianyingfenlei from '@/views/dianyingfenlei/list'
	import config from '@/views/config/list'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/yingyuanxinxi',
			name: '影院信息',
			component: yingyuanxinxi
		}
		,{
			path: '/news',
			name: '公告信息',
			component: news
		}
		,{
			path: '/discussdianyingxinxi',
			name: '电影信息评论',
			component: discussdianyingxinxi
		}
		,{
			path: '/dianyingxinxi',
			name: '电影信息',
			component: dianyingxinxi
		}
		,{
			path: '/fangyingting',
			name: '放映厅',
			component: fangyingting
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/chat',
			name: '客服聊天',
			component: chat
		}
		,{
			path: '/orders',
			name: '订单管理',
			component: orders
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/dianyingfenlei',
			name: '电影分类',
			component: dianyingfenlei
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		]
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
