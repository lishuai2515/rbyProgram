// 引入 request 文件
import request from './http2.js'

// 弹窗返回
export const getMsg = (params) => {
	return request({
		url: '/get_message?message_name=rby_mini_sale_off_tips',
		method: 'get',
		data: params,
	})
}

// 邀请码
export const getCode = (params) => {
	return request({
		url: '/get_message?message_name=purchase_invitation_code',
		method: 'post',
		data: params,
	})
}
// 获取环境 
export const getConfig = (params) => {
	return request({
		url: '/get_config?config_name=app_env',
		method: 'get',
		data: params,
	})
}

// 获取机器人信息
export const getRobotSelectInfo = (params) => {
	return request({
		url: '/get_robot_select_info',
		method: 'get',
		data: params,
	})
}

// 获取版本信息
export const getVersion = (params) => {
	return request({
		url: `/get_config?config_name=${params.name}`,
		method: 'get',
	})
}