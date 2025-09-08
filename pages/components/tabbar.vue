<template>
	<view class="conten" :style="{'padding-bototm':bottomSafeHeight}">
		<view class="tabbar">
			<view class="tabbarItem" @click="tabClick(index)" :class="index==1?'tabbarItem1':''"
				v-for="(item,index) in tabList" :key="index">
				<image class="img" :class="index==1?'img1':''"
					:src="index == navgatState?item.url+timestamp:item.url1+timestamp" mode="">
				</image>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			navgatState: {
				type: Number,
				require: 0
			},
		},
		data() {
			return {
				tabList: [{
						url: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/tabbarImg.png?time=',
						url1: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/isTabbarImg.png?time='
					},
					{
						url: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/tabbarImg1.png?time=',
						url1: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/isTabbarImg1.png?time='
					},
					{
						url: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/tabbarImg2.png?time=',
						url1: 'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/isTabbarImg2.png?time='
					}
				],
				timestamp: Date.now(),
				bottomSafeHeight: 0,
			}
		},
		onLoad() {
			const systemInfo = uni.getSystemInfoSync();
			const menuButtonInfo = uni.getMenuButtonBoundingClientRect();

			const statusBarHeight = systemInfo.statusBarHeight;
			const titleBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
			const navBarHeight = statusBarHeight + titleBarHeight;
			const bottomSafeHeight = systemInfo.safeAreaInsets?.bottom || systemInfo.windowBottom || 0;
			this.bottomSafeHeight = bottomSafeHeight + 'px'
		},
		methods: {
			tabClick(e) {
				if (e == this.navgatState) {
					return
				}
				if (e == 0) {
					uni.reLaunch({
						url: '/pages/tabbar/homePage'
					});
				} else if (e == 1) {
					uni.setStorageSync('guideState', 1)
					uni.reLaunch({
						url: '/pages/tabbar/rbyPage'
					});

				} else if (e == 2) {
					uni.reLaunch({
						url: '/pages/tabbar/myPage'
					});
				}
				this.$emit('tabClick', this.navgatState)
			},
		}

	}
</script>

<style lang="scss" scoped>
	.conten {
		width: 100vw;
		position: fixed;
		left: 0;
		bottom: 0;



		.tabbar {
			width: 100%;
			display: flex;
			align-items: center;
			justify-content: space-between;
			background-color: #DDE7FF;
			position: relative;

			.tabbarItem {
				width: calc((100% - 120rpx)/2);
				display: flex;
				align-items: center;
				justify-content: center;
				margin: 25rpx 0;

				.img {
					width: 150rpx;
					height: 70rpx;
				}
			}

			.tabbarItem1 {
				width: 120rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin: 0;
				position: absolute;
				bottom: 20rpx;
				left: calc(50% - 60rpx);

				.img1 {
					width: 100rpx;
					height: 100rpx;
					padding: 10rpx;
					background-color: #DDE7FF;
					border-radius: 50%;
				}
			}
		}
	}
</style>