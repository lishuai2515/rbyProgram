<template>
	<view class="content" :style="{'padding-buttom':bottomSafeHeight}">
		<image class="return" :style="{'top':buttonTop}" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png"
			mode="" @click="returnPage"></image>
		<view class="header_title" :style="{'top':buttonTop}" v-if="orderNumber != 'null'">
			RBY-{{orderNumber}}
		</view>
		<view class="header">
			<view class="text">
				了解小二白的由来
			</view>
			<image class="img" @click="show1 = true"
				:src="'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/question.png?time='+timestamp" mode="">
			</image>
		</view>
		<view class="nav">
			<view class="nav_head">
				<view class="video">
					<video id="myVideo" @ended="checkVideo" ref="videoPlayer" :autoplay="autoplay" :controls="true"
						:show-mute-btn="true" :show-center-play-btn="false" class="vid"
						:src="'https://rby-shop-test.oss-cn-hangzhou.aliyuncs.com/test/uploads/video/IntroductionVideo.mp4?time='+timestamp"></video>
					<!-- <image class="img" @click="videoMute" v-if="mute" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/video_mute.png" mode=""></image> -->
					<!-- <image class="img" @click="videoMute" v-else src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/video_mute1.png" mode=""></image> -->
				</view>
				<view class="texts">
					<view class="text">
						你知道 “二白机器人” 是怎么来的吗？
					</view>
					<view class="text1">
						它们的“出生”绝非偶然，
					</view>
					<view class="text1">
						1分钟，带你了解情感机器人的诞生过程……
					</view>
				</view>

			</view>

			<view class="nav_footer">

			</view>
		</view>
		<view class="footer" :style="{'bottom':bottomSafeHeight}">
			<view class="btn" @click="jumpTosetting">
				<u-button type="primary" :disabled="btnState" text="挑选我的二白"></u-button>
			</view>
			<view class="btn1" v-if="giftStatus == 0">
				<u-button type="primary" text="赠送给朋友" @click="giftFriend"></u-button>
			</view>
		</view>
		<view class="show" v-if="show">
			<view class="show_title">
				<view class="text">
					领养小贴士
				</view>
			</view>
			<view class="show_nav">
				<view class="text">
					1. 购买了多个二白的用户可以从个人主页找到对应的订单去完成领养。
				</view>
				<view class="text">
					2. 想要赠送给好友的用户先不要领养哦~赠送功能很快就上线!
				</view>
				<view class="text">
					3. 你的二白也对这一天期待很久了，快来完成领养吧~
				</view>
			</view>
			<view class="show_bottom">
				<u-button @click="closeShow" type="primary" shape="circle" text="我知道啦"></u-button>
			</view>
		</view>
		<view class="shade" v-if="show"></view>
		<question :show1="show1" @show1Close="show1Close"></question>
	</view>
</template>

