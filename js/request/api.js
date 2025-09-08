// 引入 request 文件
import request from './http.js'

// 微信登录
export const wechat = (params) => {
	return request({
		url: '/api/auth/login/wechat',
		method: 'post',
		data: params,
	})
}
// 抖音登录
export const douyin = (params) => {
	return request({
		url: '/api/auth/login/douyin',
		method: 'post',
		data:{
			code:params.code
		}
		
	})
}
// 获取首页数据
export const getHomeData = () => {
	return request({
		url: '/api/home/index',
		method: 'get',
		// data: params,
	})
}
// 获取首页轮播
export const getHomeBanners = (params) => {
	return request({
		url: '/api/banners',
		method: 'get',
		data: params,
	})
}

// 获取用户主页信息
export const getUserData = (params) => {
	return request({
		url: '/api/user/home',
		method: 'get',
		data: params,
	})
}

// 获取产品详情
export const getProducts = (params) => {
	return request({
		url: `/api/products/${params.id}`,
		method: 'get',
	})
}

// 订单确认
export const orderConfirm = (params) => {
	return request({
		url: `/api/orders/confirm`,
		method: 'get',
		data: params
	})
}

// 获取创建订单 /api/orders
export const createOrders = (params) => {
	return request({
		url: `/api/orders`,
		method: 'post',
		data: params
	})
}
// 查询订单详情
export const getOrderDetail = (params) => {
	return request({
		url: `/api/orders/${params.orderId}`,
		method: 'get',
	})
}

// 查询订单进度 /api/orders/{orderId}/progress
export const getProgress = (params) => {
	return request({
		url: `/api/orders/${params.orderId}/progress`,
		method: 'get',
	})
}

// 订单删除 
export const delOrder = (params) => {
	return request({
		url: `/api/orders/${params.orderId}`,
		method: 'delete',
	})
}
// 订单修改地址
export const changeAddresses = (params) => {
	return request({
		url: `/api/addresses/${params.id}`,
		method: 'put',
		data: params
	})
}
// 获取地址列表
export const getAddressList = (params) => {
	return request({
		url: `/api/addresses`,
		method: 'get',
		data: params
	})
}

// 获取默认地址
export const getDefault = (params) => {
	return request({
		url: `/api/addresses/default`,
		method: 'get',
		data: params
	})
}

// 新增地址
export const addAddress = (params) => {
	return request({
		url: `/api/addresses`,
		method: 'post',
		data: params
	})
}
// 修改地址
export const editAddress = (params) => {
	return request({
		url: `/api/addresses/${params.id}`,
		method: 'put',
		data: params
	})
}
// 删除地址
export const delAddress = (params) => {
	return request({
		url: `/api/addresses/${params.id}`,
		method: 'delete',
		data: params
	})
}

// 设置默认地址
export const setDefault = (params) => {
	return request({
		url: `/api/addresses/${params.id}/default`,
		method: 'put',
	})
}
// 获取单条地址信息 /api/addresses/{id}
export const getAddressDetail = (params) => {
	return request({
		url: `/api/addresses/${params.id}`,
		method: 'get',
	})
}
// 获取省市区信息
export const areasAll = (params) => {
	return request({
		url: `/api/areas/all`,
		method: 'get',
	})
}
// 获取省
export const provinces = (params) => {
	return request({
		url: `/api/areas/provinces`,
		method: 'get',
	})
}
// 获取市
export const cities = (params) => {
	return request({
		url: `/api/areas/cities/${params.code}`,
		method: 'get',
	})
}
// 获取区
export const districts = (params) => {
	return request({
		url: `/api/areas/districts/${params.code}`,
		method: 'get',
	})
}
// 获取评论
export const getComments = (params) => {
	return request({
		url: `/api/comments`,
		method: 'get',
		data: params
	})
}

// 发表评论
export const addComments = (params) => {
	return request({
		url: `/api/comments`,
		method: 'post',
		data: params
	})
}

// 点赞评论
export const commentLike = (params) => {
	return request({
		url: `/api/comments/like`,
		method: 'post',
		data: params
	})
}

// 删除评论
export const delComment = (params) => {
	return request({
		url: `/api/comments/${params.commentId}`,
		method: 'delete',
	})
}

// 用户信息修改 
export const update = (params) => {
	return request({
		url: `/api/user/update`,
		method: 'put',
		data:params
	})
}


// 上传文件 
export const fileUpdate = (params) => {
	return request({
		url: `/api/file/upload`,
		method: 'post',
		data:params
	})
}
// 预售倒计时  
export const countdown = (params) => {
	return request({
		url: `/api/products/${params.id}/presale/countdown`,
		method: 'get',
	})
}
// 订单列表 
export const userOrders = (params) => {
	return request({
		url: `/api/orders/user/${params.userId}`,
		method: 'get',
	})
}
// 购买上限检查 
export const purchase = (params) => {
	return request({
		url: `/api/products/${params.id}/purchase-limit`,
		method: 'get',
	})
}
// 创建预售订单 
export const deposit = (params) => {
	return request({
		url: `/api/orders/presale/deposit`,
		method: 'post',
		data:params
	})
}
// 创建尾款订单 
export const final = (params) => {
	return request({
		url: `/api/orders/presale/final`,
		method: 'post',
		data:params
	})
}

