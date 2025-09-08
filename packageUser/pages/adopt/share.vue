<template>
	<view class="conten">

		<view class="content" id="targetContent">
			<image class="return" :style="{'top':buttonTop}"
				src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png" mode="" @click="returnPage"></image>
			<view class="header">
				<view class="text" v-if="state != 0 ">
					恭喜你领养成功
				</view>
				<view class="text" v-if="state == 0">
					快来看看我的小二白
				</view>
				<image class="img" @click="show1 = true"
					src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/question.png" mode=""></image>
			</view>
			<view class="nav">
				<view class="robotCreateTime">
					<view class="times">
						<view class="text">
							领养日期
						</view>
						<view class="text">
							{{robotCreateTime1}}
						</view>
					</view>
				</view>
				<view class="infos">
					<view class="infos_item">
						<view class="texts">
							<view class="txt">
								NAME
							</view>
							<view class="txt1">
								大名/小名
							</view>
						</view>
						<view class="line"></view>
						<view class="text1">
							{{infos.officialName}}/{{infos.petName}}
						</view>
					</view>
					<view class="infos_item">
						<view class="texts">
							<view class="txt">
								Master Nickname
							</view>
							<view class="txt1">
								主人昵称
							</view>
						</view>
						<view class="line"></view>
						<view class="text1">
							{{infos.nickName}}
						</view>
					</view>
					<view class="infos_item">
						<view class="texts">
							<view class="txt">
								Birthday/horoscope
							</view>
							<view class="txt1">
								生日/星座
							</view>
						</view>
						<view class="line"></view>
						<view class="text1">
							{{infos.robotBirthday}}
						</view>
						<view class="text1">
							{{infos.robotConstellation}}
						</view>
					</view>
					<view class="infos_item">
						<view class="texts">
							<view class="txt">
								personalities
							</view>
							<view class="txt1">
								性格
							</view>
						</view>
						<view class="line"></view>
						<view class="text1">
							{{infos.robotCharacter}}、{{infos.specifyName}}
						</view>
					</view>
				</view>
				<view class="nav_footer">
					<view class="colors">
						<view class="color" v-if="index<=2" :style="{'background':item}" v-for="(item,index) in colors"
							:key="index">

						</view>
					</view>
					<view class="number">
						NO.{{orderNumber}}
					</view>
				</view>
			</view>
			<view class="footer" v-if="state != 0">
				<u-button @click="show = true" type="primary" shape="circle" text="分享我的小二白"></u-button>
			</view>
			<view class="footer1" v-else>
				<view class="left">
					<view class="image">
						<image class="img" show-menu-by-longpress
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/homePageCode.png" mode=""></image>
					</view>
					<image class="img1" :src="icons[4].url" mode=""></image>
				</view>
				<view class="right">
					<view class="text">
						长按左侧二维码
					</view>
					<view class="text1">
						进一步了解二白Mini机器人
					</view>
				</view>
			</view>
			<u-popup :show="show" round="20" :safeAreaInsetBottom="false" mode="bottom" @close="close">
				<view class="show">
					<image class="image" :src="icons[3].url" mode=""></image>
					<view class="show_nav">
						<view class="list">
							<!-- <view class="list_item" v-for="(item,index) in icons" :key="index">
							<view class="item" v-if="index<=2">
								<image :class="'img'+index" :src="item.url" mode=""></image>
								<view class="text">
									{{item.name}}
								</view>
							</view>
						</view> -->
							<view class="list_item">
								<button open-type="share" class="share-btn" @click="checkShare(0)">
									<view class="item">
										<image class="img0" :src="icons[0].url" mode=""></image>
										<view class="text">
											{{icons[0].name}}
										</view>
									</view>
								</button>
							</view>
							<view class="list_item">
								<button class="share-btn" @click="checkShare(1)">
									<view class="item">
										<image class="img1" :src="icons[1].url" mode=""></image>
										<view class="text">
											{{icons[1].name}}
										</view>
									</view>
								</button>
							</view>
						</view>
					</view>
				</view>
			</u-popup>
			<question :show1="show1" @show1Close="show1Close"></question>
			<!-- <canvas canvas-id="myCanvas" style="width: 300px; height: 500px; position: fixed; top: -9999px;" /> -->
		</view>
	</view>
