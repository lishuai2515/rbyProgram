<template>
	<view class="content" :style="{'padding-buttom':bottomSafeHeight}">
		<image class="return" :style="{'top':buttonTop}" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png"
			mode="" @click="returnPage"></image>
		<view class="header">
			<image class="bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/moments_bg.png" mode=""></image>
			<!-- <image class="avatar" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/moments_img.png" mode=""></image> -->
			<view class="defaultCatchphrase" v-if="defaultCatchphrase != ''">
				<view class="item" v-if="defaultCatchphrase.length == 3">
					<view class="text">
						{{textList[0]}}
					</view>
					<view class="text1">
						{{textList[1]}}
					</view>
					<view class="text2">
						{{textList[2]}}
					</view>
				</view>
				<view class="item1" v-if="defaultCatchphrase.length == 4">
					<view class="text">
						{{textList[0]}}{{textList[1]}}
					</view>
					<view class="text1">
						{{textList[2]}}{{textList[3]}}
					</view>
				</view>
			</view>
		</view>
		<view class="nav" :style="{'height':navHeight}">
			<view class="list">
				<view class="list_item" v-if="item.info.text != ''" v-for="(item,index) in list" :key="index">
					<view class="item_left">
						<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/moments_img.png"
							mode=""></image>
					</view>
					<view class="item_right">
						<view class="name">
							<view class="nam">
								{{officialName}}
							</view>
							<view class="nam1">
								({{petName}})
							</view>
						</view>
						<view class="titles">
							{{item.info.text}}
						</view>
						<view class="medium">
							<image class="img" v-if="item.info.image != ''" :src="item.info.image" mode="aspectFill"
								@click="imageClick(item.info.image)">
							</image>
							<!-- <video id="myVideo" @ended="checkVideo" ref="videoPlayer" :autoplay="autoplay" :controls="true"
								:show-mute-btn="true" :show-center-play-btn="false" class="vid"
								:src="'https://rby-shop-test.oss-cn-hangzhou.aliyuncs.com/test/uploads/video/IntroductionVideo.mp4?time='+timestamp"></video> -->
						</view>
						<view class="right_bottom">
							<view class="time">
								{{item.time}}
							</view>
							<view class="icon" v-if="state == 1" @click="show = true">
								<u-icon name="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/share_icon3.png"
									color="#FFF"></u-icon>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="button" v-if="state == 1">
				<u-button @click="show = true" shape="circle" type="primary" text="分享二白朋友圈"></u-button>
			</view>
		</view>
		<u-popup :show="show" round="20" :closeOnClickOverlay="true" :safeAreaInsetBottom="false" mode="bottom"
			@close="show = false">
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
	</view>
</template>

