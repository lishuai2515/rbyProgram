<template>
	<view class="content">
		<view class="header">
			<image class="active" :src="image" mode=""></image>
			<view class="texts">
				<view class="text">
					Hi～为你准备了一份
				</view>
				<view class="text1">
					可爱的礼物
				</view>
			</view>
			<view class="texts1">
				<view class="text">
					希望ta可以在生活中陪伴你治愈你，快点打开吧
				</view>
			</view>
		</view>
		<view class="nav">
			<view class="nav_item1" v-if="pageState == 0">
				<image class="img" v-if="videoState==0"
					src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/gift.png" mode="">
				</image>
				<video class="video" @ended="videoEnd" v-if="videoState==1" v-show="isShow" object-fit="fill"
					:muted="true" :controls="false" :show-progress="false" :autoplay="true"
					src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/donghua.mp4"></video>
				<image class="img" v-if="videoState==2"
					src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/donghua2.png" mode="">
				</image>
				<view class="button" @click="claim" v-if="videoState != 1">
					<image class="img1" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/button_img.png"
						mode=""></image>
				</view>
			</view>
			<view class="nav_item2" v-else>
				<image class="rby" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/rby_img3.png" mode="">
				</image>
				<view class="infos">
					<image class="star" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/star2.png" mode="">
					</image>
					<view class="left">
						<view class="name">
							二白MINI机器人
						</view>
						<view class="tabs">
							<view class="version">
								{{info.version}}
							</view>
							<view class="orderNumber" v-if="info.orderNumber != 'null'">
								RBY-{{info.orderNumber}}
							</view>
						</view>
					</view>
					<view class="right" @click="jumpToProduct">
						<view class="text">
							了解更多
						</view>
						<u-icon name="arrow-right" color="#FFFFFF99"></u-icon>
					</view>
				</view>
				<view class="codes">
					<view class="text">
						输入安全密钥
					</view>
					<view class="code">
						<yi-code maxlength="4" :focus="false" @onComplete="complete" @onChange="change"></yi-code>
					</view>
				</view>
				<view class="footer">
					<view class="btn" @click="claimGift" v-if="btnState == 0">
						<view class="text">
							立即收下
						</view>
						<u-count-down :time="downTime" format="HH:mm:ss" autoStart millisecond @change="onChange">
							<view class="time">
								<text class="time__item">{{ timeData.hours>9?timeData.hours:'0'+timeData.hours}}:</text>
								<text
									class="time__item">{{ timeData.minutes>9?timeData.minutes:"0"+timeData.minutes }}:</text>
								<text
									class="time__item">{{ timeData.seconds>9?timeData.seconds:"0"+timeData.seconds }}</text>
							</view>
						</u-count-down>
						<view class="login1" v-if="authorizationState == 0&&pageState == 1">
							<button open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
							</button>
						</view>
						<view class="login1" v-if="authorizationState == 1&&pageState == 1">
							<input :adjust-position="false" type="nickname" v-model="value"
								@change="onNicknameChange" />
						</view>
					</view>
					<view class="btn btn1" v-if="btnState == 1">
						<view class="text">
							立即收下
						</view>
						<u-count-down :time="downTime" format="HH:mm:ss" autoStart millisecond @change="onChange">
							<view class="time">
								<text class="time__item">{{ timeData.hours>9?timeData.hours:'0'+timeData.hours}}:</text>
								<text
									class="time__item">{{ timeData.minutes>9?timeData.minutes:"0"+timeData.minutes }}:</text>
								<text
									class="time__item">{{ timeData.seconds>9?timeData.seconds:"0"+timeData.seconds }}</text>
							</view>
						</u-count-down>
					</view>
					<view class="btn btn1 btn2" v-if="btnState == 2">
						<view class="text">
							礼物已超时
						</view>
					</view>

				</view>
				<view class="title">
					收货地址在发货前可随时修改，超时未领取礼物将失效
				</view>
			</view>
		</view>
		<view class="login" v-if="loginState == 0">
			<u-button @click="login"></u-button>
		</view>
		<view class="login" v-if="loginState == 1">
			<u-button @getphonenumber="getPhone" open-type="getPhoneNumber"></u-button>
		</view>
		<u-popup :show="show" mode="center" :safeAreaInsetBottom="false" round="20" @close="show = false">
			<view class="show">
				<image class="rby_img" :class="state==1?'rby_img1':''"
					:src="state==0?states[0].url:state==1?states[1].url:states[2].url" mode=""></image>
				<image class="show_bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/show_bg1.png" mode="">
				</image>
				<view class="show_nav">
					<view class="title">
						{{state==0?states[0].name:state==1?states[1].name:''}}
					</view>
					<view class="texts">
						<view class="text">
							{{state==0?states[0].text:state==1?states[1].text:''}}
						</view>
						<view class="text">
							{{state==0?states[0].text1:state==1?states[1].text1:''}}
						</view>
					</view>
				</view>
				<view class="show_bottom">
					<u-button v-if="state == 0" @click="jumpToDetail" type="primary" shape="circle"
						text="去查看"></u-button>
					<u-button v-else @click="show =false" type="primary" shape="circle" text="再次输入"></u-button>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show1" mode="center" round="20" @close="show1 = false">
			<view class="show">
				<image class="rby_img1" :src="states[1].url" mode=""></image>
				<image class="show_bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/show_bg1.png" mode="">
				</image>
				<view class="show_nav">
					<view class="title">
						礼物已超时
					</view>
					<view class="texts">
						<view class="text">
							当前礼物已超时
						</view>
						<view class="text">
							请联系朋友确认哦~
						</view>
					</view>
				</view>
				<view class="show_bottom">
					<!-- <u-button v-else type="primary" shape="circle" text="再次输入"></u-button> -->
				</view>
			</view>
		</u-popup>
		<u-popup :show="show2" mode="center" :safeAreaInsetBottom="false" round="20" @close="close">
			<view class="show show1">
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
	</view>
