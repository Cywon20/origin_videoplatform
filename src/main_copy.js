import Vue from 'vue'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import App from './App.vue'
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
axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
Vue.prototype.$http = axios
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
	render: h => h(App)
})