// 预售支付成功 
export const getPreOrders = (params) => {
	return request({
		url: `/api/orders/${params.orderId}`,
		method: 'get',
	})
}

// 预售重新支付 
export const repay = (params) => {
	return request({
		url: `/api/orders/repay`,
		method: 'post',
		data:params
	})
}

// 获取机器人生日
export const getRobotBirthday = (params) => {
	return request({
		url: `/robot/getRobotBirthday?dateTime=${params.time}`,
		method: 'get',
	})
}

// 获取二白风格
export const getRobotList = (params) => {
	return request({
		url: `/robot/getRobotList`,
		method: 'post',
		data:params
	})
}
// 上传音频
export const uploadAudio = (params) => {
	return request({
		url: `/robot/uploadAudio`,
		method: 'post',
		data:params
	})
}

// 领养二白 
export const addAdopt = (params) => {
	return request({
		url: `/robot/addAdopt`,
		method: 'post',
		data:params
	})
}

// 筛选机器人信息
export const getRobotByKeyWord = (params) => {
	return request({
		url: `/robot/getRobotByKeyWord`,
		method: 'post',
		data:params
	})
}

// 文字转mp3
export const generateAudio = (params) => {
	return request({
		url: `/robot/generateAudio`,
		method: 'post',
		data:params
	})
}
// 查询海报 
export const getAdoptPoster = (params) => {
	return request({
		url: `/robot/getAdoptPoster`,
		method: 'get',
		data:params
	})
}
// 机器人信息修改
export const updateRobot = (params) => {
	return request({
		url: `/robot/updateRobot`,
		method: 'post',
		data:params
	})
}

// 查询小二白信息
export const getRobotInfo = (params) => {
	return request({
		url: `/dialogueInfo/getRobotInfo`,
		method: 'get',
		data:params
	})
}
// 修改小二白信息
export const updateRobotInfo = (params) => {
	return request({
		url: `/dialogueInfo/updateRobotInfo`,
		method: 'post',
		data:params
	})
}

// 查询机器人id
export const getRobotIdByRobotNo = (params) => {
	return request({
		url: `/dialogueInfo/getRobotIdByRobotNo`,
		method: 'get',
		data:params
	})
}
// 每个月生成扣子密钥
export const generateDeductionKey = (params) => {
	return request({
		url: `/dialogueInfo/generateDeductionKey`,
		method: 'get',
		data:params
	})
}

// 查询机器人回话信息
export const getRobotSession = (params) => {
	return request({
		url: `/robotSession/getRobotSession`,
		method: 'get',
		data:params
	})
}

// 查询阶段主题信息
export const getStageSubject = (params) => {
	return request({
		url: `/stageSubject/getStageSubject`,
		method: 'get',
		data:params
	})
}

// 查询对话信息
export const getDialogueInfo = (params) => {
	return request({
		url: `/dialogueInfo/getDialogueInfo`,
		method: 'post',
		data:params
	})
}
// 保存会话 
export const addDialogueInfo = (params) => {
	return request({
		url: `/dialogueInfo/addDialogueInfo`,
		method: 'post',
		data:params
	})
}

// 保存朋友圈 
export const saveFriendCircleInfo = (params) => {
	return request({
		url: `/dialogueInfo/saveFriendCircleInfo`,
		method: 'post',
		data:params
	})
}

// 查询朋友圈信息 
export const getFriendCircleInfo = (params) => {
	return request({
		url: `/dialogueInfo/getFriendCircleInfo`,
		method: 'post',
		data:params
	})
}

// 收集报错信息 
export const addErrorInfo = (params) => {
	return request({
		url: `/errorInfoRbyInteract/addErrorInfo`,
		method: 'post',
		data:params
	})
}


// 是否开启新训练 
export const checkTrainStatus = (params) => {
	return request({
		url: `/dialogueInfo/checkTrainStatus`,
		method: 'post',
		data:params
	})
}

// 修改订单地址
export const orderAddress = (params) => {
	return request({
		url: `/api/orders/${params.orderId}/address`,
		method: 'post',
		data:params
	})
}

// 检查订单是否可赠送   
export const canGift = (params) => {
	return request({
		url: `/robot/gifts/canGift`,
		method: 'get',
		data:params
	})
}

// 领取赠送   
export const claimGift = (params) => {
	return request({
		url: `/robot/gifts/claim`,
		method: 'post',
		data:params
	})
}

// 创建赠送记录
export const createGift = (params) => {
	return request({
		url: `/robot/gifts/create`,
		method: 'post',
		data:params
	})
}

// 获取赠送记录   
export const giftOrder = (params) => {
	return request({
		url: `/robot/gifts/order`,
		method: 'get',
		data:params
	})
}

// 重新发送赠送   
export const resend = (params) => {
	return request({
		url: `/robot/gifts/resend`,
		method: 'post',
		data:params
	})
}

// 预售版创建全款订单 
export const totalPayPresale = (params) => {
	return request({
		url: `/api/api/orders/totalPayPresale`,
		method: 'post',
		data:params
	})
}