</template>

<script>
	import {
		getAdoptPoster
	} from "@/js/request/api.js"
	import question from "../../components/question.vue"
	export default {
		components: {
			question
		},
		data() {
			return {
				state: 1,
				orderId: '',
				infos: {
					officialName: '',
					petName: '',
					nickName: '',
					robotBirthday: "",
					robotConstellation: "",
					robotCharacter: "",
					specifyName: ''
				},
				buttonTop: 0,
				orderNumber: '',
				colors: [],
				robotCreateTime1: '',
				icons: [{
						name: "发送给微信好友",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/share_icon.png",
					},
					{
						name: "分享至朋友圈",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/share_icon1.png",
					},
					{
						name: "保存至手机相册",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/share_icon2.png",
					},
					{
						name: "",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/share_show_bg.png",
					},
					{
						name: "",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/share_bottom_img.png",
					}
				],
				show: false,
				show1: false
			}
		},
		onLoad(option) {
			const systemInfo = uni.getSystemInfoSync();
			const menuButtonInfo = uni.getMenuButtonBoundingClientRect();

			const statusBarHeight = systemInfo.statusBarHeight;
			const titleBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
			const navBarHeight = statusBarHeight + titleBarHeight;
			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';
			if (option.orderNumber != undefined) {
				this.orderNumber = option.orderNumber
				this.getAdoptPoster()
			}
			if (option.state != undefined) {
				this.state = option.state
			}
			if (option.orderId != undefined) {
				this.orderId = option.orderId
			}
		},
		onShareAppMessage() {
			return {
				title: '快来查看我的二白吧~',
				path: `/packageUser/pages/adopt/share?state=0&orderNumber=${this.orderNumber}`, // 可带参数
			};
		},
		onShareTimeline() {
			return {
				title: '快来查看我的二白吧~',
				query: `state=0&orderNumber=${this.orderNumber}`, // 自定义参数
			};
		},
		onShow() {},
		onHide() {},
		methods: {
			getAdoptPoster() {
				let data = {
					orderNumber: String(this.orderNumber)
				}
				getAdoptPoster(data).then(res => {
					if (res.code == 200) {
						this.infos = res.data
						this.colors = res.data.robotColour.split(',')
						this.infos.robotBirthday = this.infos.robotBirthday.replace(/-/g, ".")
						this.infos.robotCharacter = this.infos.robotCharacter.replace(/,/g, "、")
						this.infos.robotCreateTime = this.infos.robotCreateTime.replace(/-/g, ".")
						let str = this.infos.robotCreateTime
						const matchResult = str.split(" ")[0];
						this.robotCreateTime1 = matchResult
					}
				}).catch(err => {
					console.log(err);
				})
			},
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			close() {
				this.show = false
			},
			checkShare(e) {
				if (e == 0) {
					this.saveToAlbum()
				} else {
					this.$msg('点击右上角分享~')
					this.show = false
				}
			},
			returnPage() {
				if (this.state == 0||this.state == 1) {
					uni.reLaunch({
						url: '/pages/tabbar/homePage'
					})
				} else {
					uni.navigateBack()
				}
			},
			show1Close(e) {
				this.show1 = e
			},
			async saveToAlbum() {
				// this.state = 0
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 40rpx;
		width: 100%;
		height: 100vh;
		background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/share_bg.png');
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
			width: 100%;
			height: 900rpx;
			background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/identity_bg.png');
			background-repeat: no-repeat;
			background-size: 100% 100%;
			position: relative;

			.robotCreateTime {
				width: 110rpx;
				height: 110rpx;
				background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/adopt_time.png');
				background-repeat: no-repeat;
				background-size: 100% 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				position: absolute;
				top: 415rpx;
				right: 114rpx;
				transform: rotate(30deg);

				.times {
					display: flex;
					align-items: center;
					justify-content: center;
					flex-direction: column;

					.text {
						font-size: 16rpx;
						color: #4986DC;
					}
				}
			}

			.infos {
				width: 517rpx;
				display: grid;
				grid-column-gap: 40rpx;
				grid-template-columns: repeat(2, 1fr);
				flex: 1;
				padding: 0 30rpx;
				box-sizing: border-box;
				position: absolute;
				bottom: 180rpx;
				left: 78rpx;

				.infos_item {
					margin-bottom: 20rpx;

					.texts {
						display: flex;
						align-items: center;
						font-size: 14rpx;

						.txt {
							color: rgba(255, 255, 255, 0.6);
						}

						.txt1 {
							color: rgba(255, 255, 255, 0.8);
						}
					}

					.line {
						width: 100%;
						height: 1rpx;
						margin-bottom: 5rpx;
						background-color: rgba(255, 255, 255, 0.6);
					}

					.text1 {
						font-size: 20rpx;
					}
				}
			}

			.nav_footer {
				display: flex;
				align-items: center;
				position: absolute;
				bottom: 108rpx;
				right: 108rpx;

				.colors {
					display: flex;
					align-items: center;
					margin-right: 20rpx;

					.color {
						width: 20rpx;
						height: 20rpx;
						border-radius: 100rpx;
						margin-right: 5rpx;
					}
				}

				.number {
					font-size: 26rpx;
					font-weight: bold;
					color: #6FD6FF;
				}
			}
		}

		.footer {
			margin-top: 40rpx;
			padding: 0 100rpx;

			::v-deep .u-button {
				height: 100rpx !important;
			}

			::v-deep .u-button__text {
				font-size: 42rpx;
			}
		}

		.footer1 {
			padding: 0 70rpx;
			margin-top: 100rpx;
			display: flex;
			align-items: flex-end;
			justify-content: space-between;

			.left {
				display: flex;

				.image {
					width: 130rpx;
					height: 130rpx;
					border-radius: 5rpx;
					padding: 10rpx;
					box-sizing: border-box;
					background-color: #FFF;
					z-index: 10;

					.img {
						width: 115rpx;
						height: 115rpx;
					}
				}

				.img1 {
					width: 95rpx;
					height: 170rpx;
					margin-top: -38rpx;
					margin-left: -25rpx;
				}
			}

			.right {
				font-size: 26rpx;
				color: rgba(255, 255, 255, 0.8);

				.text {
					font-weight: 600;
				}
			}
		}

		.show {
			width: 100%;
			height: 300rpx;
			border-top-left-radius: 40rpx;
			border-top-right-radius: 40rpx;
			background-color: rgba(219, 230, 255, 1);
			position: relative;
			padding-bottom: 40rpx;

			.image {
				width: 330rpx;
				height: 370rpx;
				position: absolute;
				top: -260rpx;
				left: calc(50% - 152rpx);
				z-index: -1;
			}

			.show_nav {
				width: 100%;
				height: 300rpx;
				box-sizing: border-box;
				padding: 70rpx 60rpx;
				position: absolute;
				top: 0;
				left: 0;
				z-index: 100;

				.list {
					display: grid;
					grid-template-columns: repeat(2, 1fr);
					flex: 1;

					.list_item {
						::v-deep .share-btn {
							background: transparent !important;
							padding: 0 !important;
							border: none !important;
							display: flex;
							align-items: center;
							justify-content: center;

						}

						::v-deep .share-btn::after {
							border: none !important;
						}

						.item {
							width: 100%;
							display: flex;
							align-items: center;
							justify-content: center;
							flex-direction: column;

							.img0 {
								width: 100rpx;
								height: 80rpx;
							}

							.img1 {
								width: 80rpx;
								height: 80rpx;
							}

							.img2 {
								width: 80rpx;
								height: 80rpx;
							}

							.text {
								font-size: 24rpx;
								color: #576486;
								margin-top: 30rpx;
							}
						}
					}

					.list_item :nth-child(1) {
						.img1 {
							padding: 0 calc((100% - 80rpx)/2);
							border-left: 1rpx solid rgba(87, 100, 134, 0.5);
							// border-right: 1rpx solid rgba(87, 100, 134, 0.5);
						}
					}
				}
			}

		}
	}
</style>