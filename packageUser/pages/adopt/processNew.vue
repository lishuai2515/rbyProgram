<template>
	<view class="content" :style="{'padding-buttom':bottomSafeHeight}">
		<image class="return" :style="{'top':buttonTop}" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png"
			mode="" @click="returnPage"></image>
		<view class="nav" :style="{'height':navHeight}">
			<view class="nav_head">
				<image class="picture"
					:src="'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/picture1.jpg?time='+timestamp" mode="">
				</image>
				<view class="texts">
					<view class="text">
						为方便大家更顺畅的挑选生命体，
					</view>
					<view class="text">
						请复制以下链接至浏览器打开
					</view>
					<view class="text">
						（推荐使用电脑端浏览器）
					</view>
				</view>
				<view class="chat_bubble">
					<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/chatImg.png" mode="">
					</image>
					<view class="txt" @click="fuzhi">
						{{webUrl}}
					</view>
				</view>
			</view>

			<view class="nav_footer">
				<view class="item">
					<view class="ipt">
						<u--input placeholder="请输入生命秘钥" border="surround" v-model="code"></u--input>
					</view>
					<view class="btn">
						<u-button text="验证" @click="getRobotSelectInfo"
							color="linear-gradient(270deg, #F6D5B4 0%, #EB72C2 28.85%, #EB72C2 64.9%, #8C5BEB 100%)"></u-button>
					</view>
				</view>
				<view class="infos">
					<view class="left">
						<view class="info_text">
							<view class="text" v-if="infos.rbyBirthday != ''">
								生日：
							</view>
							<view class="text1">
								{{infos.rbyBirthday}}
							</view>
						</view>
						<view class="info_text" v-if="infos.rbyBirthday != ''">
							<view class="text">
								初始性格：
							</view>
							<view class="text1">
								{{infos.specifyName}}
							</view>
						</view>
					</view>
					<view class="right">

					</view>
				</view>
			</view>
		</view>
		<view class="footer" :style="{'bottom':bottomSafeHeight}">
			<u-button :disabled="disabled" text="选好啦" @click="jumpToGuide"></u-button>
		</view>
		<u-popup :show="show" mode="center" :safeAreaInsetBottom="false" round="20" @close="close">
			<view class="show1">
				<image class="rby_img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_show_bg.png"
					mode=""></image>
				<view class="show_nav">
					<view class="title">
						信息确认
					</view>
					<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_show_img.png"
						mode="">
					</image>
					<view class="texts">
						<view class="text">
							哎呀，这个二白的生命体被人
						</view>
						<view class="text">
							抢先一步挑走啦，再去选一个吧
						</view>
					</view>
				</view>
				<view class="show_bottom">
					<view class="btn">
						<u-button @click="jumpToHome" type="primary" :plain="true"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="回到首页"></u-button>
					</view>
					<view class="btn1">
						<u-button @click="show = false" type="primary"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="重新选择"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		getRobotByKeyWord,
	} from "@/js/request/api.js"
	import {
		getRobotSelectInfo,

	} from "@/js/request/api2.js"
	import question from "../../components/question.vue"
	export default {
		components: {
			question,
		},
		data() {
			return {
				infos: {
					orderNumber: "",
					color: "",
					robotKeyword1: "",
					robotKeyword2: "",
					robotKeyword3: "",
					styleOfLanguage: "",
					rbyBirthday: '',
					specifyName: '',
					defaultCatchphrase: '',
					robotDate: '',
				},
				timestamp: Date.now(),
				code: '',
				disabled: true,
				buttonTop: 0,
				navHeight: 0,
				bottomSafeHeight: 0,
				show: false,
				webUrl: 'https://select.robot-by.com',
			}
		},
		onLoad(option) {
			const systemInfo = uni.getSystemInfoSync();
			const menuButtonInfo = uni.getMenuButtonBoundingClientRect();

			const statusBarHeight = systemInfo.statusBarHeight;
			const titleBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
			const navBarHeight = statusBarHeight + titleBarHeight;
			const bottomSafeHeight = systemInfo.safeAreaInsets?.bottom || systemInfo.windowBottom || 0;
			this.bottomSafeHeight = bottomSafeHeight + 'px'
			this.navHeight = 'calc(100vh - ' + (bottomSafeHeight * 2 + 340) + 'rpx)'

			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';
			if (option.orderNumber != undefined) {
				this.infos.orderNumber = option.orderNumber
			}
			if (option.state != undefined) {
				this.state = option.state
			}
			if (option.orderId != undefined) {
				this.orderId = option.orderId
			}
		},
		onShow() {},
		onHide() {},
		methods: {
			getRobotSelectInfo() {
				let data = {
					id: this.code
				}
				getRobotSelectInfo(data).then(res => {
					console.log(res)
					if (res.result == undefined) {
						this.$msg('验证失败')
					} else {
						this.infos.robotKeyword1 = res.result.content.robotKeyword1
						this.infos.robotKeyword2 = res.result.content.robotKeyword2
						this.infos.robotKeyword3 = res.result.content.robotKeyword3
						this.infos.styleOfLanguage = res.result.content.styleOfLanguage
						this.infos.rbyBirthday = res.result.content.rbyBirthday
						this.infos.specifyName = res.result.content.specifyName
						this.infos.defaultCatchphrase = res.result.content.defaultCatchphrase
						this.infos.color = res.result.content.color + ','
						this.infos.robotDate = res.result.content.rbyBirthday.split(" ")[0];
						this.disabled = false
						this.getRobotByKeyWord()
					}
				}).catch(err => {
					console.log(err)
				})
			},
			getRobotByKeyWord() {
				let data = {
					robotDate: this.infos.robotDate,
					robotKeyword1: this.infos.robotKeyword1,
					robotKeyword2: this.infos.robotKeyword2,
					robotKeyword3: this.infos.robotKeyword3,
					styleOfLanguage: this.infos.styleOfLanguage,
				}
				getRobotByKeyWord(data).then(res => {
					if (res.code == 200) {
						if (res.data.length != 0) {
							this.$msg('验证成功')
						} else {
							this.show = true
						}
					}
				}).catch(err => {
					console.log(err);
				})
			},
			jumpToGuide() {
				uni.setStorageSync(this.infos.orderNumber, JSON.stringify(this.infos))
				uni.redirectTo({
					url: `/packageUser/pages/adopt/guide?orderNumber=${this.infos.orderNumber}&state=${this.state}&orderId=${this.orderId}`
				});
			},
			returnPage() {
				uni.navigateBack()
			},
			jumpToHome() {
				uni.redirectTo({
					url: '/pages/tabbar/homePage'
				})
			},
			fuzhi() {
				uni.setClipboardData({
					data: this.webUrl, // 要复制的文本
					success: () => {
						this.$msg('复制成功')
					},
					fail: (err) => {
						this.$msg('复制失败')
					}
				});
			},
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			close() {
				this.show = true
			},
		},
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 40rpx;
		width: 100%;
		height: 100vh;
		background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/history_bg1.png');
		background-repeat: no-repeat;
		background-size: 100% 100vh;
		padding-top: 200rpx;
		position: relative;

		.return {
			width: 30rpx;
			height: 40rpx;
			padding-right: 40rpx;
			padding-bottom: 40rpx;
			padding-left: 20rpx;
			position: absolute;
			top: 100rpx;
			left: 20rpx;
			z-index: 100;
		}

		.nav {
			display: flex;
			align-items: center;
			justify-content: space-between;
			flex-direction: column;

			.nav_head {
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				box-sizing: border-box;
				position: relative;

				.question {
					width: 60rpx;
					height: 60rpx;
					position: absolute;
					top: 10rpx;
					right: 20rpx;
				}

				.picture {
					width: 120rpx;
					height: 120rpx;
					border-radius: 100rpx;
					margin-bottom: 20rpx;
					border: 1rpx solid #d1d1d6;
				}

				.texts {
					display: flex;
					align-items: center;
					justify-content: center;
					flex-direction: column;
					font-size: 28rpx;
					color: #FFFFFFCC;
					margin-bottom: 30rpx;
				}

				.chat_bubble {
					width: 100%;
					padding: 40rpx;
					box-sizing: border-box;
					text-align: center;
					font-size: 30rpx;
					border-radius: 20rpx;
					border: 1rpx solid rgba(255, 255, 255, 0.5);
					position: relative;
					background: linear-gradient(94.12deg, #2A2659 6.02%, rgba(42, 38, 89, 0.2) 109.65%);
					margin-top: 40rpx;
					position: relative;

					.img {
						width: 50rpx;
						height: 20rpx;
						position: absolute;
						top: -20rpx;
						left: calc(50% - 25rpx);
					}
				}
			}

			.nav_footer {
				width: 100%;

				.item {
					width: 100%;
					display: flex;
					align-items: center;
					justify-content: center;
					margin-top: 100rpx;
					margin-bottom: 40rpx;

					.ipt {
						position: relative;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-direction: column;
						margin-right: 40rpx;

						::v-deep .u-input {
							width: 100%;
							height: 120rpx !important;
							line-height: 100rpx !important;
							border: 2rpx 120rpx rgba(255, 255, 255, 0.5) !important;
							border-radius: 100rpx !important;
							background: linear-gradient(96.08deg, #2A2659 5.83%, rgba(42, 38, 89, 0.2) 106.22%) !important;
						}

						::v-deep .u-input__content__field-wrapper__field {
							color: rgba(255, 255, 255, 0.5) !important;
							text-align: center !important;
						}
					}

					.btn {
						width: calc(30% - 20rpx);

						::v-deep .u-button {
							width: 100% !important;
							border-radius: 100rpx !important;
						}
					}
				}

				.infos {
					width: 100%;
					display: flex;
					align-items: center;
					justify-content: center;

					.left {
						width: 66%;

						.info_text {
							display: flex;
							align-items: center;
							font-size: 26rpx;

							.text {
								margin-right: 30rpx;
							}
						}
					}

					.right {
						width: calc(30% - 20rpx);
					}
				}

			}
		}

		.footer {
			width: calc(100% - 80rpx);
			display: flex;
			align-items: center;
			justify-content: space-between;
			position: absolute;
			bottom: 0;
			left: 40rpx;

			::v-deep .u-button__text {
				font-size: 30rpx !important;
				font-weight: 600 !important;
				color: #FFF !important;
			}

			::v-deep .u-button {
				width: 100% !important;
				border: none !important;
				border-radius: 100rpx !important;
				background: linear-gradient(270deg, #F6D5B4 0%, #EB72C2 28.85%, #EB72C2 64.9%, #8C5BEB 100%) !important;
			}
		}

		.show1 {
			width: 550rpx;
			height: 575rpx;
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

			.rby_img1 {
				width: 170rpx;
				height: 350rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 85rpx);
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
					margin-bottom: 70rpx;
				}

				.img {
					width: 100rpx;
					height: 90rpx;
					margin-bottom: 30rpx;
				}

				.texts {
					margin-bottom: 80rpx;
					text-align: center;

					.text {
						font-size: 30rpx;
						font-weight: 600rpx;
						color: rgba(0, 0, 0, 0.8);
					}
				}

			}

			.show_nav1 {
				width: 100%;
				border-radius: 40rpx;
				background-color: #FFF;
				padding-top: 150rpx;
				display: flex;
				align-items: center;
				flex-direction: column;
				position: absolute;
				z-index: 100;
				top: 0rpx;
				left: 0;


				.img {
					width: 100rpx;
					height: 90rpx;
					margin-bottom: 40rpx;
				}

				.texts {
					margin-bottom: 80rpx;
					text-align: center;

					.text {
						font-size: 26rpx;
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
				justify-content: space-between;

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

			.show_bottom1 {
				width: calc(100% - 80rpx);
				position: absolute;
				bottom: 40rpx;
				left: 40rpx;
				z-index: 100;
				display: flex;
				align-items: center;
				justify-content: space-between;

				::v-deep .u-button {
					width: 100% !important;
					height: 90rpx !important;
				}
			}

		}
	}
</style>