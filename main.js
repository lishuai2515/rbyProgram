import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
import tool from './js/tool.js'
Vue.config.productionTip = false
Vue.prototype.$msg = tool.msg
App.mpType = 'app'
const app = new Vue({
	...App
})
app.$mount()
// #endif
// #ifdef MP-TOUTIAO
console.log('当前运行在抖音小程序');
uni.setStorageSync('platform', 'dy')
// 抖音小程序特有的逻辑
// #endif

// #ifdef MP-WEIXIN
console.log('当前运行在微信小程序');
uni.setStorageSync('platform', 'wx')
// 微信小程序特有的逻辑
// #endif
// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
export function createApp() {
	const app = createSSRApp(App)
	return {
		app
	}
}
// #endif
import uView from '@/uni_modules/uview-ui'
Vue.use(uView)