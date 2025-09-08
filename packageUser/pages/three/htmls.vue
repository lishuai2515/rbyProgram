<template>
	<view class="content">
		<web-view :src="htmlUrl" @message="handleWebMessage"></web-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				htmlUrl: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/3d_resource/%E4%B8%89%E7%BB%B4%E6%80%A7%E6%A0%BC(3).html?time=" +
					Date.now()

			};
		},
		methods: {
			handleWebMessage(e) {
				const data = e.detail.data[0]; // 获取消息数据
				if (data.type === "webAlert") {
					uni.showModal({
						title: "提示",
						content: data.message,
						showCancel: false
					});
				}
			}
		}
	};
</script>
<style lang="scss" scoped>
	.content {
		width: 100%;
		height: 100vh;
	}
</style>