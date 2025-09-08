<template>
	<view class="content">
		<view class="nav">
			<view class="list" v-if="list.length != 0">
				<view class="list_item" @click="chooseOrder(item.id,index)" v-for="(item,index) in list" :key="index">
					<view class="left">
						<image class="img" :src="icons[0].url" mode="heightFix"></image>
					</view>
					<view class="right">
						<view class="infos">
							<view class="order_num">
								订单号 {{item.orderNo}}
							</view>
							<view class="state">
								<view class="text">
									{{item.statusName}}
								</view>
								<view class="version" :class="item.items[0].productVersion =='限定版'?'version1':''">
									{{item.items[0].productVersion}}
								</view>
							</view>
							<view class="text">
								你的二白Mini正在构建中
							</view>
							<view class="text">
								再耐心等待几天吧~
							</view>
						</view>
						<image class="img" :src="item.isChecked?icons[1].url:icons[2].url"
							mode=""></image>
					</view>
				</view>
			</view>
			<view class="list" v-else>
				<u-empty marginTop="200" mode="order" text="您还没有订单哦~">
				</u-empty>
			</view>
		</view>
		<view class="footer">
			<u-button type="primary" @click="jumpToDetail" shape="circle" text="确认订单"></u-button>
		</view>
	</view>
</template>

<script>
	import {
		userOrders,
	} from "@/js/request/api.js"
	export default {
		data() {
			return {
				list: [],
				orderId: "",
				icons: [{
						name: "rby_img6",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/rby_img5.png.png"
					},
					{
						name: "selected",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/selected.png"
					},
					{
						name: "isSelected",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/isSelected.png"
					},
				],
				options1: [{
					text: '删除'
				}],
				delState: false,
				visitsCount: 0,
				chooseId: '',

			}
		},
		onLoad() {
			this.getData()
		},
		onShow() {
			var visitsCount = this.visitsCount;
			if (visitsCount > 0) {
				this.getData();
			}
			this.visitsCount = visitsCount + 1;
		},
		methods: {
			getData() {
				let data = {
					userId: uni.getStorageSync('userId')
				}
				userOrders(data).then(res => {
					const arr = res.data.filter(order => order.giftStatus == 0);
					this.list = arr
					console.log(this.list);
					for (var i = 0; i < this.list.length; i++) {
						let text = this.list[i].orderNo.slice(-10)
						this.list[i].orderNo = text
						this.list[i].isChecked = false
					}
				}).catch(err => {
					console.log(err);
				})
			},
			chooseOrder(id, e) {
				for (var i = 0; i < this.list.length; i++) {
					this.list[i].isChecked = false
				}
				this.chooseId = ''
				this.list[e].isChecked = true
				this.chooseId = id
			},
			jumpToDetail(id) {
				if(this.chooseId == '') {
					this.$msg('请先选择订单')
					return
				}
				uni.redirectTo({
					url: `/packageUser/pages/donate/giftNotice?orderId=${this.chooseId}&state=0`
				})
			},
		},

	}
</script>

<style lang="scss" scoped>
	.content {
		.nav {
			height: 80vh;
			overflow: auto;
			padding-bottom: 30rpx;

			.list {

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
					margin-bottom: 30rpx;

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
						padding: 30rpx 20rpx 30rpx 40rpx;
						box-sizing: border-box;
						display: flex;
						align-items: flex-end;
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
							background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adoptState2.png');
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
									font-size: 32rpx;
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

						.img {
							width: 35rpx;
							height: 35rpx;
						}
					}
				}
			}
		}

		.footer {
			display: flex;
			align-items: center;
			justify-content: center;

			::v-deep .u-button {
				width: 330rpx !important;
				height: 80rpx !important;
			}
		}
	}
</style>