</template>

<script>
	import {
		claimGift,
		wechat,
		douyin,
		update,
		fileUpdate,
		giftOrder,
	} from '@/js/request/api.js'
	import {
		getVersion
	} from "@/js/request/api2.js"
	export default {
		data() {
			return {
				videoState: 0,
				isShow: false,
				image: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/rbyImg.png",
				pageState: 0,
				orderId: "",
				giftId: "",
				expireTimeTs: 0,
				downTime: 0,
				timeData: {},
				btnState: 0,
				code: "",
				nickname: "",
				avatarUrl: "",
				wxOpenId: "",
				value: "",
				timestamp: Date.now(),
				authorizationState: 0,
				info: {
					orderNumber: 'null',
					version: "",
					versionId: ""
				},

				loginState: 0,
				phoneCode: "",

				show: false,
				show1: false,
				show2: false,
				state: 1,
				states: [{
						name: "礼物领取成功",
						text: "恭喜你，拥有二白Mini啦",
						text1: "快去个人主页查看，开始领养吧~",
						url: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/rby_img.png'
					},
					{
						name: "密钥错误",
						text: "密钥输入错误了哟。",
						text1: "可以检查下再输入~",
						url: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/rby_img2.png'
					},
				],

				serviceState: 0,
				version: "",
			}
		},
		onLoad(option) {
			console.log(option);
			this.version = uni.getStorageSync('version')
			let nowTime = Date.now();
			if (option.orderId != undefined) {
				this.orderId = option.orderId
			}
			if (option.giftId != undefined) {
				this.giftId = option.giftId
			}
			if (option.orderNumber != undefined) {
				this.info.orderNumber = option.orderNumber
			}
			if (option.version != undefined) {
				this.info.version = option.version
			}
			if (option.versionId != undefined) {
				this.info.versionId = option.versionId
			}
			if (option.userId != undefined) {
				this.info.userId = option.userId
			}
			if (option.expireTimeTs != undefined) {
				this.expireTimeTs = option.expireTimeTs
				if (this.expireTimeTs > nowTime) {
					this.btnState = 0
					this.downTime = Number(this.expireTimeTs) - Number(nowTime)
					if (this.code == '') {
						this.btnState = 1
					}
				} else {
					this.btnState = 2
					this.show1 = true
				}
			}
			if (option.userId != undefined) {
				if (option.userId == uni.getStorageSync('userId')) {
					uni.redirectTo({
						url: `/packageUser/pages/donate/giftNotice?orderId=${this.orderId}&state=2`
					})
					return
				}
			}
			this.init()

		},
		methods: {
			init() {
				this.getVersion()
				this.giftOrder()
			},
			getVersion() {
				let data = {
					name: uni.getStorageSync('vsesionKey')
				}
				getVersion(data).then(res => {
					if (res.success) {
						if (res.result.content != this.version) {
							this.show2 = true
						}
					}
				}).catch(err => {
					console.log(err);
				})
			},
			giftOrder() {
				let data = {
					orderId: this.orderId
				}
				giftOrder(data).then(res => {
					if (res.code == 200) {
						if (res.data[0].status != 0) {
							this.$msg('该礼物已失效')
							setTimeout(() => {
								uni.redirectTo({
									url: '/pages/tabbar/homePage'
								})
							}, 1500)
						}
						this.image = res.data[0].senderWxAvatar
					}
				}).catch(err => {
					console.log(err);
				})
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
									} else {
										that.dyLogin(date)
									}
								}
							})
						}
					});
				} else {
					uni.login({
						provider: 'toutiao',
						success(codeData) {
							console.log(codeData)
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
			getPhone(datas) {
				if (datas.detail.errMsg == "getPhoneNumber:ok") {
					this.loginState = 2
					this.phoneCode = datas.detail.code
				} else {
					this.loginState = 0
					this.$msg("请先授权手机号")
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
						uni.setStorageSync('userId', res.data.userId)
						if (res.data.userId == this.info.userId) {
							uni.redirectTo({
								url: `/packageUser/pages/donate/giftNotice?orderId=${this.orderId}&state=1`
							})
							return
						}
						this.wxOpenId = res.data.wxOpenId
						if (this.loginState == 0) {
							uni.hideLoading();
							uni.showToast({
								title: '登录成功',
								duration: 2000
							});
							this.loginState = 1
							uni.setStorageSync('isTourist', false)
						} else {
							uni.setStorageSync('isTourist', true)
						}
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
						// this.init()
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			onChooseAvatar(e) {
				console.log(e);
				var that = this
				uni.uploadFile({
					url: 'https://shop.robot-by.com/api/api/file/upload', //仅为示例，非真实的接口地址
					filePath: e.detail.avatarUrl,
					name: 'file',
					header: {
						'Content-Type': 'Content-Type: multipart/form-data;'
					},
					success: (uploadFileRes) => {
						that.avatarUrl = JSON.parse(uploadFileRes.data).data.fileUrl
						if(that.nickname == '') {
							that.authorizationState = 1
						}else {
							that.authorizationState = 2
						}
						that.$msg('头像选择成功')
					}
				});
			},
			onNicknameChange(e) {
				this.nickname = e.detail.value;
				this.authorizationState = 2
			},
			update() {
				let data = {
					nickname: this.nickname,
					avatar: this.avatarUrl
				}
				update(data).then(res => {}).catch(err => {
					console.log(err);
				})
			},
			claimGift() {
				if (this.avatarUrl == '') {
					this.authorizationState = 0
					this.$msg('请先点击获取头像')
					return
				}
				if (this.nickname == '') {
					this.authorizationState = 1
					this.$msg('请先点击获取昵称')
					return
				}
				let data = {
					giftKey: this.code,
					userId: uni.getStorageSync('userId'),
					wxAvatar: this.avatarUrl,
					wxNickname: this.nickname,
					wxOpenId: this.wxOpenId,
					giftId: this.giftId
				}
				claimGift(data).then(res => {
					if (res.code == 200) {
						if (!res.data) {
							this.state = 1
						} else {
							this.state = 0
						}
						this.show = true
					} else {
						this.$msg(res.message)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			jumpToDetail() {
				uni.redirectTo({
					// url: `/packageUser/pages/order/orderDetail?orderId=${this.orderId}`
					url: `/pages/tabbar/myPage`
				})
			},
			jumpToProduct() {
				uni.navigateTo({
					url: `/packageUser/pages/product/product?id=${this.info.versionId}`
				})
			},
			complete(code) {
				if (this.btnState != 2) {
					this.code = code
				}
			},
			change(code) {
				if (code.length == 4) {
					this.btnState = 0
				} else {
					this.btnState = 1
				}
			},
			onChange(e) {
				this.timeData = e
			},
			claim() {
				if (this.videoState == 0) {
					this.videoState = 1
					this.isShow = true
				} else if (this.videoState == 2) {
					this.pageState = 1
				}
			},
			videoEnd() {
				this.videoState = 2
				this.isShow = false
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 0;

		.header {
			width: 100%;
			height: 460rpx;
			background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/show_bg.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
			padding-top: 200rpx;
			box-sizing: border-box;
			display: flex;
			align-items: center;
			flex-direction: column;

			.active {
				width: 100rpx;
				height: 100rpx;
				border-radius: 200rpx;
				border: 1rpx solid #77FFAA;
				margin-bottom: 40rpx;
			}

			.texts {
				display: flex;
				align-items: center;
				font-size: 38rpx;
				font-weight: 800;

				.text1 {
					color: #77FFAA;
				}
			}

			.texts1 {
				font-size: 26rpx;
				font-weight: 300;
			}
		}

		.nav {
			padding: 0 30rpx;

			.nav_item1 {
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;

				.img {
					width: 720rpx;
					height: 720rpx;
					// height: 540rpx;
					margin-bottom: 100rpx;
				}

				.video {
					width: 720rpx;
					height: 720rpx;
					margin-bottom: 100rpx;
				}

				.button {
					.img1 {
						width: 280rpx;
						height: 120rpx;
					}
				}
			}

			.nav_item2 {
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;

				.rby {
					width: 450rpx;
					height: 680rpx;
				}

				.infos {
					width: 570rpx;
					background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/maobian.png');
					background-size: 100% 100%;
					background-repeat: no-repeat;
					display: flex;
					align-items: flex-end;
					justify-content: space-between;
					padding: 30rpx;
					box-sizing: border-box;
					margin-top: -70rpx;
					position: relative;
					margin-bottom: 40rpx;

					.star {
						width: 70rpx;
						height: 70rpx;
						position: absolute;
						top: -30rpx;
						right: 50rpx;
						transform: rotate(4deg);
					}

					.left {
						.name {
							font-size: 44rpx;
							font-weight: 700;
							margin-bottom: 10rpx;
						}

						.tabs {
							display: flex;
							align-items: center;

							.version {
								font-size: 20rpx;
								font-weight: 500;
								color: #FFF;
								background-color: #005BDA;
								padding: 6rpx 10rpx;
								margin-right: 10rpx;
								border-radius: 100rpx;
							}

							.orderNumber {
								padding: 6rpx 10rpx;
								border-radius: 100rpx;
								background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/no_bg.png');
								background-repeat: no-repeat;
								background-size: 100% 100%;
								text-align: center;
								font-size: 20rpx;
								color: #000;
							}
						}
					}

					.right {
						display: flex;
						align-items: center;

						.text {
							font-size: 26rpx;
							font-weight: 700;
							color: #FFFFFF99;
							margin-right: 10rpx;
						}
					}
				}

				.codes {
					width: 570rpx;
					padding: 20rpx 30rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					background-color: #cfe7ff;
					border-radius: 100rpx;
					margin-bottom: 40rpx;
					box-sizing: border-box;

					.text {
						font-size: 26rpx;
						color: #293E5B;
					}
				}

				.footer {

					.btn {
						width: 570rpx;
						height: 100rpx;
						border-radius: 100rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						color: #3D2E18;
						background: linear-gradient(94.35deg, #FFDFB4 7.06%, #FFCD89 100.96%);
						position: relative;

						.text {
							font-size: 28rpx;
							font-weight: 700;
							margin-right: 30rpx;
						}

						.time {
							.time__item {
								font-size: 28rpx;
								font-weight: 700;
							}
						}

						.login1 {
							width: 100%;
							height: 100rpx;
							position: absolute;
							top: 0;
							left: 0;
							z-index: 99;

							::v-deep .u-button {
								width: 100%;
								height: 100rpx;
								background-color: #fff0 !important;
								border: none !important;
							}

							::v-deep button {
								width: 100% !important;
								height: 100rpx;
								background-color: #fff0 !important;
								background-color: #fff0 !important;
								border: none !important;
							}

							::v-deep input {
								width: 100% !important;
								height: 100rpx;
								background-color: #fff0 !important;
								background-color: #fff0 !important;
								border-color: #fff0 !important;
								border: none !important;
							}
						}
					}

					.btn1 {
						color: #FFFFFF59;
						background: #514e75;
					}

					.btn2 {
						.text {
							margin-right: 0;
						}
					}
				}

				.title {
					font-size: 20rpx;
					color: #FFFFFF66;
					text-align: center;
					margin-top: 20rpx;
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

			::v-deep button {
				width: 100% !important;
				height: 100% !important;
				background-color: #fff0 !important;
				border-color: #fff0 !important;
			}

			::v-deep input {
				width: 100% !important;
				height: 100% !important;
				background-color: #fff0 !important;
				border-color: #fff0 !important;
				color: #fff0 !important;
			}
		}

		.show {
			width: 550rpx;
			height: 575rpx;
			padding: 40rpx;
			box-sizing: border-box;
			position: relative;

			.rby_img {
				width: 320rpx;
				height: 350rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 160rpx);
			}

			.rby_img1 {
				width: 160rpx;
				height: 350rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 80rpx);
			}

			.show_bg {
				width: 100%;
				height: 130rpx;
				position: absolute;
				top: -80rpx;
				left: 0;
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

				.title {
					font-size: 34rpx;
					color: #281725;
					font-weight: bold;
					margin-top: 30rpx;
					margin-bottom: 50rpx;
				}

				.texts {
					margin-top: 100rpx;

					.text {
						font-size: 30rpx;
						font-weight: 400rpx;
						color: #0F2250E5;
						text-align: center;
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
				justify-content: space-between;

				::v-deep .u-button {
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

		.show1 {
			height: 350rpx;

			.texts {
				padding: 0 30rpx;
			}
		}
	}
</style>