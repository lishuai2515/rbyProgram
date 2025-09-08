<template>
	<view class="content">
		<!-- 		<image @click="returnToHome" class="return" :style="{'top':buttonTop}"
			src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png" mode=""></image> -->
		<view class="header">
			<view class="user">
				<view class="avatar" @click="changeInfo">
					<image class="img" :src="infos.userInfo.avatar+'?time='+timestamp" mode="aspectFill"></image>
					<view class="number">
						{{number}}
					</view>
				</view>
				<view class="name" @click="changeInfo">
					{{infos.userInfo.nickname}}
				</view>
				<view class="text">
					和机器人萌宠的日常，从这里开始~
				</view>
			</view>
		</view>
		<view class="nav">
			<view class="nav_header">
				<view class="nav_header_head">
					<view class="nav_header_head_item" @click="jump(index)" v-for="(item,index) in tabList"
						:key="index">
						<view class="image">
							<image class="img" :src="item.img" mode=""></image>
						</view>
						<view class="text">
							{{item.text}}
						</view>
					</view>
				</view>
				<view class="line"></view>
				<view class="nav_header_foot" @click="checkTab(index)">
					<view class="nav_header_foot_item" v-if="index <= 2" v-for="(item,index) in icons" :key="index">
						<view class="item">
							<view class="imgs">
								<image class="img" :src="item.url" mode=""></image>
							</view>
							<view class="texts">
								<view class="text">
									{{item.text}}
								</view>
								<view class="text1">
									{{item.text1}}
								</view>
							</view>
						</view>

					</view>
				</view>
			</view>
			<view class="list">
				<u-swipe-action ref="uSwipeAction">
					<u-swipe-action-item :options="options1" v-for="(item,index) in infos.orders" :key="index"
						@click="isDel(index)">
						<view class="list_item" @click="jumpToDetail(item.orderId)">
							<view class="left">
								<image class="img" :src="icons[5].url" mode="heightFix"></image>
							</view>
							<view class="right">
								<view class="adoptState" v-if="item.adoptStatus==0&&item.orderNumber != null">
									可领养
								</view>
								<view class="adoptState adoptState1" v-if="item.giftStatus == 2">
									已赠送
								</view>
								<view class="infos">
									<view class="order_num">
										订单号 {{item.orderNo}}
									</view>
									<view class="state">
										<view class="text">
											{{item.statusDesc}}
										</view>
										<view class="version"
											:class="item.productInfo.productVersion =='限定版'?'version1':''">
											{{item.productInfo.productVersion =='限定版'?'限定版':'创始版'}}
										</view>
									</view>
									<view class="text">
										你的二白Mini正在构建中
									</view>
									<view class="text">
										再耐心等待几天吧~
									</view>
								</view>
							</view>
						</view>
					</u-swipe-action-item>
				</u-swipe-action>
			</view>
		</view>
		<view class="programVersion">
			— 当前版本 {{version}} 正式版 —
		</view>
		<div class="login" v-if="phoneState == 0">
			<u-button @getphonenumber="getPhone" open-type="getPhoneNumber"></u-button>
		</div>
		<view class="login" v-if="phoneState==1&&login_btn">
			<u-button @click="login"></u-button>
		</view>
		<!-- 		<view class="footer">
			<view class="btn">
				<u-button shape="circle" @click="jumpToWord" text="我要留言"></u-button>
			</view>
			<view class="btn1">
				<u-button type="primary" shape="circle" text="去订购" @click="buy"></u-button>
			</view>
		</view> -->
		<u-popup :show="show" mode="center" :safeAreaInsetBottom="false" round="20" @close="show = false">
			<view class="show">
				<image class="rby_img" :src="'https://oss.robot-by.com/rby_img3.png?time='+timestamp" mode=""></image>
				<view class="show_nav">
					<image show-menu-by-longpress class="img" :src="serviceState==0?icons[7].url:icons[8].url" mode="">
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
		<u-popup :show="show1" :closeable="true" customStyle="top:-200rpx" mode="center" :safeAreaInsetTop="true"
			round="20" @close="show1 = false">
			<view class="show1">
				<view class="show1_head">
					<image class="img" @click="chooseavatar" :src="userInfo.avatar" mode="aspectFill"></image>
				</view>
				<view class="ipt">
					<view class="text">
						昵称：
					</view>
					<u--input :focus="focusShow" type='nickname' @focus="chick" confirmType="done" placeholder="请输入名称"
						border="bottom" v-model="userInfo.name"></u--input>
				</view>
				<view class="foot">
					<u-button type="primary" shape="circle" text="提交" @click="submit"></u-button>
				</view>
			</view>
		</u-popup>
		<u-modal :show="delState" :showCancelButton="true" content='确定要删除此订单吗？' @confirm="delOrder()"
			@cancel="delState = false"></u-modal>
		<footTabbar :navgatState="navgatState" @tabClick="tabClick"></footTabbar>
	</view>
