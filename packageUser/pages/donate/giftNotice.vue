<template>
	<view class="content">
		<view class="header">
			<view class="header_item" @click="jumpToList()">
				<view class="left">
					<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/rby_img5.png.png"
						mode="heightFix"></image>
				</view>
				<view class="right">
					<view class="infos">
						<view class="order_num">
							订单号 {{info.order.orderNo}}
						</view>
						<view class="state">
							<view class="text">
								二白MINI机器人
							</view>
							<!-- :class="item.items[0].productVersion =='限定版'?'version1':''" -->
							<view class="version">
								{{info.items[0].productVersion}}
							</view>
						</view>
						<view class="orderNumber" v-if="info.order.orderNumber != null">
							RBY-{{info.order.orderNumber}}
						</view>
					</view>
					<view class="icon">
						<u-icon name="arrow-right" color="#FFFFFF99"></u-icon>
					</view>
				</view>
			</view>
		</view>
		<view class="nav">
			<view class="nav_head">
				<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/star.png" mode=""></image>
				<view class="text">
					赠送步骤详解
				</view>
				<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/star1.png" mode=""></image>
			</view>
			<view class="nav_item">
				<view class="title">
					赠送步骤
				</view>
				<view class="texts">
					<view class="text">
						1. 点击下方【赠送给好友】按钮
					</view>
					<view class="text">
						2. 分享给微信好友并<text>告知安全密钥（密钥自动复制）</text>
					</view>
					<view class="text">
						3. 好友填写密钥即可收下礼物
					</view>
					<view class="text">
						4. 等待发货（发货前地址可修改）
					</view>
				</view>
			</view>
			<view class="nav_item">
				<view class="title">
					赠送注意事项
				</view>
				<view class="texts">
					<view class="text">
						1. 好友超过24小时未领取赠送将被取消，如有需要可重新发起赠送。
					</view>
					<view class="text">
						2. 可提醒好友 <text>先复制密钥再打开小程序，</text> 密钥输错5次将无法领取，需要重新发起赠送。
					</view>
					<view class="text">
						3. 好友领取礼物后在发货前都可修改收货地址（海外地址需联系客服）。
					</view>
					<view class="text">
						4. 赠送给好友需要获取您的微信头像和昵称，请点击“赠送给好友”进行授权。
					</view>
					<view class="text">
						5. 为保护个人隐私，赠送成功后，您将无法看到订单的收货地址和进度等信息。
					</view>
				</view>
			</view>
		</view>
		<view class="footer">
			<u-button type="primary" @click="createGift" shape="circle" text="赠送给好友"></u-button>
			<view class="login" v-if="authorizationState == 0&&state == 0">
				<button class="btn" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
				</button>
			</view>
			<view class="login" v-if="authorizationState == 1&&state == 0">
				<input :adjust-position="false" type="nickname" v-model="value" @change="onNicknameChange" />
			</view>
		</view>
		<u-popup :show="show" mode="center" :safeAreaInsetBottom="false" round="20">
			<view class="show">
				<image class="rby_img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/rbg_img1.png" mode="">
				</image>
				<image class="rby_img1" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/keys.png" mode="">
				</image>
				<image class="show_bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/show_bg1.png" mode="">
				</image>
				<view class="show_nav">
					<view class="title">
						专属密钥
					</view>
					<view class="texts">
						<view class="text">
							好友需要你的密钥，才能收下礼物哦
						</view>
						<view class="text">
							快复制密钥并转发给你的好友吧~
						</view>
					</view>
					<view class="key">
						{{giftKey}}
					</view>
				</view>
				<view class="show_bottom">
					<u-button open-type="share" @click="fenxiang" type="primary" shape="circle"
						text="复制密钥并转发"></u-button>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show1" mode="center" round="20" @close="show1 = false">
			<view class="show">
				<image class="rby_img2" :class="stateIndex==1?'rby_img3':''"
					:src="stateIndex==0?states[0].url:stateIndex==1?states[1].url:states[2].url" mode=""></image>
				<image class="show_bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/show_bg1.png" mode="">
				</image>
				<view class="show_nav">
					<view class="title">
						{{stateIndex==0?states[0].name:stateIndex==1?states[1].name:states[2].name}}
					</view>
					<view class="texts">
						<view class="text">
							{{stateIndex==0?states[0].text:stateIndex==1?states[1].text:states[2].text}}
						</view>
						<view class="text">
							{{stateIndex==0?states[0].text1:stateIndex==1?states[1].text1:states[2].text1}}
						</view>
					</view>
					<image v-if="stateIndex == 0" class="img"
						src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/show_img.png" mode=""></image>
					<image v-if="stateIndex == 1" class="img"
						src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/show_img1.png" mode=""></image>
				</view>
				<view class="show_bottom">
					<u-button v-if="stateIndex != 2" @click="closeShow" type="primary" shape="circle"
						text="我知道啦"></u-button>
					<u-button v-else @click="closeShow" type="primary" shape="circle" text="重新发送"></u-button>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		getOrderDetail,
		giftOrder,
		createGift
	} from '@/js/request/api.js'
	export default {
		data() {
			return {
				state: 0,
				orderId: '',
				info: {
					items: [{
						productName: "创始版",

					}],
					order: {
						orderNo: "",
						orderNumber: null
					}
				},
				giftKey: "",
				giftId: "",
				expireTimeTs: "",
				stateIndex: 0,
				states: [{
						name: "好友未领取",
						text: "好友还没有领取你的礼物哦",
						text1: "快去提醒他抓紧领取吧~",
						url: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/rby_img2.png'
					},
					{
						name: "好友已领取",
						text: "你的好友已经领取你的礼物啦",
						text1: "快去和他交流养二白的经验吧",
						url: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/rby_img.png'
					},
					{
						name: "订单已失效",
						text: "订单由于超时未领取",
						text1: "已经失效啦",
						url: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/rby_img2.png'
					},
				],
				show: false,
				show1: false,
				authorizationState: 0,
				nickname: "",
				avatarUrl: "",
			}
		},
		onLoad(option) {
			if (option.state != undefined) {
				this.state = option.state
			}
			if (option.orderId != undefined) {
				this.orderId = option.orderId
				this.getOrderDetail()
				this.giftOrder()
			}
		},
		onShareAppMessage() {
			return {
				title: 'Hi～送你一份可爱的礼物，快来看看吧~',
				path: `/packageUser/pages/donate/gift?orderId=${this.orderId}&expireTimeTs=${this.expireTimeTs}&giftId=${this.giftId}&userId=${uni.getStorageSync('userId')}&orderNumber=${this.info.order.orderNumber}&version=${this.info.items[0].productVersion}&versionId=${this.info.items[0].productId}`, // 可带参数
				imageUrl: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/gift1.png"
			};
		},
		methods: {
			getOrderDetail() {
				let data = {
					orderId: this.orderId
				}
				getOrderDetail(data).then(res => {
					if (res.code == 200) {
						this.info = res.data
					} else {
						this.$msg(res.message)
						setTimeout(() => {
							uni.navigateBack()
						}, 1500)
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
						let giftList = res.data
						if (giftList[0].status == 0) {
							this.stateIndex = 0
						} else if (giftList[0].status == 1) {
							this.stateIndex = 1
						} else if (giftList[0].status == 2 || giftList[0].status == 3) {
							this.stateIndex = 2
						}
						if (this.state != 0) {
							this.show1 = true
						}
					}
				}).catch(err => {
					console.log(err);
				})
			},
			createGift() {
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
					orderId: this.orderId,
					senderWxAvatar: this.avatarUrl,
					senderWxNickname: this.nickname,
					userId: uni.getStorageSync('userId'),
				}
				createGift(data).then(res => {
					if (res.code == 200) {
						this.giftKey = res.data.giftKey
						this.expireTimeTs = res.data.expireTimeTs
						this.giftId = res.data.id
						this.show = true
					} else {
						this.$msg(res.message)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			onChooseAvatar(e) {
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
			jumpToList() {
				uni.navigateTo({
					url: '/packageUser/pages/donate/chooseOrder'
				})
			},
			fuzhi() {
				uni.setClipboardData({
					data: this.giftKey, // 要复制的文本
					success: () => {
						this.$msg('复制成功')
						setTimeout(() => {
							this.saveToAlbum()
						}, 2000)
					},
					fail: (err) => {
						this.$msg('复制失败')
					}
				});
			},
			closeShow() {
				if (this.state != 0) {
					if (this.stateIndex == 1) {
						uni.redirectTo({
							url: '/pages/tabbar/homePage'
						})
					} else {
						this.show1 = false
					}
				}
			},
			fenxiang() {
				this.fuzhi()

			},
			async saveToAlbum() {

			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		.header {
			.header_item {
				height: 210rpx;
				display: flex;
				align-items: center;
				overflow: hidden;
				border-radius: 30rpx;
				background-color: #24223e;

				.left {
					height: 210rpx;
					border-top-left-radius: 30rpx;
					border-bottom-left-radius: 30rpx;
					background-color: rgba(0, 91, 218, 1);
					padding: 0 20rpx;

					.img {
						height: 210rpx;
					}
				}

				.right {
					width: calc(100% - 110rpx);
					height: 100%;
					padding: 30rpx 30rpx 30rpx 40rpx;
					box-sizing: border-box;
					display: flex;
					align-items: center;
					justify-content: space-between;
					position: relative;

					.adoptState {
						width: 160rpx;
						height: 50rpx;
						line-height: 50rpx;
						font-size: 26rpx;
						font-weight: bold;
						text-align: center;
						position: absolute;
						top: 0;
						right: 0;
						background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adoptState.png');
						background-repeat: no-repeat;
						background-size: 100% 100%;
					}

					.infos {
						color: #FFF;

						.order_num {
							font-size: 18rpx;
						}

						.state {
							display: flex;
							align-items: center;
							margin-top: 20rpx;
							margin-bottom: 25rpx;

							.text {
								font-size: 28rpx;
								font-weight: 800;
								margin-right: 10rpx;
							}

							.version {
								font-size: 20rpx;
								padding: 0 10rpx;
								background-color: #005bda;
							}

							.version1 {
								background-color: #6901da;
							}
						}

						.orderNumber {
							width: 150rpx;
							height: 50rpx;
							line-height: 50rpx;
							border-radius: 100rpx;
							background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/no_bg.png');
							background-repeat: no-repeat;
							background-size: 100% 100%;
							text-align: center;
							font-size: 22rpx;
							color: #000;
						}
					}
				}
			}
		}

		.nav {
			padding: 40rpx;
			border-radius: 30rpx;
			background-color: #e0eeff;
			margin-top: 40rpx;
			margin-bottom: 60rpx;

			.nav_head {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-bottom: 40rpx;

				.img {
					width: 35rpx;
					height: 30rpx;
				}

				.text {
					font-size: 30rpx;
					font-weight: 800;
					color: #0F2250;
					margin: 0 20rpx;
					
				}
			}

			.nav_item {
				padding: 30rpx;
				color: #0F2250;
				border-radius: 30rpx;
				background-color: #FFF;
				margin-bottom: 30rpx;

				.title {
					font-size: 26rpx;
					font-weight: 600;
					margin-bottom: 20rpx;
				}

				.texts {
					.text {
						font-size: 22rpx;
						font-weight: 300;
						text {
							font-weight: bold;
						}
					}
				}
			}
		}

		.footer {
			display: flex;
			align-items: center;
			justify-content: center;
			position: relative;

			::v-deep .u-button {
				width: 330rpx !important;
				height: 80rpx !important;
			}

			.login {
				width: 100% !important;
				height: 80rpx !important;
				position: absolute;
				top: 0;
				left: 0;
				z-index: 99;

				.btn {
					border: none !important;
				}

				::v-deep button {
					width: 100% !important;
					height: 80rpx !important;
					background-color: #fff0 !important;
					border: none !important;
				}

				::v-deep button::after {
					width: 100% !important;
					height: 80rpx !important;
					background-color: #fff0 !important;
					border: none !important;
				}

				::v-deep input {
					width: 100% !important;
					height: 80rpx !important;
					background-color: #fff0 !important;
					border: none !important;
					color: #fff0 !important;
				}
			}
		}



		.show {
			width: 550rpx;
			height: 575rpx;
			padding: 40rpx;
			box-sizing: border-box;
			position: relative;

			.rby_img {
				width: 220rpx;
				height: 350rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 110rpx);
			}

			.rby_img1 {
				width: 100rpx;
				height: 100rpx;
				position: absolute;
				top: -110rpx;
				left: calc(50% - -46rpx);
			}

			.rby_img2 {
				width: 160rpx;
				height: 350rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 80rpx);
			}

			.rby_img3 {
				width: 320rpx;
				height: 350rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 160rpx);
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
					margin-bottom: 60rpx;

					.text {
						font-size: 30rpx;
						font-weight: 400rpx;
						color: #0F2250E5;
						text-align: center;
					}
				}

				.key {
					font-size: 70rpx;
					font-weight: 700;
					color: #0F2250;
				}

				.img {
					width: 100rpx;
					height: 100rpx;
				}

			}

			.show_bottom {
				width: calc(100% - 80rpx);
				position: absolute;
				bottom: 40rpx;
				left: 40rpx;
				z-index: 10000;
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

			.show_bottom1 {
				justify-content: center;
			}
		}
	}
</style>