<template>
	<view class="content">
		<view class="header">
			<view class="header_head">
				<view class="left" v-if="productId == 1">
					<image class="icons" :src="icons[4].url" mode=""></image>
					<view class="name">
						二白Mini机器人
					</view>
					<view class="infos">
						<view class="infos_item" v-for="(item,index) in list" :key="index">
							<view class="text" :class="item.text == '赠送'?'text3':''">
								{{item.text}}
							</view>
							<view class="shu">

							</view>
							<view class="text1" :class="item.text =='赠送'?'text3':''">
								{{item.text1}}
							</view>
							<view class="text2" v-if="item.text2 != undefined">
								{{item.text2}}
							</view>
						</view>
					</view>
				</view>
				<view class="left" v-else>
					<image class="icons" :src="icons[4].url" mode=""></image>
					<view class="name">
						二白Mini机器人
					</view>
					<view class="infos">
						<view class="infos_item" v-for="(item,index) in list1" :key="index">
							<view class="text" :class="item.text == '赠送'?'text3':''">
								{{item.text}}
							</view>
							<view class="shu">

							</view>
							<view class="text1" :class="item.text =='赠送'?'text3':''">
								{{item.text1}}
							</view>
							<view class="text2" v-if="item.text2 != undefined">
								{{item.text2}}
							</view>
						</view>
					</view>
				</view>
				<view class="right">
					<image class="rby" :src="icons[3].url" mode=""></image>
				</view>
			</view>
			<view class="header_foot">
				<view class="left">
					{{productId==5?'实付金额':'尾款最终实付金额'}}
				</view>
				<view class="right">
					<view class="price">
						￥1599
					</view>
					<view class="price1">
						￥{{infos.originalPrice}}
					</view>
				</view>
			</view>
		</view>
		<view class="nav">
			<view class="nav_head" v-if="productId == 1">
				<view class="name">
					<view class="text">
						尽享
					</view>
					<view class="text1">
						{{productId==1?'创始版三大权益':'三大基础权益'}}
					</view>
				</view>
				<view class="detail">
					Enjoy three special benefits
				</view>
			</view>
			<view class="nav_head1" v-if="productId == 1">
				<image class="img" v-if="productId == 1" :src="'https://oss.robot-by.com/quanyi.png?time='+timestamp"
					mode="widthFix"></image>
				<image class="img" v-if="productId != 1" :src="'https://oss.robot-by.com/quanyi1.png?time='+timestamp"
					mode="widthFix"></image>
			</view>
			<view class="image" v-if="imgState">
				<image v-if="productId == 1" @error="checkImg" class="img"
					:src="'https://oss.robot-by.com/order_detail.png?time='+timestamp" mode="widthFix">
				</image>
			</view>
			<view class="address" v-if="address != ''" @click="addressEdit">
				<view class="infos">
					<view class="info">
						<view class="name">
							{{address.name}}
						</view>
						<view class="phone">
							{{address.phone}}
						</view>
					</view>
					<view class="title">
						{{address.province}}{{address.city}}{{address.district}}{{address.detailAddress}}
					</view>
					<view class="title title1">
						邮政编码:{{address.postcode}}
					</view>
					<view class="line"></view>
				</view>
				<view class="right">
					<image class="img" :src="icons[5].url" mode=""></image>
					<view class="text">
						编辑
					</view>
				</view>
			</view>
			<view class="address" v-else @click="addressEdit">
				<view class="infos">
					<view class="info">
						<view class="name">
							点击去添加收货地址
						</view>
					</view>
					<view class="title">
						你暂时还没有填写任何收货地址哦~
					</view>
					<view class="title title1">
						赶快去填写你的地址吧
					</view>
				</view>
			</view>
		</view>
		<view class="footer">
			<u-button v-if="productId == 1" type="primary" @click="buy" shape="circle" text="确认支付"></u-button>
			<u-button v-if="productId == 3" type="primary" @click="buy" shape="circle" text="立即支付 定金¥100"></u-button>
			<u-button v-if="productId == 5" type="primary" @click="buy" shape="circle" text="确认支付"></u-button>
		</view>
		<u-popup :show="show" mode="center" @close="close">
			<view class="show">
				<image class="rby_img" :src="icons[6].url" mode=""></image>
				<view class="show_nav">
					<image class="img" :src="icons[7].url" mode=""></image>
					<view class="text">
						好像支付失败了
					</view>
					<view class="text">
						快去重新支付吧~
					</view>
				</view>
				<view class="show_footer">
					<u-button type="primary" shape="circle" text="重新支付" @click="buy"></u-button>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		getProducts,
		getDefault,
		createOrders,
		deposit,
		userOrders,
		countdown
	} from "@/js/request/api.js"
	export default {
		data() {
			return {
				timestamp: Date.now(),
				productId: '',
				infos: {},
				countdownTime: '',
				address: '',
				list: [{
						text: '版本',
						text1: 'Mini2025创始版'
					},
					{
						text: '颜色',
						text1: '二白本白'
					},
					{
						text: '配饰',
						text1: '萌新户外服 标准版'
					},
					{
						text: '优惠',
						text1: '创始版限时立减',
						text2: '-￥200'
					},
					{
						text: '折扣',
						text1: '会员费用抵扣',
						text2: '-￥0'
					},
					{
						text: '赠送',
						text1: '价值499创始大礼包'
					},
				],
				list1: [{
						text: '版本',
						text1: 'Mini2025限定版'
					},
					{
						text: '颜色',
						text1: '二白本白'
					},
					{
						text: '配饰',
						text1: '萌新户外服 标准版'
					},
					{
						text: '锁单',
						text1: '预订定金',
						text2: '-￥100'
					},
					{
						text: '优惠',
						text1: '尾款享折扣',
						text2: '-￥100'
					},
				],
				icons: [{
						name: "流量",
						text: "流量畅享",
						text1: "2GB/月",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/流量.png"
					},
					{
						name: "对话",
						text: "对话时长",
						text1: "3600分钟/月",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/对话.png"
					},
					{
						name: "电机",
						text: "维修服务",
						text1: "伺服电机",
						text2: "一年免费换新",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/电机.png"
					}, {
						name: "rby_img",
						text: "二白形象",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rby_img.png"
					},
					{
						name: "bg_dian",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/bg_dian.png"
					},
					{
						name: "edit",
						text: "编辑",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/edit.png"
					},
					{
						name: "rby_img3",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rby_img3.png"
					},
					{
						name: "error",
						text: "编辑",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/error.png"
					},
				],
				show: false,
				imgState: true,
				visitsCount: 0,
			}
		},
		onLoad(option) {
			if (option.productId != undefined) {
				this.productId = option.productId
			}
			this.init()
		},
		onShow() {
			var visitsCount = this.visitsCount;
			if (visitsCount > 0) {
				this.init();
			}
			this.visitsCount = visitsCount + 1;
		},
		methods: {
			init() {
				this.getData()
				this.getDefault()
				this.countdown()
			},
			getData() {
				let data = {
					id: this.productId
				}
				getProducts(data).then(res => {
					this.infos = res.data
					if (this.productId == 5) {
						this.list1 = this.list1.slice(0, -2)
						this.list1.push({
							text: '优惠',
							text1: '限定版限时立减',
							text2: '-￥100'
						})
					}
				}).catch(err => {
					console.log(err);
				})
			},
			getDefault() {
				getDefault().then(res => {
					if (res.code == 200) {
						this.address = res.data
					} else {
						this.address = ''
					}
				}).catch(err => {
					console.log(err);
				})
			},
			countdown() {
				let data = {
					id: this.productId
				}
				countdown(data).then(res => {
					this.countdownTime = res.data.countdown
				}).catch(err => {
					console.log(err);
				})
			},
			addressEdit() {
				uni.navigateTo({
					url: '/packageUser/pages/address/address?state=1'
				})
			},
			editAddress() {
				uni.navigateTo({
					url: `/packageUser/pages/address/add?id=${this.address.id}`
				})
			},
			buy() {
				if (this.address.id == undefined) {
					this.$msg('请先填写地址信息')
					return
				}
				var that = this
				let data = {
					productId: this.productId,
					addressId: this.address.id,
					paymentMethod: uni.getStorageSync('platform') == 'wx' ? 'WECHAT' : 'DOUYIN'
				}
				if (this.productId == 1) {
					createOrders(data).then(res => {
						if (res.code == 200) {
							if (uni.getStorageSync('platform') == 'wx') {

								uni.requestPayment({
									provider: 'wxpay',
									timeStamp: String(res.data.wechatPayParams.timeStamp),
									nonceStr: res.data.wechatPayParams.nonceStr,
									package: res.data.wechatPayParams.packageValue,
									signType: res.data.wechatPayParams.signType,
									paySign: res.data.wechatPayParams.paySign,
									success: (result) => {
										let url =
											`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=${this.infos.originalPrice}&productId=${this.productId}&state=0`

										uni.redirectTo({
											url: url
										});
									},
									fail: (err) => {
										that.$msg("您取消了支付");
										return false;
									}
								});
							} else {
								return
								uni.requestPayment({
									provider: 'wxpay',
									timeStamp: String(res.data.paymentInfo.timeStamp),
									nonceStr: res.data.paymentInfo.nonceStr,
									package: res.data.paymentInfo.packageValue,
									signType: res.data.paymentInfo.signType,
									paySign: res.data.paymentInfo.paySign,
									success: (res) => {
										let url =
											`/packageUser/pages/order/success?totalPrice=${that
										.info.totalAmount}&orderNumbers=${data.orderNumbers}
										&orderTypeName=${data.orderTypeName}&goodsName=${data.goodsName}&state=${this.state}&orderId=${data.orderIds}`

										uni.redirectTo({
											url: url
										});
									},
									fail: (err) => {
										that.$msg("您取消了支付");
										return false;
									}
								});
							}
						} else {
							uni.showToast({
								title: res.message,
								duration: 3000
							})
						}
					}).catch((err => {
						console.log(err);
					}))
				} else {
					deposit(data).then(res => {
						if (res.code == 200) {
							if (uni.getStorageSync('platform') == 'wx') {

								uni.requestPayment({
									provider: 'wxpay',
									timeStamp: String(res.data.wechatPayParams.timeStamp),
									nonceStr: res.data.wechatPayParams.nonceStr,
									package: res.data.wechatPayParams.packageValue,
									signType: res.data.wechatPayParams.signType,
									paySign: res.data.wechatPayParams.paySign,
									success: (result) => {
										let url = ''
										if (this.productId == 3) {
											url =
												`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=${100}&productId=${this.productId}&state=1`
										} else if (this.productId == 5) {
											url =
												`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=1499&productId=${this.productId}&state=3`
										}

										uni.redirectTo({
											url: url
										});
									},
									fail: (err) => {
										that.$msg("您取消了支付");
										return false;
									}
								});
							} else {
								uni.requestPayment({
									provider: 'toutiao',
									orderInfo: {
										order_id: res.data.douyinPayParams.data.order_id,
										order_token: res.data.douyinPayParams.data.order_token,
									},
									service: 5,
									success: function(res) {
										if (res.code === 0) {
											let url = ''
											if (this.productId == 3) {
												url =
													`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=${100}&productId=${this.productId}&state=1`
											} else if (this.productId == 5) {
												url =
													`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=1499&productId=${this.productId}&state=3`
											}
											uni.redirectTo({
												url: url
											});
										} else {
											this.$msg('支付失败')
											console.log('支付未完成，状态码:', res.code)
										}
									},
									fail: (err) => {
										console.log(err);
										that.$msg("您取消了支付");
										return false;
									}
								});
							}
						} else {
							uni.showToast({
								title: res.message,
								duration: 3000,
								icon: "none"
							})
						}
					}).catch(err => {
						console.log(err);
					})
				}
			},
			close() {
				this.show = false
				// console.log('close');
			},
			checkImg() {
				this.imgState = false
			}
		}
	}
