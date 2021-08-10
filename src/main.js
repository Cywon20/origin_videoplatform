import Vue from 'vue'
import App from './App.vue'
import VueRouter from 'vue-router'

// ElementUI
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

// ant design
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/antd.css'
// axios
import Axios from "axios";

Vue.config.productionTip = false
Vue.prototype.$axios = Axios
Vue.use(Antd)

// LightBootstrap plugin
import LightBootstrap from './light-bootstrap-main'

// router setup
import routes from './routes/routes'

import './registerServiceWorker'
// plugin setup
Vue.use(VueRouter)
Vue.use(LightBootstrap)

import vuescroll from "vuescroll";//引入vuescroll
import "vuescroll/dist/vuescroll.css";//引入vuescroll样式
Vue.use(vuescroll);//使用


// configure router
const router = new VueRouter({
	routes, // short for routes: routes
	linkActiveClass: 'nav-item active',
	scrollBehavior: (to) => {
		if (to.hash) {
			return { selector: to.hash }
		} else {
			return { x: 0, y: 0 }
		}
	}
})


import locale from 'element-ui/lib/locale/lang/en'
import axios from 'axios'
import '../theme/index.css'
import Viewer from 'v-viewer'
import 'viewerjs/dist/viewer.css'
import echarts from 'echarts'
import clipboard from 'clipboard'
//import 'video.js/dist/video-js.css'
//import videojs from 'video.js'
//import 'videojs-contrib-hls'

Vue.prototype.clipboard = clipboard;
// axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
// Vue.prototype.$http = axios
Vue.prototype.$echarts = echarts
Vue.use(ElementUI, { locale })
Vue.use(Viewer, {
	defaultOptions: {
		transition: false,
		zoomable: false,
		rotatable: false,
		scalable: false,
		keyboard: false,
	}
})


new Vue({
	el: '#app',
	render: h => h(App),
	router
})
