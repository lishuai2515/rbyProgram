<template>
	<view class="content">
		<view class="header">
			<view class="name">
				二白MINI机器人
			</view>
			<view class="line"></view>
			<view class="detail">
				很会逗你的小萌宠 丨 会说话的情绪搭子
			</view>
		</view>
		<view class="nav">
			<view class="image" v-if="infos.id == 1">
				<image class="rby_img" :src="'https://oss.robot-by.com/product_head.png?time='+timestamp" mode="">
				</image>
				<view class="image1">
					<image class="rby_img1" :src="infos.headerElements[0].url+'?time='+timestamp" mode="widthFix">
					</image>
					<view class="num">
						销量：{{infos.salesCount}}
					</view>
					<view class="num1">
						库存：{{infos.remainingStock}}
					</view>
				</view>
				<image class="rby_img2" :src="infos.headerElements[1].url+'?time='+timestamp" mode="widthFix"></image>
			</view>
			<view class="image" v-if="infos.id != 1">
				<image class="rby_img" :src="'https://oss.robot-by.com/product_head.png?time='+timestamp" mode="">
				</image>
				<view class="image2">
					<image class="rby_img1" :src="infos.headerElements[0].url+'?time='+timestamp" mode="widthFix">
					</image>
					<view class="num2" v-if="infos.id == 3">
						{{infos.salesCount}}
					</view>
					<view class="num3" v-if="infos.id == 5">
						{{infos.salesCount}}
					</view>
				</view>
			</view>
			<view class="nav_list">
				<image class="img" :src="infos.headerElements[2].url+'?time='+timestamp" mode="widthFix"></image>
				<image v-if="infos.id != 1" class="img" :src="infos.headerElements[3].url+'?time='+timestamp"
					mode="widthFix"></image>
			</view>
			<!-- <view class="infos">
				<view class="info_item">
					<view class="title">
						发货说明
					</view>
					<view class="time">
						预计发货时间：
					</view>
					<view class="detail">
					{{infos.shippingInfo}}
					</view>
					<view class="detail">
					9月15日开始顺序发货，每一台都是认真准备的专属陪伴，请耐心等待二白mini来到你身边
					</view>
				</view>
				<view class="info_item">
					<view class="title">
						预售说明
					</view>
					<view class="detail">
						下单即锁定发货顺序，支持随时退款放心下单不用抢也不怕晚。我们认真准备每一台二白Mini只为把它安稳送到你身边
					</view>
				</view>
			</view> -->
		</view>
		<view class="login" v-if="btnState">
			<u-button @click="login"></u-button>
		</view>
		<view class="footer" v-if="!loadState&&serviceState == 0">
			<view class="btn">
				<!-- <u-button shape="circle" text="留言" @click="jumpToLeaveWord()"></u-button> -->
				<u-button shape="circle" text="客服" @click="show=true"></u-button>
			</view>
			<view class="btn1" v-if="infos.remainingStock != 0">
				<div class="btn2s" v-if="phoneState == 0">
					<u-button @getphonenumber="getPhone" open-type="getPhoneNumber"></u-button>
				</div>
				<div class="btn2s" v-if="phoneState == 1">
					<u-button type="primary" shape="circle" @click="login(1)"></u-button>
				</div>
				<view class="btn1s" v-if="id== 1">
					<u-button type="primary" shape="circle" text="立即订购" @click="jumpToBuy()"></u-button>
				</view>
				<view class="bans" v-if="id == 3||id == 5">
					<view class="btns" v-if="textState!=2" @click="jumpToBuy">
						<view class="text">
							{{id == 3?'立即预定 ￥100':id==5?'立即订购 ￥'+infos.originalPrice:''}}
						</view>
						<view class="tex">
							<view class="text">
								距{{textState==0?'开始':textState==1?'结束':''}}
							</view>
							<u-count-down :time="downTime" format="DD:HH:mm:ss" autoStart millisecond
								@change="onChange">
								<view class="time">
									<text class="time__item">{{ timeData.days }}天</text>
									<text
										class="time__item">{{ timeData.hours>9?timeData.hours:'0'+timeData.hours}}时</text>
									<text
										class="time__item">{{ timeData.minutes>9?timeData.minutes:"0"+timeData.minutes }}分</text>
									<text
										class="time__item">{{ timeData.seconds>9?timeData.seconds:"0"+timeData.seconds }}秒</text>
								</view>
							</u-count-down>
						</view>
					</view>
					<view class="btn2" v-if="textState == 2">
						<u-button type="primary" shape="circle" text="已结束" @click="slodOut(1)"></u-button>
					</view>
				</view>
				<!-- 	<view class="btn1s" v-if="id == 5">
					<u-button type="primary" shape="circle" text="立即订购" @click="jumpToBuy()"></u-button>
				</view> -->
			</view>
			<view class="btn2" v-else>
				<u-button type="primary" shape="circle" text="已售罄" @click="slodOut(0)"></u-button>
			</view>
		</view>
		<view class="footer footer1" v-if="serviceState == 1">
			<view class="btn">
				<!-- <u-button shape="circle" text="留言" @click="jumpToLeaveWord()"></u-button> -->
				<u-button shape="circle" text="联系客服" @click="show=true"></u-button>
			</view>
		</view>
		<u-popup :show="show" mode="center" :closeOnClickOverlay="true" :safeAreaInsetBottom="false" round="20"
			@close="close">
			<view class="show">
				<image class="rby_img" src="https://oss.robot-by.com/rby_img3.png" mode=""></image>
				<view class="show_nav">
					<image v-if="serviceState == 0" show-menu-by-longpress class="img"
						src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/wx.png" mode="">
					</image>
					<image v-if="serviceState == 1" show-menu-by-longpress class="img"
						:src="'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/dy.png?time='+timestamp" mode="">
					</image>
					<view class="text">
						{{serviceState==0?'长按识别上方二维码':'截图保存二维码'}}
					</view>
					<view class="text">
						添加小助理
					</view>
				</view>
			</view>
		</u-popup>
		<u-toast ref="uToast"></u-toast>
	</view>
