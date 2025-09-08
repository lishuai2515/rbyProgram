<template>
	<view class="content">
		<image class="return" :style="{'top':buttonTop}" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png"
			mode="" @click="returnPage"></image>
		<view class="nav" v-if="list[0].info.image != ''">
			<image class="bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/momentShare_bg.png" mode="">
			</image>
			<image class="bg1" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/momentShare_bg1.png" mode="">
			</image>
			<image class="bg3" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/momentShare_bg3.png" mode="">
			</image>
			<image class="tupian" :src="list[0].info.image" mode="aspectFill" @click="imageClick(list[0].info.image)">
			</image>
			<view class="title title2" :style="fontSize">
				{{list[0].info.text}}
			</view>
			<view class="time">
				<view class="text">
					{{list[0].times.time}}
				</view>
				<view class="text">
					{{list[0].times.time1}}
				</view>
				<view class="text">
					{{list[0].times.time2}}
				</view>
			</view>
			<view class="foot">
				<view class="left">
					<view class="text">
						扫码右侧二维码
					</view>
					<view class="text1">
						进一步了解二白Mini机器人
					</view>
				</view>
				<view class="right">
					<view class="image">
						<image class="img" show-menu-by-longpress
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/homePageCode.png" mode=""></image>
					</view>
				</view>
			</view>
		</view>
		<view class="nav nav1" v-else>
			<image class="bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/momentShare_bg.png" mode="">
			</image>
			<image class="bg1" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/momentShare_bg1.png" mode="">
			</image>
			<image class="bg2" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/momentShare_bg2.png" mode="">
				<view class="title title1">
					{{list[0].info.text}}
				</view>
				<view class="time">
					<view class="text">
						{{list[0].times.time}}
					</view>
					<view class="text">
						{{list[0].times.time1}}
					</view>
					<view class="text">
						{{list[0].times.time2}}
					</view>
				</view>
				<view class="foot foot1">
					<view class="left">
						<view class="text">
							扫码右侧二维码
						</view>
						<view class="text1">
							进一步了解二白Mini机器人
						</view>
					</view>
					<view class="right">
						<view class="image">
							<image class="img" show-menu-by-longpress
								src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/homePageCode.png" mode="">
							</image>
						</view>
					</view>
				</view>
		</view>
	</view>
</template>

<script>
	import {
		getFriendCircleInfo
	} from "@/js/request/api.js"
	export default {
		data() {
			return {
				list: [{
					info: {
						text: "",
						image: ""
					},
					times: {
						time: '',
						time1: '',
						time2: '',
					}
				}],
				fontSize:'font-size:24rpx;',
				robotId: "",
				orderNumber: "",
				day: "",
				buttonTop: 0,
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
			this.navHeight = 'calc(100vh - ' + (bottomSafeHeight * 2 + 500) + 'rpx)'
			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';
			if (option.robotId != undefined) {
				this.robotId = option.robotId
			}
			if (option.orderNumber != undefined) {
				this.orderNumber = option.orderNumber
			}
			if (option.day != undefined) {
				this.day = option.day
			}
			this.getFriendCircleInfo()
		},
		methods: {
			getFriendCircleInfo() {
				let data = {
					orderNumber: this.orderNumber,
					robotId: this.robotId,
					dialogueDay: this.day
				}
				getFriendCircleInfo(data).then(res => {
					this.list[0].info = JSON.parse(JSON.parse(res.data[0].circleOfFriends))
					if (this.list[0].info.image != '') {
						if (this.list[0].info.text.length >= 75) {
							const truncatedStr = this.list[0].info.text.slice(0, 75) + '...'
							this.list[0].info.text = truncatedStr
						}
						if(this.list[0].info.text.length <= 50) {
							this.fontSize = 'font-size:28rpx;'
						}
					}else {
						if (this.list[0].info.text.length > 100) {
							const truncatedStr = this.list[0].info.text.slice(0, 100) + '...'
							this.list[0].info.text = truncatedStr
						}
					}
					this.list[0].times = this.getTime(res.data[0].friendshipCircleTime)
				}).catch(err => {
					console.log(err);
				})
			},
			getTime(dates) {
				const dateStr = dates;
				const date = new Date(dateStr);

				const year = date.getFullYear();
				const month = String(date.getMonth() + 1).padStart(2, '0');
				const day = String(date.getDate()).padStart(2, '0');
				const hours = String(date.getHours()).padStart(2, '0');
				const minutes = String(date.getMinutes()).padStart(2, '0');

				const formattedDate = `${year}-${month}-${day} ${hours}:${minutes}`;
				let time = {
					time: year + '年',
					time1: month + '月' + day + '日',
					time2: hours + ':' + minutes,
				}
				return time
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
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			returnPage() {
				uni.redirectTo({
					url: '/pages/tabbar/homePage'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 0;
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
			width: 100%;
			height: 100%;
			position: relative;

			.bg {
				width: 100%;
				height: 100%;
				position: absolute;
				top: 0;
				left: 0;
				z-index: 1;
			}

			.bg1 {
				width: 590rpx;
				height: 460rpx;
				position: absolute;
				top: calc(50% - 600rpx);
				right: 0rpx;
				z-index: 2;
			}

			.bg2 {
				width: 730rpx;
				height: 1200rpx;
				position: absolute;
				top: calc(50% - 475rpx);
				left: 0rpx;
				z-index: 2;
			}

			.bg3 {
				width: 730rpx;
				height: 1200rpx;
				position: absolute;
				top: calc(50% - 475rpx);
				left: 0rpx;
				z-index: 2;
			}

			.time {
				width: 140rpx;
				height: 120rpx;
				background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/momentShare_bg4.png');
				background-size: 100% 100%;
				background-repeat: no-repeat;
				position: absolute;
				top: calc(50% - 150rpx);
				right: 50rpx;
				font-size: 24rpx;
				font-weight: 600;
				text-align: right;
				color: #309CFF;
				z-index: 2;
				padding-top: 20rpx;

				.text {
					padding-right: 10rpx;
				}
			}

			.title {
				width: 350rpx;
				height: 170rpx;
				position: absolute;
				top: calc(50% - 90rpx);
				left: 110rpx;
				transform: rotate(-15deg);
				z-index: 3;
			}

			.title1 {
				width: 350rpx;
				height: 400rpx;
				position: absolute;
				top: calc(50% - 70rpx);
				left: 150rpx;
				transform: rotate(-14deg);
				z-index: 3;
				font-size: 32rpx;
			}

			.title2 {
				overflow: hidden;
				// display: -webkit-box;
				// -webkit-line-clamp: 4;
				// -webkit-box-orient: vertical;
				// text-overflow: ellipsis;
			}

			.tupian {
				width: 360rpx;
				height: 360rpx;
				position: absolute;
				top: calc(50% - -96rpx);
				left: 144rpx;
				z-index: 3;
				transform: rotate(-7deg);
			}

			.foot {
				display: flex;
				align-items: flex-end;
				justify-content: space-between;
				position: absolute;
				bottom: calc(50% - 590rpx);
				right: 100rpx;
				z-index: 3;

				.left {
					font-size: 26rpx;
					color: #666666;
					text-align: right;
					padding-right: 20rpx;

					.text {
						font-weight: 600;
					}
				}

				.right {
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
			}

			.foot1 {
				bottom: calc(50% - 550rpx);
			}
		}

		.nav1 {
			width: 100%;
			height: 100%;
			position: relative;
			top: -1rpx;
		}
	}
</style>