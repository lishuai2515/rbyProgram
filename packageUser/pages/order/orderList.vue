<template>
	<view class="content">
		<view class="nav">
			<view class="list" v-if="list.length != 0">
				<u-swipe-action ref="uSwipeAction">
					<u-swipe-action-item :options="options1" v-for="(item,index) in list" :key="index"
						@click="isDel(index)">
						<view class="list_item" @click="jumpToDetail(item.id)">
							<view class="left">
								<image class="img" :src="icons[0].url" mode="heightFix"></image>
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
											{{item.statusName}}
										</view>
										<view class="version"
											:class="item.items[0].productVersion =='限定版'?'version1':''">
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
							</view>
						</view>
					</u-swipe-action-item>
				</u-swipe-action>
			</view>
			<view class="list" v-else>
				<u-empty marginTop="200" mode="order" text="您还没有订单哦~">
				</u-empty>
			</view>
		</view>
		<u-modal :show="delState" :showCancelButton="true" content='确定要删除此订单吗？' @confirm="delOrder()"
			@cancel="delState = false"></u-modal>
	</view>
</template>

<script>
	import {
		userOrders,
		delOrder
	} from "@/js/request/api.js"
	export default {
		data() {
			return {
				list: [],
				orderId: "",
				icons: [{
					name: "rby_img6",
					url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/rby_img5.png.png"
				}, ],
				options1: [{
					text: '删除'
				}],
				delState: false,
				visitsCount: 0,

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
					this.list = res.data
					for (var i = 0; i < this.list.length; i++) {
						let text = this.list[i].orderNo.slice(-10)
						this.list[i].orderNo = text
						
					}
				}).catch(err => {
					console.log(err);
				})
			},
			isDel(index) {
				this.orderId = this.list[index].id
				this.delState = true
			},
			delOrder() {
				this.$refs.uSwipeAction.closeOther();
				let data = {
					orderId: this.orderId
				}
				delOrder(data).then(res => {
					this.delState = false
					this.$msg(res.message)
					if (res.code == 200) {
						setTimeout(() => {
							this.getData()
						}, 1000)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			jumpToDetail(id) {
				uni.navigateTo({
					url: `/packageUser/pages/order/orderDetail?orderId=${id}`
				})
			},
		},

	}
</script>

<style lang="scss" scoped>
	.content {
		.nav {
			.list {
				margin-bottom: 150rpx;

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
						padding: 30rpx 50rpx 30rpx 40rpx;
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
						.adoptState1 {
							background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adoptState2.png');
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
					}
				}
			}
		}
	}
</style>