</template>

<script>
	import {
		getProducts,
		purchase,
		wechat,
		getUserData
	} from "@/js/request/api.js"
	import {
		getMsg,
		getCode
	} from '@/js/request/api2.js'
	export default {
		data() {
			return {
				id: '',
				infos: {
					name: '',
					imageUrl: "",
					shippingInfo: '',
					presaleInfo: ''
				},
				timeData: {},
				checkCode: '',
				icons: [{
					name: "rby_img2",
					url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rby_img2.png"
				}, ],
				list: [{
						text: '个性系统',
						text1: '有性格的养成系小萌宠',
						text2: '拥有自己的个性',
						text3: '每一台都不一样',
						img: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/icon1.png"
					},
					{
						text: '幽默风趣',
						text1: '不是会说话，是“会聊天 ”',
						text2: '说得巧 接得住',
						text3: '偶尔还会逗你笑',
						img: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/icon2.png"
					},
					{
						text: '便携易带',
						text1: '能背着走 也能陪着躺',
						text2: '出门带上它，宅家放身边',
						text3: '走到哪儿陪到哪儿',
						img: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/icon3.png"
					},
					{
						text: '贴心伴侣',
						text1: '越养越懂你',
						text2: '记住你说的每句话',
						text3: '慢慢变成你的贴心陪伴',
						img: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/icon4.png"
					}
				],
				downTime: 0,
				timestamp: Date.now(),
				show: false,
				btnState: false,
				loadState: true,
				textState: 0,
				phoneState: 2,
				phoneCode: "",
				serviceState: 0,
			}
		},
		onLoad(option) {
			if (uni.getStorageSync('token') == '') {
				uni.setStorageSync('isTourist', true)
			}
			if (uni.getStorageSync('phone') == '') {
				this.phoneState = 0
			}
			if (uni.getStorageSync('platform') == 'wx') {
				this.serviceState = 0
			} else {
				this.serviceState = 1
			}
			if (option.id != undefined) {
				this.id = option.id
			}
			this.getData()
		},
		onHide() {
			uni.removeStorageSync('code')
		},
		onShareAppMessage(res) {
			return {
				title: '二白机器人，你的生活陪伴小搭子。',
				path: '/packageUser/pages/product/product?id=1'
			}
		},
		methods: {
			getData() {
				let data = {
					id: this.id
				}
				getProducts(data).then(res => {
					this.infos = res.data
					if (this.infos.id == 1) {
						this.infos.salesCount = 1000
						this.infos.remainingStock = 0
					}
					// else if (this.infos.id == 3) {
					// 	this.infos.salesCount = 472
					// 	this.infos.remainingStock = 0
					// }
					let nowTime = Date.now();
					if (this.infos.id == 3) {
						if (this.infos.presaleStartTime > nowTime) {
							this.downTime = Number(this.infos.presaleStartTime) - Number(nowTime)
							this.textState = 0
						} else {
							if (this.infos.presaleEndTime > nowTime) {
								this.downTime = Number(this.infos.presaleEndTime) - Number(nowTime)
								this.textState = 1
							} else {
								this.textState = 2
							}
						}
					}
					if (this.infos.id == 5) {
						if (this.infos.finalPayEndTime > nowTime) {
							this.downTime = Number(this.infos.finalPayEndTime) - Number(nowTime)
							this.textState = 1
						} else {
							this.textState = 2
						}
					}
					this.getCode()
				}).catch(err => {
					console.log(err);
				})
			},
			login(e) {
				let that = this;
				uni.getUserProfile({
					desc: '用于完善用户资料',
					lang: 'zh_CN',
					success: (res) => {
						uni.login({
							success(codeData) {
								let date = {
									code: codeData.code,
									encryptedData: res.encryptedData,
									iv: res.iv,
								}
								if (uni.getStorageSync('platform') == 'wx') {
									that.wxLogin(date, e)
								} else {
									that.dyLogin(date, e)
								}
							}
						})
					}
				});
			},
			getPhone(datas) {
				if (datas.detail.errMsg == "getPhoneNumber:ok") {
					this.phoneState = 1
					this.phoneCode = datas.detail.code
					this.login_btn = true
					uni.removeStorageSync('isTourist')
				} else {
					this.$msg('请先授权手机号')
				}
			},
			getCode() {
				getCode().then(res => {
					this.loadState = false
					if (res.affectedDocs == 1) {
						this.checkCode = res.result.message
					} else {
						this.checkCode = '-1'
					}
				}).catch(err => {
					console.log(err);
				})
			},
			wxLogin(datas, e) {
				let data = {
					code: datas.code,
					encryptedData: datas.encryptedData,
					iv: datas.iv,
				}
				if (this.phoneCode != '') {
					data.phoneCode = this.phoneCode
				}
				wechat(data).then((res) => {
					if (res.code == 200) {
						this.btnState = false
						if (e == 1) {
							this.phoneState = 2
							this.jumpToBuy()
							this.getUserData()
						} else {
							this.getData()
						}
						uni.setStorageSync('token', res.data.token)
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			dyLogin(datas, e) {
				let data = {
					code: datas.code,
				}
				douyin(data).then((res) => {
					if (res.code == 200) {
						this.btnState = false
						if (e == 1) {
							this.phoneState = 2
							this.jumpToBuy()
							this.getUserData()
						} else {
							this.getData()
						}
						uni.setStorageSync('token', res.data.token)
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			getUserData() {
				let data = {
					page: 1,
					size: 100
				}
				getUserData(data).then((res) => {
					if (res.code == 200) {
						uni.setStorageSync('phone', res.data.userInfo.mobile)
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			getMsg() {
				getMsg().then((res) => {
					if (res.affectedDocs == 1) {
						let params = {
							type: "default",
							message: res.result.message,
						}
						this.$refs.uToast.show({
							...params,
							complete() {
								params.url &&
									uni.navigateTo({
										url: params.url,
									});
							},
						});
					} else {
						this.$msg('请求错误，请重试')
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			jumpToLeaveWord() {
				if (uni.getStorageSync('isTourist')) {
					this.$msg('返回登录后使用完整功能')
					return
				}
				uni.navigateTo({
					url: `/packageUser/pages/leaveWord/index?productId=${this.id}`
				})
			},
			jumpToBuy() {
				if (this.loadState) {
					return
				}
				if (uni.getStorageSync('isTourist')) {
					this.$msg('返回登录后使用完整功能')
					return
				}
				if (this.infos.status == 2) {
					if (uni.getStorageSync('code') != this.checkCode) {
						this.getMsg()
					} else {
						uni.navigateTo({
							url: `/packageUser/pages/order/require?productId=${this.id}`
						})
					}
				} else if (this.infos.status == 1) {
					if (this.infos.id == 1) {
						if (uni.getStorageSync('code') == '') {
							this.getMsg()
						} else {
							uni.navigateTo({
								url: `/packageUser/pages/order/require?productId=${this.id}`
							})
						}
					} else {
						this.purchase()
					}
				} else {
					this.$msg('商品未上架')
				}
			},
			purchase() {
				let data = {
					id: this.id
				}
				purchase(data).then(res => {
					if (res.data.hasLimit) {
						if (res.data.userBuyCount == res.data.maxBuyCount) {
							this.$msg('已到达购买上限' + res.data.maxBuyCount + '个')
						} else {
							uni.navigateTo({
								url: `/packageUser/pages/order/require?productId=${this.id}`
							})
						}
					} else {
						uni.navigateTo({
							url: `/packageUser/pages/order/require?productId=${this.id}`
						})
					}
				}).catch(err => {
					console.log(err);
				})
			},
			slodOut(e) {
				if (e == 0) {
					this.$msg('商品已售罄')
				} else {
					this.$msg('预售已结束')
				}
			},
			onChange(e) {
				this.timeData = e
			},
			close() {
				this.show = false
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 60rpx;
		padding-top: 30rpx;
		position: relative;

		.header {
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;
			margin-bottom: 60rpx;

			.name {
				font-size: 58rpx;
				font-weight: 800;
			}

			.line {
				width: 100%;
				border: 1rpx solid #4c5363;
				margin-top: 20rpx;
				margin-bottom: 10rpx;
			}

			.detail {
				font-size: 32rpx;
				color: #FFF;
			}
		}

		.nav {
			.image {
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;

				.rby_img {
					width: 400rpx;
					height: 680rpx;
					margin-bottom: 20rpx;
				}

				.image1 {
					width: 600rpx;
					height: 120rpx;
					position: relative;
					margin-bottom: 70rpx;

					.rby_img1 {
						width: 600rpx;
						height: 120rpx;
					}

					.num {
						font-size: 22rpx;
						position: absolute;
						top: 146rpx;
						right: 252rpx;
					}

					.num1 {
						font-size: 22rpx;
						position: absolute;
						top: 146rpx;
						right: 76rpx;
					}

					.num2 {
						font-size: 22rpx;
						position: absolute;
						top: 83rpx;
						right: 70rpx;
					}
				}

				.image2 {
					width: 600rpx;
					height: 120rpx;
					position: relative;
					margin-bottom: 70rpx;

					.rby_img1 {
						width: 600rpx;
						height: 120rpx;
					}

					.num2 {
						font-size: 22rpx;
						position: absolute;
						top: 77rpx;
						right: 50rpx;
					}

					.num3 {
						font-size: 22rpx;
						position: absolute;
						top: 70rpx;
						right: 44rpx;
					}
				}

				.rby_img2 {
					width: 100%;
					margin-bottom: 70rpx;
				}
			}

			.nav_list {
				margin-bottom: 50rpx;

				.img {
					width: 100%;
				}
			}

			.infos {
				.info_item {
					font-size: 18rpx;
					color: #9c9ba3;
					margin-bottom: 40rpx;

					.title {
						margin-bottom: 15rpx;
					}
				}
			}
		}

		.login {
			width: 100%;
			height: 100%;
			position: absolute;
			top: 0;
			left: 0;
			z-index: 99;

			::v-deep .u-button {
				width: 100% !important;
				height: 100% !important;
				background-color: #fff0 !important;
				border-color: #fff0 !important;
			}
		}

		.footer {
			display: flex;
			align-items: center;
			margin-top: 40rpx;
			position: fixed;
			bottom: 100rpx;
			left: 60rpx;

			.btn {
				margin-right: 30rpx;

				::v-deep .u-button {
					width: 200rpx !important;
					height: 110rpx !important;
					background-color: #21344d !important;
					border: 1px solid #066EFC !important;
					color: #066EFC !important;
				}
			}

			.btn1 {
				width: 400rpx;
				height: 110rpx;
				position: relative;

				.btn1s {
					position: absolute;
					top: 0;
					left: 0;
					z-index: 9;

					::v-deep .u-button {
						width: 400rpx !important;
						height: 110rpx !important;
						color: #FFF !important;
						background: linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%) !important;
					}
				}

				.btn2s {
					position: absolute;
					top: 0;
					left: 0;
					z-index: 10;

					::v-deep .u-button {
						width: 400rpx !important;
						height: 110rpx !important;
						background: rgba(0, 0, 0, 0) !important;
						border-color: rgba(0, 0, 0, 0) !important;
					}
				}
			}

			.btn2 {
				::v-deep .u-button {
					width: 400rpx !important;
					height: 110rpx !important;
					color: #b9b9b9 !important;
					border: #515151 !important;
					background: #515151 !important;
				}
			}

			::v-deep .u-button__text {
				font-size: 42rpx !important;
			}

			.btns {
				width: 400rpx;
				height: 110rpx;
				border-radius: 100rpx;
				display: flex;
				align-items: center;
				flex-direction: column;
				justify-content: center;
				background-color: #066ffc;

				.text {
					font-size: 32rpx;
					font-weight: bold;
				}

				.tex {
					display: flex;
					align-items: center;

					.text {
						font-weight: normal;
						font-size: 20rpx;
					}
				}

				.time {
					font-size: 20rpx;
					display: flex;
					align-items: center;

					::v-deep .time__item {
						font-size: 20rpx !important;
						color: #FFF !important;
					}
				}
			}
		}
		.footer1 {
			width: calc(100% - 120rpx);
			.btn {
				width: 100%;
				margin-right: 0;
			
				::v-deep .u-button {
					width: 100% !important;
					height: 110rpx !important;
					background-color: #21344d !important;
					border: 1px solid #066EFC !important;
					color: #066EFC !important;
				}
			}
		}
		::v-deep .u-toast__content__text {
			line-height: 20px !important;
		}

		.show {
			width: 440rpx;
			height: 575rpx;
			position: relative;

			.rby_img {
				width: 350rpx;
				height: 500rpx;
				position: absolute;
				top: -320rpx;
				left: calc(50% - 125rpx);
			}

			.show_nav {
				width: 440rpx;
				height: 575rpx;
				border-radius: 40rpx;
				background-color: #FFF;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				position: absolute;
				z-index: 100;
				top: 0rpx;
				left: 0;

				.img {
					width: 400rpx;
					height: 400rpx;
					margin-bottom: 30rpx;
				}

				.text {
					font-size: 30rpx;
					font-weight: 600rpx;
					color: rgba(0, 0, 0, 0.8);
				}
			}

		}
	}
</style>