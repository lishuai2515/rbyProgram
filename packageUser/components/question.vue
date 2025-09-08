<template>
	<view class="component">
		<u-popup :show="show1" round="10" :safeAreaInsetBottom="false" mode="bottom" @close="show1Close">
			<view class="show">
				<view class="show_nav">
					<view class="show_nav_head">
						<view class="text">
							领养功能常见问题
						</view>
						<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/title_bg.png" mode=""></image>
					</view>
					<view class="show_nav_titles">
						<view class="item">
							<view class="item_head">
								领养功能是什么
							</view>
							<view class="item_nav">
								<view class="text">
									领养就是在一堆生命体中挑选出你最喜欢的那一个，从此成为你的机器人。
								</view>
							</view>
						</view>
						<view class="item">
							<view class="item_head">
								多个订单如何领养
							</view>
							<view class="item_nav">
								<view class="text">
									每个订单对应领养一个机器人生命体，多个订单需要从订单详情进入。
								</view>
								<view class="text">
									领养路径：在小程序首页-我的-订单列表-进入订单详情，开启领养流程。
								</view>
							</view>
						</view>
						<view class="item">
							<view class="item_head">
								想要赠送好友该如何操作
							</view>
							<view class="item_nav">
								<view class="text">
									在领养入口或订单详情页均有“赠送”按钮，您可以点击赠送，按照流程操作即可。
								</view>
								<view class="text">
									温馨提示：如果想将自己购买的订单赠送给他人，务必等赠送功能上线之后，完成赠送之后，让它真正的主人开启领养哦！
								</view>
							</view>
						</view>
						<view class="item">
							<view class="item_head">
								领养后哪些信息可以修改
							</view>
							<view class="item_nav">
								<view class="text">
									领养后可修改的信息为：机器人的学名、您所在的城市、机器人对您的称呼。
								</view>
							</view>
						</view>
						<view class="item">
							<view class="item_head">
								选了性格之后二白的性格还能变吗
							</view>
							<view class="item_nav">
								<view class="text">
									首次选定的性格为机器人的初始性格，它会随着您与它的相处，慢慢养成完整的性格。
								</view>
								<view class="text">
									性格变化因素跟主人与它的互动方式、互动内容、互动频次相关联。
								</view>
							</view>
						</view>
						<view class="item">
							<view class="item_head">
								领养结束后要做什么
							</view>
							<view class="item_nav">
								<view class="text">
									领养结束后，即将开启机器人的养成流程～敬请期待！
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default ({
		props: {
			show1: {
				type: Boolean,
				default: false
			}
		},
		methods:{
			show1Close() {
				this.$emit('show1Close', false);
			}
		}
	})
</script>

<style lang="scss" scoped>
	::v-deep .u-popup__content {
		background-color: rgba(0, 0, 0, 0) !important;
	}
	.show {
		width: 100%;
		max-height: 50vh;
		box-sizing: border-box;
		overflow-y: auto;
		border-top-left-radius: 20rpx;
		border-top-right-radius: 20rpx;
		background: linear-gradient(360deg, #EBE2FF 0%, #EBE2FF 111.89%);
		padding: 40rpx 50rpx;
		padding-bottom: 100rpx;

		.show_nav {
			padding: 40rpx;
			background-color: #FFF;
			border-radius: 20rpx;

			.show_nav_head {
				position: relative;
				margin-bottom: 50rpx;
				.text {
					width: 100%;
					text-align: center;
					font-size: 46rpx;
					font-weight: 700rpx;
					color: rgba(40, 23, 39, 1);
				}
				.img {
					width: 150rpx;
					height: 30rpx;
					position: absolute;
					bottom: -20rpx;
					right: 80rpx;
					
				}
			}

			.show_nav_titles {
				.item {
					font-size: 26rpx;
					margin-bottom: 70rpx;

					.item_head {
						color: #ab63dd;
						font-weight: bold;
						margin-bottom: 20rpx;
					}

					.item_nav {
						color: #604a62;
						.text {
							line-height: 40rpx;
						}
					}
				}
			}
		}

	}
</style>