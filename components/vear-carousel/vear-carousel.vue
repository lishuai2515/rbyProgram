<template>
	<swiper class="image-container" previous-margin="140rpx" next-margin="140rpx" :current='currentIndex' circular
		@change="swiperChange">
		<swiper-item :class="currentIndex == index ? 'swiper-item' : 'swiper-item-side'"
			v-for="(item, index) in imgList" :key="index">
			<image :class="currentIndex == index ? 'item-img' : 'item-img-side'" :src="item.videoUrl+timestamp"
				lazy-load :style="dontFirstAnimation ? 'animation: none;' : ''" mode="aspectFill"></image>
			<!-- <video :class="currentIndex == index ? 'item-img' : 'item-img-side'" :src="item.videoUrl"></video> -->
		</swiper-item>
	</swiper>
</template>
<script>
	export default {
		props: {
			imgList: {
				type: Array,
				default: []
			},
			current: {
				type: Number,
				default: 0,
			},
		},
		data() {
			return {
				currentIndex: this.current,
				dontFirstAnimation: true,
				timestamp: '?time=' + Date.now(),
			}
		},
		watch: {
			// 监听 prop 的变化，并更新到 data
			current(newVal) {
				this.currentIndex = newVal
			}
		},
		methods: {
			swiperChange(e) {
				this.dontFirstAnimation = false
				this.currentIndex = e.detail.current
				this.$emit('nowIndex', this.currentIndex);
			},
		}
	}
</script>
<style scoped>
	.image-container {
		width: 100%;
		height: 700rpx;
	}

	.item-img {
		width: 650rpx;
		height: 700rpx;
		border-radius: 40rpx;
		animation: to-big .3s;
	}

	.swiper-item {
		width: 650rpx;
		height: 700rpx;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.item-img-side {
		width: 290rpx;
		height: 640rpx;
		border-radius: 14rpx;
		animation: to-mini .3s;
	}

	.swiper-item-side {
		width: 290rpx;
		height: 640rpx;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	@keyframes to-mini {
		from {
			height: 700rpx;
		}

		to {
			height: 640rpx;
		}
	}

	@keyframes to-big {
		from {
			height: 640rpx;
		}

		to {
			height: 700rpx;
		}
	}
</style>