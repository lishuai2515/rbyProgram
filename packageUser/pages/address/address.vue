<template>
	<view class="content">
		<view class="nav">
			<view class="list" v-if="list.length != 0">
				<view class="list_item" @click="changeDefault(index)" v-for="(item,index) in list" :key="index">
					<view class="infos">
						<view class="info">
							<view class="name">
								{{item.name}}
							</view>
							<view class="phone">
								{{item.phone}}
							</view>
						</view>
						<view class="title">
							{{item.province}}{{item.city}}{{item.district}}{{item.detailAddress}}
						</view>
						<view class="title title1" v-if="item.postcode != ''">
							邮政编码:{{item.postcode}}
						</view>
						<view class="line"></view>
					</view>
					<view class="item_foot">
						<view class="left"v-if="checkState != 0">
							<image  class="img" :src="item.isDefault?icons[3].url:icons[4].url"
								mode=""></image>
							<view class="text">
								选择该地址
							</view>
						</view>
						<view class="left" v-else>
							
						</view>
						<view class="right">
							<view class="right_ite" v-for="(ite,ind) in icons" :key="ind"
								@click.stop="option(ind,index)">
								<view class="ite_detail" v-if="ind <= 1">
									<image class="img" :src="ite.url" mode=""></image>
									<view class="text">
										{{ite.text}}
									</view>
								</view>
							</view>
						</view>
					</view>

				</view>
			</view>
			<view class="list1" v-else>
				<image class="img" :src="icons[5].url" mode=""></image>
				<view class="text">
					您还没有地址哦
				</view>
				<view class="text">
					快去新建一个您的地址迎接二白吧~
				</view>
			</view>
		</view>
		<view class="footer">
			<u-button type="primary" @click="jumpToAdd" shape="circle" text="新增地址"></u-button>
		</view>
		<u-modal :show="show" :showCancelButton="true" content='您确定要删除吗？' @confirm="delAddress"
			@cancel="show = false "></u-modal>
	</view>
</template>

<script>
	import {
		getAddressList,
		setDefault,
		delAddress,
		orderAddress
	} from "@/js/request/api.js"
	export default {
		data() {
			return {
				state: 0,
				checkState: 0,
				orderId: "",
				list: [],
				icons: [
					// {
					// 	name: "shares",
					// 	text: "分享",
					// 	url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/share.png"
					// },
					{
						name: "edit",
						text: "编辑",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/edit.png"
					},
					{
						name: "delete",
						text: "删除",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/delete.png"
					},
					{
						name: "selected",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/selected.png"
					},
					{
						name: "isSelected",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/isSelected.png"
					},
					{
						name: "address_empty",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/address_empty.png"
					},
				],
				show: false,
				chooseIndex: 0,
				visitsCount: 0,
			}
		},
		onLoad(option) {
			if (option.state != undefined) {
				this.state = option.state
			}
			if (option.orderId != undefined) {
				this.orderId = option.orderId
			}
			this.checkState = option.state
			this.getAddressList()
		},
		onShow() {
			var visitsCount = this.visitsCount;
			if (visitsCount > 0) {
				this.getAddressList();
			}
			this.visitsCount = visitsCount + 1;
		},
		methods: {
			getAddressList() {
				getAddressList().then(res => {
					this.list = res.data.addresses
				}).catch((err => {
					console.log(err);
				}))
			},
			changeDefault(e) {
				if (this.checkState == 0) {
					this.jumpToEdit(e)
					return
				} else if (this.checkState == 1) {
					let data = {
						id: this.list[e].id
					}
					setDefault(data).then(res => {
						if (res.code == 200) {
							uni.navigateBack({
								delta: 1
							})
						}
						this.$msg(res.message)
					})
				} else if (this.checkState == 2) {
					let data = {
						orderId: this.orderId,
						addressId: this.list[e].id
					}
					orderAddress(data).then(res => {
						if (res.code == 200) {
							uni.navigateBack({
								delta: 1
							})
						} else {
							this.$msg(res.message)
						}
					}).catch(err => {
						console.log(err);
					})
				}
			},
			delAddress() {
				var that = this
				this.show = false
				let data = {
					id: this.list[this.chooseIndex].id
				}
				delAddress(data).then(res => {
					if (res.code == 200) {
						setTimeout(() => {
							that.getAddressList()
						}, 2000)
						this.$msg(res.data)
					} else {
						this.$msg(res.message)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			option(ind, index) {
				this.chooseIndex = index
				// 	if (ind == 0) {

				// 	} else if (ind == 1) {
				// 		this.jumpToEdit(index)
				// 	} else {
				// 		this.show = true
				// 	}
				// },
				if (ind == 0) {
					this.jumpToEdit(index)
				} else if (ind == 1) {
					this.show = true
				}
			},
			jumpToAdd() {
				uni.navigateTo({
					url: `/packageUser/pages/address/add`
				})
			},
			jumpToEdit(e) {
				uni.navigateTo({
					url: `/packageUser/pages/address/add?id=${this.list[e].id}?state=0`
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		position: relative;

		.nav {
			height: calc(100% - 170rpx);
			overflow: auto;

			.list {
				.list_item {
					padding: 30rpx 40rpx 30rpx 30rpx;
					box-sizing: border-box;
					border-radius: 30rpx;
					border: 1px solid #FFFFFF59;
					margin-bottom: 30rpx;

					.infos {
						.info {
							display: flex;
							align-items: center;
							margin-bottom: 30rpx;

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

					.item_foot {
						display: flex;
						align-items: center;
						justify-content: space-between;
						margin-top: 20rpx;

						.text {
							font-size: 22rpx;
							color: #FFFFFFCC;
						}

						.img {
							width: 20rpx;
							height: 20rpx;
							margin-right: 10rpx;
						}

						.left {
							display: flex;
							align-items: center;

						}

						.right {
							display: flex;
							align-items: center;

							.right_ite {
								.ite_detail {
									display: flex;
									align-items: center;
									margin-left: 40rpx;
								}
							}
						}
					}
				}
			}

			.list1 {
				height: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;

				.img {
					width: 130rpx;
					height: 140rpx;
					margin-bottom: 50rpx;
				}

				.text {
					font-size: 22rpx;
					color: #FFFFFFCC;
				}
			}
		}

		.footer {
			width: calc(100% - 60rpx);
			position: absolute;
			bottom: 50rpx;
			left: 30rpx;

			::v-deep .u-button {
				height: 100rpx !important;

				::v-deep .u-button__text {
					font-size: 42rpx !important;
				}
			}
		}
	}
</style>