<script>
	import {
		getFriendCircleInfo,
		addErrorInfo
	} from "@/js/request/api.js"
	export default {
		data() {
			return {
				state: 0,
				officialName: "",
				petName: "",
				orderNumber: '',
				robotId: '',
				day: '',
				list: [],
				buttonTop: 0,
				navHeight: 0,
				bottomSafeHeight: 0,
				timestamp: Date.now(),
				defaultCatchphrase: '',
				textList: [],
				show: false,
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
			this.navHeight = 'calc(100vh - ' + (bottomSafeHeight * 2 + 620) + 'rpx)'
			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';
			if (option.userDay != undefined) {
				this.day = option.userDay
			}
			if (option.userState != undefined) {
				this.state = option.userState
			}
			if(uni.getStorageSync('userOrderNumber') != '') {
				this.orderNumber =uni.getStorageSync('userOrderNumber')
			}
			if(uni.getStorageSync('userRobotId') != '') {
				this.robotId = uni.getStorageSync('userRobotId')
			}
			this.officialName = uni.getStorageSync('userOfficialName')
			this.petName = uni.getStorageSync('userPetName')
			this.defaultCatchphrase = uni.getStorageSync('defaultCatchphrase')
			this.textList = this.defaultCatchphrase.split('')
			this.getFriendCircleInfo()
		},
		onShareAppMessage() {
			return {
				title: '快来查看我的二白吧~',
				path: `/packageUser/pages/task/momentsShare?robotId=${this.robotId}&orderNumber=${this.orderNumber}&day=${this.day}`, // 可带参数
			};
		},
		onShareTimeline() {
			return {
				title: '快来查看我的二白吧~',
				query: `robotId=${this.robotId}&orderNumber=${this.orderNumber}&day=${this.day}&state=2&officialName=${this.officialName}&petName=${this.petName}`, // 自定义参数
			};
		},
		methods: {
			getFriendCircleInfo() {
				let data = {
					orderNumber: this.orderNumber,
					robotId: this.robotId
				}
				if (this.day != '') {
					data.dialogueDay = this.day
				}
				getFriendCircleInfo(data).then(res => {
					if (res.data.length != 0) {

						this.list = []
						for (var i = 0; i < res.data.length; i++) {
							this.list.push({
								info: JSON.parse(JSON.parse(res.data[i].circleOfFriends)),
								time: res.data[i].friendshipCircleTime
							})
						}
					} else {
						this.$msg('数据异常，请稍后重试')
					}
				}).catch(err => {
					console.log(err);
				})
			},
			checkShare(e) {
				if (e == 0) {
					this.show = false
					this.saveToAlbum()
				} else {
					this.$msg('点击右上角分享~')
					this.show = false
				}
			},
			imageClick(url) {
				let arr = []
				arr.push(url)
				uni.previewImage({
					urls: arr,
					current: 0,
					longPressActions: {
						itemList: ['发送给朋友', '保存图片', '收藏'],
						success: function(data) {
							console.log('选中了第' + (data.tapIndex + 1) + '个按钮,第' + (data.index + 1) + '张图片');
						},
						fail: function(err) {
							console.log(err.errMsg);
						}
					},
					success: function(res) {
						console.log(res);
					},
					fail: function(err) {
						console.log(err.errMsg);
					}
				});
			},
			async saveToAlbum() {
				// this.state = 0
			},
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			returnPage() {
				if (this.state == 2) {
					uni.redirectTo({
						url: "/pages/tabbar/homePage"
					})
				} else {
					uni.navigateBack()
				}
			},
			addErrorInfo() {
				let data = {
					orderNumber: '9999',
					robotId: '593',
					errorUrl: this.getCurrentPagePath()
				}
				addErrorInfo(data).then(res => {

				}).catch(err => {

				})
			},
			// getCurrentPagePath() {
			//   const pages = getCurrentPages(); // 获取页面栈
			//   const currentPage = pages[pages.length - 1]; // 当前页面的实例
			//   const route = currentPage.route; // 页面路径（不含前缀和参数）
			//   const options = currentPage.options; // 页面参数对象

			//   // 完整路径（带参数）
			//   let fullPath = `/${route}`;
			//   if (Object.keys(options).length > 0) {
			//     const params = new URLSearchParams();
			//     for (let key in options) {
			//       params.append(key, options[key]);
			//     }
			//     fullPath += `?${params.toString()}`;
			//   }

			//   return fullPath;
			//   // 示例返回值: "/pages/index/index?id=123"
			// }
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		width: 100%;
		height: 100vh;
		padding: 0;
		background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/history_bg1.png');
		background-repeat: no-repeat;
		background-size: 100% 100vh;
		padding-top: 60rpx;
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

		.header {
			width: 100%;
			height: 530rpx;

			.bg {
				width: 100%;
				height: 530rpx;
				position: absolute;
				top: 0;
				left: 0;
			}

			.avatar {
				width: 110rpx;
				height: 110rpx;
				border-radius: 5rpx;
				position: absolute;
				top: 480rpx;
				right: 50rpx;
			}

			.defaultCatchphrase {
				width: 100%;
				height: 100%;

				.item {
					width: 100%;
					height: 100%;
					position: relative;

					.text {
						font-size: 44rpx;
						transform: rotate(-20deg);
						position: absolute;
						top: 154rpx;
						right: 320rpx;
						font-weight: 600;
					}

					.text1 {
						font-size: 36rpx;
						transform: rotate(12deg);
						position: absolute;
						top: 184rpx;
						right: 270rpx;
						font-weight: 600;
					}

					.text2 {
						font-size: 36rpx;
						transform: rotate(6deg);
						position: absolute;
						top: 200rpx;
						right: 226rpx;
						font-weight: 600;
					}
				}

				.item1 {
					width: 100%;
					height: 100%;
					position: relative;

					.text {
						font-size: 44rpx;
						transform: rotate(-20deg);
						position: absolute;
						top: 130rpx;
						right: 290rpx;
						font-weight: 600;
					}

					.text1 {
						font-size: 36rpx;
						transform: rotate(-16deg);
						position: absolute;
						top: 170rpx;
						right: 232rpx;
						font-weight: 600;
					}
				}
			}
		}

		.nav {
			padding: 40rpx;
			padding-top: 50rpx;
			padding-bottom: 40rpx;
			overflow: auto;

			.list {
				.list_item {
					display: flex;
					align-items: start;
					padding-bottom: 40rpx;
					margin-bottom: 30rpx;
					border-bottom: 1px solid #FFFFFF26;

					.item_left {
						.img {
							width: 75rpx;
							height: 75rpx;
							margin-right: 20rpx;
							border-radius: 5rpx;
						}
					}

					.item_right {
						font-size: 28rpx;

						.name {
							color: #4895FF;
							display: flex;
							align-items: center;
							margin-bottom: 10rpx;

							.nam {
								font-size: 28rpx;
							}

							.nam1 {
								font-size: 24rpx;
							}
						}

						.titles {
							color: #FFFFFFCC;
							line-height: 40rpx;
							margin-bottom: 20rpx;
						}

						.medium {
							.img {
								width: 510rpx;
								border-radius: 20rpx;
							}
						}

						.right_bottom {
							display: flex;
							align-items: center;
							justify-content: space-between;

							.time {
								color: #FFFFFF66;
							}
						}
					}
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