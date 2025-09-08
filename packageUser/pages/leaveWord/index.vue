<template>
	<view class="content">
		<view class="header">
			<view class="name">
				留下您的足迹
			</view>
			<view class="line"></view>
			<view class="detail">
				留下您对产品的好奇、使用感受、还希望看到什么新功能？
			</view>
		</view>
		<view class="nav" v-if="!loadState">
			<view class="comment_nav">
				<view class="comment_item comment_item1" v-for="(item,index) in list" :key="index">
					<view class="item_head">
						<view class="left">
							<view class="avatar">
								<image class="img"
									src="https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rbyImg.png"
									mode=""></image>
								<!-- <image class="img1"
									src="https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/official.png"
									mode=""></image> -->
							</view>
							<view class="texts">
								<view class="name">
									{{item.userName}}
								</view>
								<view class="comment_text">
									{{item.content}}
								</view>
								<view class="times">
									<view class="time">
										{{item.updateTime}}
									</view>
									<view class="txt" @click="reply(index)">
										回复
									</view>
									<!-- <view class="txt txt1" v-if="userId == item.userId" @click="del(index)">
										删除
									</view> -->
								</view>
							</view>

						</view>
						<view class="right" @click="isLike(index,'',0)">
							<image class="img" :src="item.isLiked?icons[0].url:icons[1].url" mode=""></image>
							<view class="num">
								{{item.likeCount}}
							</view>
						</view>
					</view>
					<view class="item_foot">
						<view class="comment_item" v-for="(ite,ind) in item.extra.list" :key="ind">
							<view class="item_head">
								<view class="left">
									<view class="avatar">
										<image class="img"
											src="https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rbyImg.png"
											mode=""></image>
										<!-- <image class="img1"
											src="https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/official.png"
											mode=""></image> -->
									</view>
									<view class="texts">
										<view class="name">
											{{ite.userName}}
										</view>
										<view class="comment_text">
											{{ite.content}}
										</view>
										<view class="times">
											<view class="time">
												{{ite.updateTime}}
											</view>
											<!-- <view class="txt" @click="reply(index)">
												回复
											</view> -->
											<!-- <view class="txt txt1" v-if="userId == item.userId" @click="del(index)">
												删除
											</view> -->
										</view>
									</view>

								</view>
								<view class="right" @click.stop="isLike(index,ind,1)">
									<image class="img" :src="ite.isLiked?icons[0].url:icons[1].url" mode=""></image>
									<view class="num">
										{{ite.likeCount}}
									</view>
								</view>
							</view>
						</view>
					</view>
					<!-- <view class="more">
						点击展开更多 <u-icon color="#FFF" name="arrow-down"></u-icon>
					</view> -->
				</view>
				<u-loadmore v-if="page.total > 0" :status="loadingMore" loadingText="努力加载中" loadmoreText="点击加载更多"
					nomoreText="暂时没有了" @loadmore="getComments()" line="true" height="50px" />
			</view>
		</view>
		<view class="footer" v-if="!commentPopupShow">
			<view class="comment">
				<view class="left">
					<u--input ref="ipt" placeholder="写点什么吧,我们会认真听哦~" border="none" v-model="text"></u--input>
				</view>
				<view class="right" @click="addComments">
					<image class="img" :src="icons[2].url" mode=""></image>
				</view>
			</view>
			<u-gap :height="safeHeight" bgColor="#0a0821"></u-gap>
		</view>
		<u-loading-icon text="留言加载中~" :show="loadState" :vertical="true" color="#fff" textColor="#fff" size="34"
			textSize="20">
		</u-loading-icon>
		<u-overlay :show="commentPopupShow" duration="0">
			<view class="footer">
				<view class="comment">
					<view class="left">
						<u--input :focus="iptFocus" ref="ipt" placeholder="写点什么吧,我们会认真听哦~" border="none"
							v-model="text"></u--input>
					</view>
					<view class="right" @click="addComments">
						<image class="img" :src="icons[2].url" mode=""></image>
					</view>
				</view>
				<u-gap :height="safeHeight" bgColor="#0a0821"></u-gap>
			</view>
		</u-overlay>
		<u-modal :show="show" :showCancelButton="true" content='您确定要删除吗？' @confirm="delComment"
			@cancel="show = false "></u-modal>
	</view>
