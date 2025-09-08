// 引入 request 文件
import request from './http3.js'

// 执行coze工作流
export const getYinpin = (params) => {
	return request({
		url: '/rby_tts',
		method: 'get',
		data: params,
	})
}