<script>
	import {
		canGift
	} from '@/js/request/api.js'
	import question from "../../components/question.vue"
	export default {
		components: {
			question
		},
		data() {
			return {
				state: 0,
				orderId: '',
				orderNumber: "",
				giftStatus:0,
				buttonTop: 0,
				timestamp: Date.now(),
				icons: [{
					name: "",
					url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/picture.png",
				}, ],
				autoplay: false,
				show: true,
				showState: 0,
				show1: false,
				mute: false,
				bottomSafeHeight: 0,
				btnState: true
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

			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';
			if (option.orderNumber != undefined) {
				this.orderNumber = option.orderNumber
			}
			if (option.state != undefined) {
				this.state = option.state
			}
			if (option.orderId != undefined) {
				this.orderId = option.orderId
			}
			if (option.giftStatus != undefined) {
				this.giftStatus = option.giftStatus
			}
		},
		onShow() {},
		onHide() {},
		methods: {

			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			jumpTosetting() {
				if (!this.btnState) {
					// uni.navigateTo({
					// 	url: `/packageUser/pages/adopt/setting?orderNumber=${this.orderNumber}&state=${this.state}&orderId=${this.orderId}`
					// })
					uni.navigateTo({
						url: `/packageUser/pages/adopt/processNew?orderNumber=${this.orderNumber}&state=${this.state}&orderId=${this.orderId}`
					})
				} else {
					this.$msg('要先观看完视频再挑选二白')
				}

			},
			giftFriend() {
				let data = {
					orderId: this.orderId
				}
				canGift(data).then(res => {
					if (res.code == 200 && res.data) {
						uni.navigateTo({
							url: `/packageUser/pages/donate/giftNotice?orderId=${this.orderId}&state=${0}`
						})
					} else {
						this.$msg('当前订单不可赠送')
					}
				}).catch(err => {
					console.log(err);
				})
			},
			show1Close(e) {
				this.show1 = e
			},
			returnPage() {
				uni.navigateBack()
			},
			videoMute() {
				this.mute = !this.mute
			},
			checkVideo() {
				this.btnState = false
			},
			closeShow() {
				this.show = false
				if (this.showState == 0) {
					const videoContext = uni.createVideoContext('myVideo', this);
					videoContext.play(); // 播放
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 40rpx;
		width: 100%;
		height: 100vh;
		background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/history_bg.png');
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

		.header_title {
			width: 100%;
			text-align: center;
			position: absolute;
			top: 100rpx;
			left: 0;
			font-size: 30rpx;
			font-weight: 700;
		}

		.header {
			height: 80rpx;
			position: relative;
			margin-bottom: 120rpx;

			.text {
				width: 100%;
				text-align: center;
				font-size: 58rpx;
			}

			.img {
				width: 60rpx;
				height: 60rpx;
				position: absolute;
				top: calc(50% - 30rpx);
				right: 0;
			}
		}

		.nav {
			.nav_head {
				width: 100%;

				.video {
					width: 100%;
					height: 450rpx;
					position: relative;
					margin-bottom: 80rpx;

					.vid {
						width: 100%;
						height: 450rpx;
						border-radius: 40rpx;
					}

					.img {
						width: 60rpx;
						height: 60rpx;
						position: absolute;
						bottom: 40rpx;
						right: 40rpx;
					}
				}

				.texts {
					display: flex;
					align-items: center;
					justify-content: center;
					flex-direction: column;
					font-size: 32rpx;

					.text {
						font-weight: 700;
						margin-bottom: 10rpx;
					}

					.text1 {
						font-weight: 300;
						margin-bottom: 10rpx;
					}
				}
			}
		}

		.footer {
			width: calc(100% - 80rpx);
			position: absolute;
			bottom: 0;
			left: 40rpx;

			::v-deep .u-button__text {
				font-size: 30rpx !important;
				font-weight: 600 !important;
			}

			.btn {
				::v-deep .u-button {
					border-radius: 20rpx;
					height: 110rpx !important;
					font-size: 42rpx !important;
					margin-bottom: 30rpx !important;
					border: none !important;
					background: linear-gradient(270deg, #F6D5B4 0%, #EB72C2 28.85%, #EB72C2 64.9%, #8C5BEB 100%) !important;
				}
			}

			.btn1 {
				::v-deep .u-button {
					border-radius: 20rpx;
					height: 110rpx !important;
					// border-color:linear-gradient(90deg, #8C5BEB 0%, #EB72C2 50%, #F6D3B4 100%) !important;
					border: none !important;
					font-size: 42rpx !important;
					background: linear-gradient(270deg, rgba(246, 213, 180, 0.15) 0%, rgba(235, 114, 194, 0.15) 28.85%, rgba(235, 114, 194, 0.15) 64.9%, rgba(140, 91, 235, 0.15) 100%) !important;
				}
			}
		}

		.show {
			width: 550rpx;
			height: 600rpx;
			padding: 60rpx 70rpx;
			box-sizing: border-box;
			background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/history_show_bg.png');
			background-repeat: no-repeat;
			background-size: 100% 100%;
			position: absolute;
			top: calc(50% - 300rpx);
			left: calc(50% - 275rpx);
			z-index: 10;

			.show_title {
				width: 200rpx;
				padding-bottom: 20rpx;
				border-bottom: 1rpx solid rgba(40, 23, 37, 0.4);
				margin-bottom: 30rpx;

				.text {
					font-size: 40rpx;
					font-weight: 700;
					color: rgba(40, 23, 37, 1);
				}
			}

			.show_nav {
				.text {
					color: #000;
					font-size: 24rpx;
					margin-bottom: 20rpx;
					line-height: 34rpx;
				}
			}

			.show_bottom {
				margin-top: 60rpx;

				::v-deep .u-button {
					height: 90rpx !important;
					border: none !important;
					background: linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%) !important;
				}
			}
		}

		.shade {
			width: 100%;
			height: 100vh;
			background-color: rgba(0, 0, 0, .5);
			z-index: 100%;
			position: absolute;
			top: 0;
			left: 0;
			z-index: 9;
		}
	}
</style>