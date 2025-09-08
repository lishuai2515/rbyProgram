// 引入 request 文件
import request from './http1.js'

// 地址解析
export const completions = (params) => {
	return request({
		url: '',
		method: 'post',
		data: params,
	})
}

// 海外城市校验
export const completions1 = (params) => {
	return request({
		url: '',
		method: 'post',
		data: params,
	})
}