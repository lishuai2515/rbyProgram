<template>
	<view class="content">
		<view class="header">
			<view class="name">
				支付成功
			</view>
			<view class="line"></view>
			<view class="detail" v-if="state == 0">
				已成功支付
			</view>
			<view class="detail" v-if="state == 1 || state == 2">
				已成功支付{{state==1?'定金':state==2?'尾款':''}}
			</view>
			<view class="detail" v-if="state == 3">
				已成功支付
			</view>
			<view class="price">
				￥{{price}}
			</view>
		</view>
		<view class="nav">
			<image class="rby_img" v-if="state == 0" :src="icons[0].url" mode=""></image>
			<image class="rby_img" v-if="state  != 0" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/rby_imgNew.png"
				mode=""></image>
			<view class="state" v-if="state==1">
				预定成功
			</view>
			<view class="state state1" v-if="state==2||state==3">
				待领养
			</view>
			<view class="infos" v-if="state==1">
				<!-- <view class="texts">
					<view class="txt">
						成功支付尾款后，你的发货顺序是
					</view>
					<view class="num">
						{{infos.shipSequenceInfo.batchNumber}}
						25年12月第1批
					</view>
				</view> -->
				<view class="texts1">
					等待开始支付尾款~
				</view>
			</view>
			<view class="infos" v-if="state==2||state==3">
				<view class="texts" v-if="infos.shipSequenceInfo.message != ''&&infos.shipSequenceInfo.message != null">
					<view class="txt">
						你的发货顺序是
					</view>
					<view class="num">
						{{infos.shipSequenceInfo.message}}
					</view>
				</view>
				<!-- <view class="texts1">
					预计30天后可以进入领养阶段
				</view> -->
			</view>
			<view class="texts" v-if="state ==0">
				<view class="text">
					你的二白Mini正在构建中
				</view>
				<view class="text1">
					<view class="txt">
						预计
					</view>
					<view class="txt1">
						30天后
					</view>
					<view class="txt">
						可进入领养阶段
					</view>
				</view>
			</view>
			<view class="success">
				<view class="left">
					<view class="images">
						<image show-menu-by-longpress class="img" :src="icons[1].url" mode=""></image>
					</view>
					<view class="text">
						长按识别上方二维码
					</view>
					<view class="text">
						添加小助理
					</view>
				</view>
				<view class="line"></view>
				<view class="right" v-if="state==1">
					<text class="text">恭喜您已成功锁定二白Mini购买资格，</text>
					<text class="text1">加入家长群了解更多领养训练细则。</text>
				</view>
				<view class="right" v-if="state==2||state==3">
					<text class="text">恭喜您成为二白Mini家长，</text>
					<text class="text1">快快加入家长群，一起养成您的专属二白吧。</text>
				</view>
			</view>
		</view>
		<view class="footer">
			<view class="btn">
				<u-button shape="circle" @click="jumpToOrder" text="查看订单"></u-button>
			</view>
			<view class="btn1" @click="jumpToHome">
				<u-button type="primary" shape="circle" text="返回首页"></u-button>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		getPreOrders
	} from '@/js/request/api.js'
	export default {
		data() {
			return {
				infos: {},
				price: '',
				state: 0,
				orderId: '',
				icons: [{
						name: "rby_img4",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rby_img4.png"
					},
					{
						name: "wx",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/wx.png"
					},
				]
			}
		},
		onLoad(option) {
			if (option.price != undefined) {
				this.price = option.price
			}
			if (option.state != undefined) {
				this.state = option.state
			}
			if (option.orderId != undefined) {
				this.orderId = option.orderId
			}
			if (option.productId != undefined) {
				if (option.productId != 1) {
					this.getPreOrders()
				} else {}
			}
		},
		methods: {
			getPreOrders() {
				let data = {
					orderId: this.orderId
				}
				getPreOrders(data).then(res => {
					this.infos = res.data
				}).catch(err => {
					console.log(err);
				})
			},
			jumpToOrder() {
				uni.redirectTo({
					url: `/packageUser/pages/order/orderDetail?orderId=${this.orderId}`
				})
			},
			jumpToHome() {
				uni.redirectTo({
					url: '/pages/tabbar/homePage'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 60rpx;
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
				width: 500rpx;
				border: 1rpx solid #4c5363;
				margin-top: 20rpx;
				margin-bottom: 10rpx;
			}

			.detil {
				font-size: 22rpx;
				color: #9fa3ab;
			}

			.price {
				font-size: 38rpx;
			}
		}

		.nav {
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;
			padding-bottom: 200rpx;

			.rby_img {
				width: 310rpx;
				height: 520rpx;
				margin-bottom: 20rpx;
			}

			.state {
				width: 310rpx;
				height: 100rpx;
				font-size: 42rpx;
				text-align: center;
				line-height: 100rpx;
				border-radius: 100rpx;
				border: 1px solid #555462;
			}

			.state1 {
				margin-bottom: 0;
			}

			.infos {
				font-size: 26rpx;
				text-align: center;
				margin-top: 40rpx;
				margin-bottom: 50rpx;

				.texts {
					display: flex;
					align-items: center;
					justify-content: center;

					.txt {
						color: #FFF;
					}

					.num {
						color: #96fa74;
					}
				}
			}

			.success {
				width: 540rpx;
				height: 280rpx;
				box-sizing: border-box;
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 30rpx 50rpx;
				border: 1rpx solid #626274;
				border-radius: 15rpx;
				background-color: #211f34;

				.left {
					display: flex;
					align-items: center;
					justify-content: center;
					flex-direction: column;

					.images {
						width: 160rpx;
						height: 160rpx;
						box-sizing: border-box;
						padding: 10rpx;
						border-radius: 12rpx;
						background-color: #FFF;
						margin-bottom: 10rpx;
						display: flex;
						align-items: center;
						justify-content: center;

						.img {
							width: 140rpx;
							height: 140rpx;
						}
					}

					.text {
						width: 100%;
						font-size: 18rpx;
						white-space: nowrap;
						text-align: center;
					}
				}

				.line {
					width: 2rpx;
					height: 210rpx;
					background-color: #595766;
					margin: 0 40rpx;
				}

				.right {
					font-size: 22rpx;

					.text {
						color: #FFF;
						font-weight: 500;
					}

					.text1 {
						color: #d3d3d8;
						font-weight: 300;
					}
				}
			}

			.texts {
				font-size: 26rpx;
				color: rgba(255, 255, 255, 0.6);
				text-align: center;

				.text1 {
					display: flex;
					align-items: center;

					.txt1 {
						color: #FFF;
					}
				}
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
					width: 300rpx !important;
					height: 110rpx !important;
					background-color: #21344d !important;
					border: 1px solid #066EFC !important;
					color: #066EFC !important;
				}
			}

			.btn1 {
				::v-deep .u-button {
					width: 300rpx !important;
					height: 110rpx !important;
					color: #FFF !important;
					background: linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%) !important;

				}
			}

			::v-deep .u-button__text {
				font-size: 42rpx !important;
			}
		}
	}
</style>