</template>

<script>
	import {
		getComments,
		addComments,
		commentLike,
		delComment
	} from "@/js/request/api.js"
	export default {
		data() {
			return {
				loadingMore: 'nomore',
				productId: '',
				userId: 0,
				text: '',
				list: [],
				page: {
					number: 0,
					size: 10,
					total: 1
				},
				icons: [{
						name: "heart",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/heart.png"
					},
					{
						name: "isHeart",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/isHeart.png"
					},
					{
						name: "sending",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/sending.png"
					},
				],
				safeHeight: 0,
				commentPopupShow: false,
				inputState: 0,
				textIndex: 0,
				show: false,
				loadState: true,
				iptFocus: false,
			}
		},
		onLoad(option) {
			let mobileInfo = uni.getSystemInfoSync();
			this.userId = uni.getStorageSync('userId')
			this.safeHeight = mobileInfo.safeAreaInsets.bottom;
			if (option.productId != undefined) {
				this.productId = option.productId
			}
			this.getComments()
		},
		methods: {
			getComments(e) {
				if (e == 1) {
					this.loadState = true
					this.list = []
				}
				if (this.page.total > this.page.number) {
					this.loadingMore = 'loading';

					let data = {
						productId: this.productId,
						page: this.page.number + 1,
						size: this.page.size
					}
					getComments(data).then((res => {
						if (res.code == 200) {
							this.list = this.list.concat(res.data.list)
							this.page.number = res.data.page
							this.page.total = res.data.total
							this.loadingMore = res.data.total > this.list.length ? 'loadmore' : 'nomore';
							this.loadState = false
						}
					})).catch((err => {
						console.log(err);
					}))
				} else {
					uni.showLoading({
						title: '已经到底了哦~',
						duration: 2000
					})
				}
			},
			loadMore() {
				if (this.page.number >= this.page.total) {
					this.loadingMore = 'nomore';
					return;
				}

				if (this.loadingMore !== "loading") {
					this.loadingMore = 'loading';
					this.page.number++;
					this.getComments();
				}
			},
			del(e) {
				this.textIndex = e
				this.show = true
			},
			delComment() {
				delComment(data).then((res => {
					this.$msg(res.message, 2000)
					if (res.code == 200) {
						this.text = ''
						this.commentPopupShow = false
						setTimeout(() => {
							this.getComments()
						}, 2000)
					}
				}))
			},
			addComments() {
				if (this.text == '') {
					this.$msg('请先填写内容', 2000)
				}
				let data = {
					productId: Number(this.productId),
					content: this.text
				}
				if (this.inputState == 1) {
					data.parentId = this.list[this.textIndex].id
				}
				addComments(data).then((res => {
					var that = this
					this.$msg(res.message, 2000)
					this.commentPopupShow = false
					this.text = ''
					this.textIndex = 0
					if (res.code == 200) {
						this.page = {
							number: 0,
							size: 10,
							total: 1
						}
						this.iptFocus = false
						setTimeout(() => {
							that.getComments(1)
						}, 2000)
					}
				}))
			},
			isLike(e, e1, e2) {
				let data = ''
				if (e2 == 0) {
					data = {
						commentId: this.list[e].id,
						liked: !this.list[e].isLiked
					}
				} else {
					data = {
						commentId: this.list[e].extra.list[e1].id,
						liked: !this.list[e].extra.list[e1].isLiked
					}
				}
				commentLike(data).then(res => {
					if (res.code == 200) {
						if (e2 == 0) {
							this.list[e].isLiked = !this.list[e].isLiked
						} else {
							this.list[e].extra.list[e1].isLiked = !this.list[e].extra.list[e1].isLiked
						}

						if (this.list[e].isLiked) {
							if (e2 == 0) {
								this.list[e].likeCount = res.data.likeCount
							} else {
								this.list[e].extra.list[e1].isLiked = res.data.likeCount
							}
							this.$msg('点赞成功', 2000)

						} else {
							if (e2 == 0) {
								this.list[e].likeCount = res.data.likeCount
							} else {
								this.list[e].extra.list[e1].isLiked = res.data.likeCount
							}
							this.$msg('取消点赞成功', 2000)
						}
					} else {
						this.$msg(res.message, 2000)
					}
				}).catch((err => {
					console.log(err);
				}))
			},
			reply(e) {
				this.text = ''
				this.inputState = 1
				this.textIndex = e
				this.commentPopupShow = true
				this.iptFocus = true
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 30rpx 0;

		.header {
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;
			margin-bottom: 60rpx;

			.name {
				font-size: 58rpx;
				font-weight: 800;
			}

			.line {
				width: 500rpx;
				border: 1rpx solid #4c5363;
				margin-top: 20rpx;
				margin-bottom: 10rpx;
			}

			.detail {
				font-size: 22rpx;
				color: #9fa3ab;
			}
		}

		.nav {
			min-height: calc(100% - 100rpx);
			padding: 50rpx;
			box-sizing: border-box;
			border-radius: 60rpx;
			background-color: #191919;
			padding-bottom: 200rpx;

			.comment_nav {
				.comment_item {

					.item_head {
						display: flex;
						align-items: center;
						justify-content: space-between;

						.left {
							display: flex;
							margin-right: 75rpx;

							.avatar {
								margin-right: 30rpx;
								position: relative;

								.img {
									width: 60rpx;
									height: 60rpx;
								}

								.img1 {
									width: 60rpx;
									height: 30rpx;
									position: absolute;
									left: 0;
									top: 50rpx;
								}
							}

							.texts {
								margin-bottom: 30rpx;

								.name {
									font-size: 22rpx;
									color: #555555;
								}

								.comment_text {
									font-size: 26rpx;
									margin: 20rpx 0;
								}

								.times {
									display: flex;
									align-items: center;

									.time {
										font-size: 22rpx;
										color: #555555;
									}

									.txt {
										font-size: 22rpx;
										font-weight: 600;
										color: #707070;
										margin-left: 20rpx;
									}

									.txt1 {
										color: red;
									}
								}
							}
						}

						.right {
							display: flex;
							align-items: center;
							justify-content: center;
							flex-direction: column;

							.img {
								width: 25rpx;
								height: 25rpx;
								margin-bottom: 10rpx;
							}

							.num {
								font-size: 18rpx;
								color: #b0b0b0;
							}
						}
					}

					.item_foot {
						padding-left: 30rpx;

						.comment_item {
							.avatar {
								.img {
									width: 40rpx;
									height: 40rpx;
								}

								.img1 {
									width: 40rpx;
									height: 20rpx;
									position: absolute;
									left: 0;
									top: 30rpx;
								}
							}
						}
					}
				
					.more {
						display: flex;
						align-items: center;
						justify-content: center;
					}
				}

				.comment_item1 {
					margin-bottom: 60rpx;
				}
			}

		}

		.footer {
			margin: 0 50rpx;
			width: 100%;
			position: fixed;
			bottom: 0;
			left: 0;

			.comment {
				width: calc(100% - 100rpx);
				height: 90rpx;
				padding: 24rpx 30rpx;
				padding-right: 10rpx;
				box-sizing: border-box;
				border: 1px solid #0e75fc;
				background: #192d47;
				border-radius: 100rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;

				.left {
					width: calc(100% - 120rpx);

					::v-deep .u-input {
						width: 100% !important;
					}

					::v-deep .u-input__content__field-wrapper__field {
						color: #FFF !important;
					}
				}

				.right {
					width: 100rpx;
					height: 70rpx;
					border-radius: 100rpx;
					background: linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%);
					display: flex;
					align-items: center;
					justify-content: center;

					.img {
						width: 40rpx;
						height: 40rpx;
					}
				}
			}
		}
	}
</style>