</script>


<style lang="scss" scoped>
	.content {
		position: relative;
		padding-top: 30rpx;

		.header {

			border-radius: 40rpx;
			border: 1px solid rgba(255, 255, 255, 0.35);
			box-sizing: border-box;
			background-color: #1f1d2b;
			position: relative;
			margin-bottom: 60rpx;

			.header_head {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 0 40rpx;
				padding-bottom: 50rpx;

				.left {
					padding-top: 40rpx;
					position: relative;

					.icons {
						width: 295rpx;
						height: 275rpx;
						position: absolute;
						left: 40rpx;
						top: -60rpx;
					}

					.name {
						font-size: 46rpx;
						font-weight: 600;
						margin-bottom: 90rpx;
					}

					.infos {
						.infos_item {
							display: flex;
							align-items: center;
							margin-bottom: 20rpx;
							font-size: 22rpx;

							.text {
								font-weight: 250;
								color: #d3d6da;
							}

							.shu {
								height: 20rpx;
								border: 1px solid #d3d6d9;
								margin: 0 10rpx;
							}

							.text1 {
								font-weight: 400;
								color: #d3d6d9;
								margin-right: 10rpx;
							}

							.text3 {
								color: #c187f8;
							}
						}
					}
				}

				.right {
					.rby {
						width: 230rpx;
						height: 386rpx;

					}
				}

			}

			.header_foot {
				height: 110rpx;
				border-bottom-left-radius: 40rpx;
				border-bottom-right-radius: 40rpx;
				background-color: #1e304a;
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 0 40rpx;
				box-sizing: border-box;

				.left {
					font-size: 26rpx;
				}

				.right {
					display: flex;
					align-items: center;

					.price {
						font-size: 38rpx;
						color: #d2d5da;
						margin-right: 10rpx;
						position: relative;
					}

					.price::after {
						content: "";
						position: absolute;
						top: 50%;
						left: -5%;
						right: -5%;
						height: 4px;
						background-color: #92f77f;
						transform: rotate(170deg);
					}

					.price1 {
						font-size: 56rpx;
						color: #92f77f;
					}
				}
			}
		}

		.nav {
			margin-bottom: 220rpx;

			.nav_head {
				margin-bottom: 30rpx;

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

			.nav_head1 {
				width: 100%;

				.img {
					width: 100%;
				}
			}

			.image {
				width: 100%;
				margin: 30rpx 0;

				.img {
					width: 100%;
				}
			}

			.address {
				width: 100%;
				border: 1rpx solid rgba(255, 255, 255, 0.35);
				border-radius: 40rpx;
				padding: 40rpx;
				padding-bottom: 30rpx;
				box-sizing: border-box;
				background-color: #1e1d29;
				display: flex;
				align-items: flex-end;
				justify-content: space-between;
				margin-bottom: 20rpx;

				.infos {
					.info {
						display: flex;
						align-items: center;
						margin-bottom: 15rpx;

						.name {
							font-size: 32rpx;
							font-weight: 700;
							margin-right: 20rpx;
						}

						.phone {
							font-size: 26rpx;
						}
					}

					.title {
						font-size: 22rpx;
						color: #FFFFFFCC;
					}

					.title1 {
						margin-bottom: 20rpx;
					}

					.line {
						border: 1px solid #252527;
					}

				}

				.right {
					display: flex;
					align-items: center;

					.img {
						width: 20rpx;
						height: 20rpx;
						margin-right: 10rpx;
					}

					.text {
						font-size: 22rpx;
						color: #d4d3d9;
					}
				}
			}
		}

		.footer {
			width: calc(100% - 60rpx);
			position: fixed;
			bottom: 100rpx;
			left: 30rpx;

			::v-deep .u-button {
				height: 110rpx !important;
				color: #FFF !important;
				background: linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%) !important;

			}

			::v-deep .u-button__text {
				font-size: 42rpx !important;
			}

			.btn {
				width: 100%;
				height: 130rpx;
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

				.times {
					font-size: 20rpx;
					display: flex;
					align-items: center;

					::v-deep .u-count-down__text {
						font-size: 20rpx !important;
						color: #FFF !important;
					}
				}
			}
		}

		::v-deep .u-popup__content {
			background-color: #fff0 !important;
		}

		::v-deep .u-safe-bottom {
			padding-bottom: 0 !important;
		}

		.show {
			width: 440rpx;
			height: 740rpx;
			position: relative;

			.rby_img {
				width: 150rpx;
				height: 260rpx;
				position: absolute;
				top: -85rpx;
				left: calc(50% - 75rpx);
			}

			.show_nav {
				width: 324rpx;
				height: 380rpx;
				border-radius: 40rpx;
				background-color: #FFF;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				position: absolute;
				z-index: 100;
				top: 100rpx;
				left: calc(50% - 167rpx);

				.img {
					width: 410rpx;
					height: 450rpx;
				}

				.text {
					font-size: 26rpx;
					font-weight: 600rpx;
					color: rgba(0, 0, 0, 0.8);
				}
			}

			.show_footer {
				width: 100%;
				position: absolute;
				bottom: 100rpx;
				left: 0;

				::v-deep .u-button {
					height: 110rpx !important;
					color: #FFF !important;
					background: linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%) !important;

				}

				::v-deep .u-button__text {
					font-size: 42rpx !important;
				}
			}
		}
	}
</style>