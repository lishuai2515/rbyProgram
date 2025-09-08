<template>
	<view class="content">
		<tricolor class="tricolor" v-if="tricolorState"></tricolor>
		<view class="header">
			<view class="header_head">
				<view class="left">
					<view class="text">
						Hello.
					</view>
					<view class="name">
						{{userInfo.nickname}}
					</view>
					<view class="text1">
						和机器人萌宠的日常，从这里开始~
					</view>
					<image class="img" v-if="!tricolorState" :src="icons[1].url" mode=""></image>
				</view>
				<view class="right">
					<view class="item" @click="show=true">
						<image class="img" :src="icons[2].url" mode=""></image>
						<view class="text">
							客服
						</view>
					</view>
					<!-- <view class="item" @click="jumpToUer">
						<image class="img" :src="icons[3].url" mode=""></image>
						<view class="text">
							我的
						</view>
					</view> -->
				</view>
			</view>
			<view class="adopt" v-if="adoptState">
				<image @click="jumpToHistory" class="img" :src="icons[7].url+'?time='+timestamp" mode="widthFix">
				</image>
			</view>
			<u-swiper radius="20" height="200" :autoplay="false" keyName="imageUrl" :list="infos.banners"
				@click="jumpToDetail()"></u-swiper>
		</view>
		<view class="nav">
			<view class="nav_head">
				<view class="name">
					<view class="text">
						你好，
					</view>
					<view class="text1">
						我是二白
					</view>
				</view>
				<view class="detail">
					从视频里的陪伴机器人，到你身边的小伙伴
				</view>
				<view class="detail">
					这是一个慢慢走来的故事。
				</view>
			</view>
			<view class="list">
				<image class="img" :src="'https://oss.robot-by.com/homePage_introduce.png?time='+timestamp"
					mode="widthFix"></image>
			</view>
			<!-- <view class="nav_head" v-if="videoState&&infos.video.url != ''">
				<view class="name">
					<view class="text">
						点击查看
					</view>
					<view class="text1">
						二白视频
					</view>
				</view>
				<view class="detail">
					Click here to view the Robot-By video
				</view>
			</view>
			<view class="video" v-if="videoState&&infos.video.url != ''">
				<video class="vid" :src="infos.video.url" @error="changeVideo" @canplay="changeVideo1"></video>
			</view> -->
		</view>
		<view class="login1" v-if="userInfo.nickname == '点击登录'">
			<u-button @getphonenumber="getPhone" open-type="getPhoneNumber"></u-button>
		</view>
		<view class="login" v-if="btnState1">
			<u-button @click="login"></u-button>
		</view>
		<view class="login_btn" v-if="login_btn">
			<view class="btn">
				<u-button type="primary" shape="circle" @click="login" text="确认登录"></u-button>
			</view>
		</view>
		<image v-if="guideState == 0" class="guideImg" @click="changeGuideState"
			src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_img.png" mode=""></image>
		<u-popup :show="show" mode="center" :safeAreaInsetBottom="false" round="20" @close="close">
			<view class="show">
				<image class="rby_img" :src="'https://oss.robot-by.com/rby_img3.png?time='+timestamp" mode=""></image>
				<view class="show_nav">
					<image show-menu-by-longpress class="img" :src="serviceState==0?icons[5].url:icons[6].url" mode="">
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
		<u-popup :show="show1" mode="center" :safeAreaInsetBottom="false" round="20" @close="close">
			<view class="show1">
				<image class="rby_img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_show_bg.png"
					mode=""></image>
				<view class="show_nav">
					<view class="texts">
						<view class="text">
							当前小程序还未更新到最新版本，
						</view>
						<view class="text">
							请先关掉小程序，删除后重新进入体验全部功能哦
						</view>
					</view>
				</view>
				<!-- <view class="show_bottom">
					<view class="btn1">
						<u-button @click="gengxin" type="primary" color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)"
							shape="circle" text="立即更新"></u-button>
					</view>
				</view> -->
			</view>
		</u-popup>
		<footTabbar :navgatState="navgatState" @tabClick="tabClick"></footTabbar>
	</view>
</template>

