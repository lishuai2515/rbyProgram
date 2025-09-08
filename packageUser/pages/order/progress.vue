<template>
	<view class="content">
		<view class="header">
			<carousel :img-list="progressList" :current="current" url-key="url" @nowIndex="changeList" />
		</view>
		<view class="nav">
			<view class="list list1">
				<view class="item" :class="item.isCurrent?'item1':'item2'"
					v-for="(item,index) in progressList.slice(0,4)" :key="index">
					<view class="dian" :class="item.isCurrent?'dian1':''">

					</view>
					<view class="text">
						{{item.name}}
					</view>
					<view class="time">
						<!-- {{item.completedTime}} -->
						{{item.progressDesc}}
					</view>
				</view>
			</view>
			<view class="list list2">
				<view class="item" :class="item.isCurrent?'item1':'item2'"
					v-for="(item,index) in progressList.slice(-4)" :key="index">
					<view class="dian" :class="item.isCurrent?'dian1':''">

					</view>
					<view class="text">
						{{item.name}}
					</view>
					<view class="time">
						<!-- {{item.completedTime}} -->
						{{item.progressDesc}}
					</view>
				</view>
			</view>
		</view>
		<view class="footer">
			<u-button type="primary" shape="circle" @click="showTost" :text="btnText"></u-button>
		</view>
	</view>
</template>

<script>
	import {
		getProgress
	} from '../../../js/request/api'
	import carousel from '@/components/vear-carousel/vear-carousel'
	export default {
		components: {
			carousel
		},
		data() {
			return {
				orderId: '',
				progressList: [],
				current: 0,
				btnText: '',
			}
		},
		onLoad(option) {
			if (option.orderId != undefined) {
				this.orderId = option.orderId
				this.getProgress()
			}
		},
		methods: {
			getProgress() {
				let data = {
					orderId: this.orderId
				}
				getProgress(data).then(res => {
					this.progressList = res.data.progressList
					this.progressList[0].isCurrent = true
					for (var i = 0; i < this.progressList.length; i++) {
						if (this.progressList[i].isCurrent) {
							this.current = i
						} else {
							this.current = 0
						}
					}
					this.btnText = this.progressList[this.current].description
					console.log(this.current);
				}).catch(err => {
					console.log(err);
				})
			},
			changeList(e) {
				for (var i = 0; i < this.progressList.length; i++) {
					if (i <= e) {
						this.progressList[i].isCurrent = true
						this.current = i
					} else {
						this.progressList[i].isCurrent = false
					}
				}
				this.btnText = this.progressList[e].description
			},
			showTost() {
				this.$msg(this.progressList[this.current].progressDetail)
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 30rpx 0;

		.header {
			margin-bottom: 100rpx;
		}

		.nav {
			padding: 0 30rpx;
			margin-bottom: 100rpx;

			.list {
				display: grid;
				grid-template-columns: repeat(4, 2fr);
				flex: 1;
				border-top-right-radius: 40rpx;
				border-bottom-right-radius: 40rpx;


				.item {
					position: relative;
					text-align: center;
					padding: 30rpx 0;
					border-top: 1px solid #fff;

					.dian {
						width: 15rpx;
						height: 15rpx;
						border-radius: 50%;
						background-color: #fff;
						position: absolute;
						top: -9.5rpx;
						left: calc(50% - 7.5rpx);
					}

					.dian1 {
						background-color: #4098ff;
					}

					.text {
						font-size: 24rpx;
					}

					.time {
						font-size: 16rpx;
					}
				}

				.item1 {
					border-color: #4098ff;
				}
			}

			.list1 .item:nth-child(4) {
				border-right: 1px solid #FFF;
				border-top-right-radius: 40rpx;
			}

			.list1 .item1:nth-child(4) {
				border-color: #4098ff;
			}

			.list2 .item:nth-child(1) {
				border-right: 1px solid #FFF;
				border-bottom-right-radius: 40rpx;
			}

			.list2 .item1:nth-child(1) {
				border-color: #4098ff;
			}

			.list1 {
				.item1 {
					.text {
						color: #FFF;
					}

					.time {
						color: #bebebe;
					}
				}

				.item2 {
					color: #bebebe;
				}
			}

			.list2 {
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: space-between;
				flex-direction: row-reverse;

				.item {
					width: 25%;
					border-top: 0;
					border-bottom: 1px solid #fff;

					.dian {
						top: 110rpx;
					}
				}

				.item1 {
					border-color: #4098ff;

					.text {
						color: #FFF;
					}

					.time {
						color: #bebebe;
					}
				}

				.item1 {}

				.item2 {
					color: #bebebe;
				}
			}
		}

		.footer {
			display: flex;
			align-items: center;
			margin-top: 40rpx;
			margin-bottom: 30rpx;
			padding: 0 30rpx;

			::v-deep .u-button {
				height: 110rpx !important;
				background-color: #22213a !important;
				border: 1px solid #22213a !important;
				color: #727188 !important;

			}

			::v-deep .u-button__text {
				font-size: 42rpx !important;
			}
		}
	}
</style>