</template>

<script>
	import {
		getUserData,
		update,
		fileUpdate,
		delOrder,
		wechat,
		douyin,
	} from "@/js/request/api.js"
	import {
		getCode
	} from "@/js/request/api2"
	import footTabbar from "../components/tabbar.vue"
	export default {
		components: {
			footTabbar
		},
		data() {
			return {
				version: "",
				navgatState: 2,
				infos: {
					userInfo: {
						nickname: '',
						avatar: "https://oss.robot-by.com/rbyImg.png",
					},
					orders: []
				},
				userInfo: {
					avatar: "https://oss.robot-by.com/rbyImg.png",
					name: "",
					code: "",
				},
				tabList: [{
						img: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/my_icon.png',
						text: "我的订单",
						url: "/packageUser/pages/order/orderList"
					},
					{
						img: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/my_icon1.png',
						text: "地址管理",
						url: "/packageUser/pages/address/address?state=0"
					},
					{
						img: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/my_icon3.png',
						text: "联系客服",
					}
				],
				orderId: '',
				checkCode: '',
				timestamp: '',
				number: '',
				icons: [{
						name: "walnut",
						text: '核桃值',
						text1: "0颗",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/walnut.png"
					},
					{
						name: "vip",
						text: '预售折扣',
						text1: "待生效",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/vip.png"
					},
					{
						name: "discount",
						text: '会员权益',
						text1: "待生效",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/discount.png"
					},
					{
						name: "service",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/service.png"
					},
					{
						name: "address",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/address.png"
					},
					{
						name: "rby_img5",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/rby_img5.png.png"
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
				],
				options1: [{
					text: '删除'
				}],
				serviceState: 0,
				show: false,
				show1: false,
				focusShow: false,
				delState: false,
				visitsCount: 0,
				buttonTop: 0,
				phoneState: 2,
				phoneCode: "",
				login_btn: false,

			}
		},
		onLoad() {
			this.version = uni.getStorageSync('version')
			const systemInfo = uni.getSystemInfoSync();
			const menuButtonInfo = uni.getMenuButtonBoundingClientRect();

			const statusBarHeight = systemInfo.statusBarHeight;
			const titleBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
			const navBarHeight = statusBarHeight + titleBarHeight;
			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';
			this.timestamp = Date.now()
			this.getUserData()
			this.getCode()
			if (uni.getStorageSync('phone') != '') {
				this.number = uni.getStorageSync('phone').slice(-4)
			}
			if (uni.getStorageSync('platform') == 'wx') {
				this.serviceState = 0
			} else {
				this.serviceState = 1
			}
			// if (uni.getStorageSync('phone') == '') {
			// 	this.phoneState = 0
			// }
		},
		onShow() {
			var visitsCount = this.visitsCount;
			if (visitsCount > 0) {
				this.getUserData();
				this.getCode()
			}
			this.visitsCount = visitsCount + 1;
		},
		onHide() {
			this.show1 = false
			this.focusShow = false
		},
		methods: {

			getUserData() {
				let data = {
					page: 1,
					size: 100
				}
				getUserData(data).then(res => {
					this.infos = res.data
					uni.setStorageSync('phone', res.data.userInfo.mobile)
					let list = this.infos.orders.slice(0, 1)
					this.infos.orders = list
					for (var i = 0; i < this.infos.orders.length; i++) {
						let text = this.infos.orders[i].orderNo.slice(-10)
						this.infos.orders[i].orderNo = text
					}
					this.number = uni.getStorageSync('phone').slice(-4)
					this.icons[0].text1 = res.data.walletInfo.walnutValue + '颗'
				}).catch(err => {
					console.log(err);
				})
			},
			getPhone(datas) {
				if (datas.detail.errMsg == "getPhoneNumber:ok") {
					this.phoneState = 1
					this.phoneCode = datas.detail.code
					this.login_btn = true
					uni.removeStorageSync('isTourist')
				} else {
					this.$msg('请先授权手机号')
				}
			},
			login(e) {
				let that = this;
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
									that.wxLogin(date, e)
								} else {
									that.dyLogin(date, e)
								}
							}
						})
					}
				});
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
						this.$msg('授权成功')
						this.phoneState = 2
						this.getUserData()
					} else {
						this.$msg("授权失败")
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
						this.$msg('授权成功')
						this.phoneState = 2
						this.getUserData()
					} else {
						this.$msg("授权失败")
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			getCode() {
				getCode().then(res => {
					if (res.affectedDocs == 1) {
						this.checkCode = res.result.message
					}
				}).catch(err => {
					console.log(err);
				})
			},
			changeInfo() {
				// this.userInfo.avatar = this.infos.userInfo.avatar
				this.userInfo.name = this.infos.userInfo.nickname
				this.userInfo.avatar = this.infos.userInfo.avatar
				this.show1 = true
			},
			chooseavatar() {
				var that = this
				uni.chooseImage({
					count: 1, // 只能选择一张图片
					sizeType: ['compressed'], // 可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有
					success: (res) => {
						const tempFilePaths = res.tempFilePaths;
						uni.uploadFile({
							url: 'https://shop.robot-by.com/api/api/file/upload',
							filePath: tempFilePaths[0],
							name: 'file',
							header: {
								'Content-Type': 'Content-Type: multipart/form-data;'
							},
							success: (uploadFileRes) => {
								that.$msg('图片上传成功')
								that.userInfo.avatar = JSON.parse(uploadFileRes.data).data.fileUrl
								that.show1 = true
							}
						});
					}
				});
			},
			chick() {
				this.focusShow = true;
			},
			isDel(index) {
				this.orderId = this.infos.orders[index].orderId
				this.delState = true
			},
			delOrder() {
				this.$refs.uSwipeAction.closeOther();
				let data = {
					orderId: this.orderId
				}
				delOrder(data).then(res => {
					this.$msg(res.message)
					this.delState = false
					if (res.code == 200) {
						setTimeout(() => {
							this.getUserData()
						}, 1000)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			submit() {
				if (this.checkCode != '') {
					if (this.checkCode == this.userInfo.name) {
						uni.setStorageSync('code', this.checkCode)
						this.buy()
						return
					}
				}
				let data = {
					nickname: this.userInfo.name,
					avatar: this.userInfo.avatar
				}
				update(data).then(res => {
					this.$msg(res.message)
					this.show1 = false
					this.focusShow = false
					if (res.code == 200) {
						setTimeout(() => {
							this.getUserData()
						}, 2000)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			checkTab(e) {
				if (e == 0) {
					this.$msg('功能暂未开放')
				}
			},
			jumpToAddress() {
				uni.navigateTo({
					url: `/packageUser/pages/address/address?state=0`
				})
			},
			jumpToDetail(id) {
				uni.navigateTo({
					url: `/packageUser/pages/order/orderDetail?orderId=${id}`
				})
			},
			jumpToWord() {
				uni.navigateTo({
					url: '/packageUser/pages/leaveWord/index?productId=1'
				})
			},
			buy() {
				uni.navigateTo({
					url: '/packageUser/pages/order/require?productId=1'
				})
			},
			jump(e) {
				let url = ''
				if (e != 2) {
					url = this.tabList[e].url
					uni.navigateTo({
						url: url
					})
				} else {
					this.show = true
				}
			},
			returnToHome() {
				uni.navigateBack();
			},
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			tabClick(data) {
				this.navgatState = data
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 40rpx;
		width: 100%;
		height: 100vh;
		background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/myPage_bg.png');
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
			margin-bottom: 40rpx;

			.header_head {
				display: flex;
				align-items: baseline;
				justify-content: space-between;
				margin-bottom: 30rpx;

				.right {
					display: flex;
					align-items: center;

					.img {
						width: 40rpx;
						height: 40rpx;
						padding: 10rpx;
						margin-left: 30rpx;
						border-radius: 50rpx;
						border: 1px solid rgba(194, 194, 194, 0.6);
					}
				}
			}

			.user {
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;

				.avatar {
					width: 265rpx;
					position: relative;

					.img {
						width: 100%;
						height: 265rpx;
						border-radius: 50%;
					}

					.number {
						width: 180rpx;
						height: 64rpx;
						text-align: center;
						line-height: 64rpx;
						border-radius: 100px;
						background: linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%);
						font-size: 34rpx;
						position: absolute;
						top: 220rpx;
						left: calc(50% - 90rpx);
					}
				}

				.name {
					font-size: 50rpx;
					font-weight: 800;
					margin-top: 50rpx;
					margin-bottom: 10rpx;
				}

				.text {
					font-size: 24rpx;
					font-weight: 300;
					color: #99999c;
				}
			}
		}

		.nav {
			.nav_header {
				padding: 50rpx;
				box-sizing: border-box;
				background-color: #1f1d2d;
				border: 1rpx solid #65646e;
				border-radius: 30rpx;
				margin-bottom: 50rpx;

				.nav_header_head {
					display: grid;
					grid-column-gap: 20rpx;
					grid-template-columns: repeat(3, 1fr);
					margin-bottom: 60rpx;
					flex: 1;

					.nav_header_head_item {
						display: flex;
						flex-direction: column;
						align-items: center;
						justify-content: center;

						.image {
							width: 95rpx;
							height: 95rpx;
							border-radius: 100rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							margin-bottom: 20rpx;

							.img {
								width: 100%;
								height: 100%;
							}
						}

						.text {
							font-size: 22rpx;
						}
					}
				}

				.line {
					width: 100%;
					height: 2rpx;
					background-color: #65646e;
					margin-top: 50rpx;
					margin-bottom: 50rpx;
				}

				.nav_header_foot {
					width: 100%;
					display: flex;
					align-items: center;
					justify-content: space-between;

					.nav_header_foot_item {
						.item {
							display: flex;
							align-items: center;

							.imgs {
								margin-right: 5rpx;

								.img {
									width: 60rpx;
									height: 60rpx;
									margin-right: 10rpx;
								}
							}

							.texts {
								.text {
									color: #a5a4a8;
									font-size: 22rpx;
								}

								.text1 {
									color: #d2d2d4;
									font-size: 26rpx;
								}
							}
						}
					}
				}

			}

			.list {
				margin-bottom: 40rpx;

				::v-deep .u-swipe-action-item {
					height: 210rpx !important;
					border-radius: 30rpx !important;
					margin-bottom: 30rpx !important;
				}

				::v-deep .u-swipe-action-item__content {
					background-color: #0a0821 !important;
				}

				::v-deep .u-swipe-action-item__right__button__wrapper {
					background-color: #FF3877 !important;
				}

				.list_item {
					height: 210rpx;
					display: flex;
					align-items: center;
					overflow: hidden;
					border-radius: 30rpx;
					background-color: #24223e;

					.left {
						width: 220rpx;
						height: 210rpx;
						border-top-left-radius: 30rpx;
						border-bottom-left-radius: 30rpx;
						background-color: rgba(0, 91, 218, 1);
						padding: 0 14rpx;

						.img {
							width: 250rpx;
							height: 210rpx;
						}
					}

					.right {
						width: calc(100% - 250rpx);
						height: 100%;
						padding: 0rpx 50rpx 30rpx 30rpx;
						box-sizing: border-box;
						display: flex;
						align-items: center;
						justify-content: space-between;
						position: relative;

						.adoptState {
							width: 130rpx;
							height: 50rpx;
							line-height: 40rpx;
							font-size: 22rpx;
							font-weight: bold;
							text-align: center;
							position: absolute;
							top: 0;
							right: -10rpx;
							background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adoptState.png');
							background-repeat: no-repeat;
							background-size: 100% 100%;
						}

						.adoptState1 {
							background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adoptState2.png');
						}

						.infos {
							color: #FFF;

							.order_num {
								font-size: 18rpx;
								color: #FFFFFF99;
							}

							.state {
								display: flex;
								align-items: center;
								margin-top: 20rpx;
								margin-bottom: 25rpx;

								.text {
									font-size: 30rpx;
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

							.text {
								color: #d2d2d5;
								font-size: 18rpx;
							}

						}
					}
				}
			}
		}

		.programVersion {
			color: #A7A7B2;
			font-size: 26rpx;
			font-weight: 400;
			text-align: center;
		}

		.footer {
			display: flex;
			align-items: center;
			justify-content: space-between;
			width: calc(100% - 100rpx);
			position: absolute;
			bottom: 50rpx;
			left: 50rpx;
			z-index: 100;

			.btn {
				width: calc(50% - 15rpx);
				margin-right: 30rpx;

				::v-deep .u-button {
					height: 110rpx !important;
					font-size: 42rpx !important;
					background-color: #21344d !important;
					border: 1px solid #066EFC !important;
					color: #066EFC !important;
				}
			}

			.btn1 {
				width: calc(50% - 15rpx);

				::v-deep .u-button {
					height: 110rpx !important;
					font-size: 42rpx !important;
					color: #FFF !important;
					background: linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%) !important;

				}
			}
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
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;
			padding: 0 30rpx;

			.show1_head {
				button {
					width: 200rpx;
					height: 200rpx;
					border-radius: 50%;
					padding: 0;
				}

				.img {
					width: 200rpx;
					height: 200rpx;
					border-radius: 50%;
				}
			}

			.ipt {
				display: flex;
				align-items: center;
				margin: 20rpx 0;

				.text {
					font-size: 24rpx;
					margin-right: 20rpx;
					color: #000;
				}
			}

			.foot {
				width: 100%;
				padding-bottom: 20rpx;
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
	}
</style>