<script>
	import {
		getHomeData,
		getUserData,
		wechat,
		douyin,
		getAdoptPoster,
	} from '@/js/request/api.js'
	import {
		getVersion
	} from "@/js/request/api2.js"
	import tricolor from "@/components/tricolor/index.vue"
	import footTabbar from "../components/tabbar.vue"
	export default {
		components: {
			footTabbar,
			tricolor
		},
		data() {
			return {
				isSelf: false,
				guideState: 1,
				navgatState: 0,
				infos: {
					banners: [{
						imageUrl: 'https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/homePage_swiper.png?time=' +
							Date.now(),
						contentId: 1
					}],
					contents: [],
					video: {
						url: ''
					}
				},
				timestamp: Date.now(),
				phoneCode: '',
				userInfo: {
					nickname: '点击登录'
				},
				icons: [{
						name: "rby_img1",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rby_img1.png"
					},
					{
						name: "bg_dian",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/bg_dian.png"
					},
					{
						name: "service",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/service.png"
					},
					{
						name: "user",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/user.png"
					},
					{
						name: "rby_img3",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rby_img3.png"
					},
					{
						name: "wx",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/wx.png"
					},
					{
						name: "dy",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/dy.png"
					},
					{
						name: "homePage_adopt.png",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/homePage_adopt.png"
					},
				],
				btnState1: true,
				login_btn: false,
				loginState: 0,
				show: false,
				show1: false,
				serviceState: 0,
				videoState: true,
				visitsCount: 0,
				adoptState: false,
				adoptStatus: 0,
				orderNumber: '',
				orderId: "",
				giftStatus: "",
				tricolorState: false,

				version: "",
			}
		},
		onLoad(option) {
			this.version = uni.getStorageSync('version')
			if (uni.getStorageSync('phone') != '') {
				uni.removeStorageSync('isTourist');
			}
			if (uni.getStorageSync('platform') == 'wx') {
				this.serviceState = 0
			} else {
				this.serviceState = 1
			}
			if (option.isSelf != undefined) {
				this.isSelf = option.isSelf
			}
			this.guideState = uni.getStorageSync('guideState')
			this.getVersion()
			// this.init();
		},
		onShareAppMessage(res) {
			return {
				title: '二白机器人，你的生活陪伴小搭子。',
				path: '/pages/tabbar/homePage'
			}
		},
		onShow() {
			var visitsCount = this.visitsCount;
			if (visitsCount > 0) {
				this.init();
			}
			this.visitsCount = visitsCount + 1;
		},
		methods: {
			getVersion() {
				let data = {
					name: uni.getStorageSync('vsesionKey')
				}
				getVersion(data).then(res => {
					if (res.success) {
						if (res.result.content == this.version) {
							this.init()
						} else {
							this.show1 = true
						}
					}
				}).catch(err => {
					console.log(err);
					this.show1 = true
				})
			},
			getPhone(datas) {
				if (datas.detail.errMsg == "getPhoneNumber:ok") {
					this.loginState = 0
					this.phoneCode = datas.detail.code
					this.login_btn = true
					uni.removeStorageSync('isTourist')
				} else {
					this.loginState = 1
				}
			},
			login() {
				let that = this;
				this.login_btn = false
				if (this.loginState == 0) {
					uni.showLoading({
						title: '登录中...',
					});
				}
				if (uni.getStorageSync('platform') == 'wx') {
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
										that.wxLogin(date)
									}
								}
							})
						}
					});
				} else {
					uni.login({
						provider: 'toutiao',
						success(codeData) {
							uni.showLoading({
								title: '登录中'
							});
							let date = {
								code: codeData.code,
							}
							that.dyLogin(date)
						}
					})
				}
			},
			wxLogin(datas) {
				let data = {
					code: datas.code,
					encryptedData: datas.encryptedData,
					iv: datas.iv,
					phoneCode: this.phoneCode
				}
				if (this.phoneCode != '') {
					data.phoneCode = this.phoneCode
				}
				wechat(data).then((res) => {
					if (res.code == 200) {
						uni.setStorageSync('token', res.data.token)
						if (this.loginState == 0) {
							uni.hideLoading();
							uni.showToast({
								title: '登录成功',
								duration: 2000
							});
							uni.setStorageSync('isTourist', false)
						} else {
							uni.setStorageSync('isTourist', true)
						}
						this.init()
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			dyLogin(datas) {
				let data = {
					code: datas.code,
				}
				douyin(data).then((res) => {
					if (res.code == 200) {
						uni.hideLoading();
						uni.setStorageSync('token', res.data.token)
						uni.showToast({
							title: '登录成功',
							duration: 2000
						});
						this.init()
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			init() {
				this.getHomeData()
			},
			getUserData() {
				let data = {
					page: 1,
					size: 100
				}
				getUserData(data).then((res) => {
					if (res.code == 200) {
						if (this.loginState == 0) {
							this.userInfo = res.data.userInfo
							uni.setStorageSync('userId', res.data.userInfo.userId)
							uni.setStorageSync('phone', res.data.userInfo.mobile)
						} else {
							this.userInfo.nickname = '点击登录'
						}
						if (uni.getStorageSync('phone') != '') {
							uni.removeStorageSync('isTourist');
						}
						let length = 0
						// const arr = res.data.orders.filter(order => order.statusId == "1" || order.statusId ==
						// 	"2" || order.statusId == "3" || order.statusId == "7");
						const filteredOrders = res.data.orders.filter(order => order.orderNumber !== null && order
							.orderNumber !== '');
						const filteredOrders1 = filteredOrders.filter(order => order.giftStatus != 2);
						if (filteredOrders1.length > 0) {
							this.adoptState = true
							length = filteredOrders1.length
						}
						const adoptStatusOneOrders = filteredOrders1.filter(order => order.adoptStatus === 1);
						if (adoptStatusOneOrders.length > 0) {
							if (length == adoptStatusOneOrders.length) {
								this.orderNumber = adoptStatusOneOrders[adoptStatusOneOrders.length - 1]
									.orderNumber
							}
							// 获取最后一个adoptStatus为1的订单
							const lastAdoptStatusOneOrder = adoptStatusOneOrders[adoptStatusOneOrders
								.length - 1];
							this.getAdoptPoster(lastAdoptStatusOneOrder.orderNumber)
						}
						const adoptStatusZeroOrders = filteredOrders1.filter(order => order.adoptStatus ===
							0);
						if (adoptStatusZeroOrders.length > 0) {
							this.adoptStatus = 0
							this.orderNumber = adoptStatusZeroOrders[0].orderNumber
							this.orderId = adoptStatusZeroOrders[0].orderId
							this.giftStatus = adoptStatusZeroOrders[0].giftStatus
						} else {
							this.adoptStatus = 1
						}

						this.btnState1 = false
						this.login_btn = false
					} else {
						this.btnState1 = true
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			getAdoptPoster(orderNumber) {
				let data = {
					orderNumber: String(orderNumber)
				}
				getAdoptPoster(data).then(res => {
					if (res.code == 200) {
						if (uni.getStorageSync('guideState') == '') {
							uni.setStorageSync('guideState', 0)
						}
						uni.setStorageSync('colors', res.data.robotColour.split(','))
						this.tricolorState = true
					}
				}).catch(err => {
					console.log(err);
				})
			},
			changeGuideState() {
				uni.setStorageSync('guideState', 1)
				this.guideState = 1
			},
			getHomeData() {
				getHomeData().then((res) => {
					if (res.code == 200) {
						this.infos = res.data
						this.infos.banners = res.data.banners
						this.btnState1 = false
						this.login_btn = false
						this.getUserData()
					} else {
						this.btnState1 = true
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},

			jumpToDetail(e) {
				uni.navigateTo({
					url: `/packageUser/pages/product/product?id=${this.infos.banners[e].contentId}`
				})
			},
			jumpToUer() {
				if (uni.getStorageSync('isTourist')) {
					this.$msg('授权登录后使用完整功能')
					return
				}
				uni.navigateTo({
					url: `/pages/tabbar/myPage`
				})
			},
			jumpToHistory() {
				if (this.adoptStatus == 0) {
					uni.navigateTo({
						url: `/packageUser/pages/adopt/history?orderNumber=${this.orderNumber}&state=0&orderId=${this.orderId}&giftStatus=${this.giftStatus}`
					})
				} else if (this.adoptStatus == 1) {
					uni.navigateTo({
						url: `/packageUser/pages/adopt/share?orderNumber=${this.orderNumber}&state=1`
					})
				}
			},
			gengxin() {
				this.show1 = false
				if (uni.canIUse('getUpdateManager')) {
					const updateManager = uni.getUpdateManager();

					updateManager.onCheckForUpdate(res => {
						if (res.hasUpdate) {
							// 检测到新版本，提示用户更新
							updateManager.onUpdateReady(() => {
								uni.showModal({
									title: '更新提示',
									content: '新版本已经准备好，是否重启应用？',
									success(res) {
										if (res.confirm) {
											// 用户确认更新，应用新版本并重启
											updateManager.applyUpdate();
										}
									}
								});
							});

							updateManager.onUpdateFailed(() => {
								// 新版本下载失败，提示用户
								uni.showModal({
									title: '提示',
									content: '新版本下载失败，请删除当前小程序后重新打开',
									showCancel: false
								});
							});
						}
					});
				} else {
					// 当前微信版本过低，提示用户升级
					uni.showModal({
						title: '提示',
						content: '当前微信版本过低，可能无法使用该功能，请升级到最新版本后重试',
						showCancel: false
					});
				}
			},
			close() {
				this.show = false
			},
			changeVideo() {
				this.videoState = false
			},
			changeVideo1() {
				this.videoState = true
			},
			tabClick(data) {
				this.navgatState = data
			},
		}

	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 60rpx;
		position: relative;
		overflow-x: hidden;

		.tricolor {
			position: absolute;
			top: -280rpx;
			left: -30rpx;
		}

		.header {
			margin-bottom: 150rpx;

			.header_head {
				display: flex;
				align-items: baseline;
				justify-content: space-between;
				margin-bottom: 30rpx;

				.left {
					position: relative;

					.text {
						font-size: 58rpx;
						font-weight: 700;
						color: #89baff;
					}

					.name {
						font-size: 42rpx;
						font-weight: 500;
						margin-bottom: 20rpx;
					}

					.text1 {
						font-size: 22rpx;
						font-weight: 400;
						color: #9da5ad;
						margin-top: 90rpx;
					}

					.img {
						width: 295rpx;
						height: 275rpx;
						position: absolute;
						top: -70rpx;
						left: 90rpx;
					}
				}

				.right {
					display: flex;
					align-items: center;

					.item {
						display: flex;
						align-items: center;
						flex-direction: column;
						justify-content: center;
						margin-left: 30rpx;

						.img {
							width: 40rpx;
							height: 40rpx;
							padding: 10rpx;
							border-radius: 50rpx;
							margin-bottom: 10rpx;
							border: 1px solid rgba(194, 194, 194, 0.6);
						}

						.text {
							color: #777b81;
							font-size: 22rpx;
						}
					}
				}
			}

			.adopt {
				.img {
					width: 100%;
					margin-bottom: 40rpx;
				}
			}

			::v-deep .u-swiper {
				background-color: #0a0821 !important;
			}
		}

		.nav {
			.nav_head {
				.name {
					display: flex;
					align-items: center;
					font-size: 42rpx;
					font-weight: 700;
					margin-bottom: 10rpx;

					.text1 {
						color: #6ba9ff;
					}
				}

				.detail {
					font-size: 26rpx;
					color: #999999;
				}
			}

			.list {
				margin-top: 70rpx;
				margin-bottom: 160rpx;

				.img {
					width: 100%;
				}
			}

			.video {
				margin-top: 30rpx;

				.vid {
					width: 100%;
					height: 420rpx;
					border: 1px solid #69687c;
					border-radius: 40rpx;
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

		.login1 {
			width: 200rpx;
			height: 140rpx;
			position: absolute;
			top: 50rpx;
			left: 60rpx;
			z-index: 99;

			::v-deep .u-button {
				width: 100% !important;
				height: 100% !important;
				background-color: #fff0 !important;
				border-color: #fff0 !important;
			}
		}

		.login_btn {
			background-color: rgba(0, 0, 0, 0.8);
			width: 100%;
			height: 100%;
			position: absolute;
			top: 0;
			left: 0;
			z-index: 100;

			.btn {
				width: 100%;
				height: 100%;

				::v-deep .u-button {
					width: 200rpx !important;
					height: 80rpx !important;
					position: absolute;
					top: calc(50% - 40rpx);
					left: calc(50% - 100rpx);
				}
			}
		}

		.guideImg {
			width: 270rpx;
			height: 80rpx;
			position: fixed;
			bottom: 150rpx;
			left: calc(50% - 140rpx);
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

		.show1 {
			width: 550rpx;
			height: 350rpx;
			padding: 40rpx;
			box-sizing: border-box;
			position: relative;

			.rby_img {
				width: 300rpx;
				height: 370rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 135rpx);
			}

			.show_nav {
				width: 100%;
				border-radius: 40rpx;
				background-color: #FFF;
				display: flex;
				align-items: center;
				flex-direction: column;
				position: absolute;
				z-index: 100;
				top: 0rpx;
				left: 0;
				padding-top: 100rpx;

				.texts {
					margin-bottom: 80rpx;
					padding: 0 30rpx;
					text-align: center;

					.text {
						font-size: 30rpx;
						font-weight: 600rpx;
						color: rgba(0, 0, 0, 0.8);
					}
				}

			}

			.show_bottom {
				width: calc(100% - 80rpx);
				position: absolute;
				bottom: 40rpx;
				left: 40rpx;
				z-index: 100;
				display: flex;
				align-items: center;
				justify-content: center;

				::v-deep .u-button {
					width: 220rpx !important;
					height: 90rpx !important;
				}

				.btn {
					::v-deep .u-button {
						border: 1rpx solid #8C5BEB !important;
					}

					::v-deep .u-button__text {
						color: #000;
					}
				}
			}
		}
	}
</style>