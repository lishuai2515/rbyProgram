<template>
	<view class="preview" @click="handlePreviewClick">
		<view ref="previewCircle" class="preview-circle" @touchstart="handleTouchStart" @touchmove="handleTouchMove"
			@touchend="handleTouchEnd">
			<!-- 动态渲染模糊圆点 -->
			<view id="blob" v-for="(blob, index) in blobs" :key="index" class="blob" :style="{
	          backgroundColor: colors[index],
	          width: circleSize + 'px',
	          height: circleSize + 'px',
	          filter: `blur(${blurAmount}px)`,
	          left: blob.x + 'px',
	          top: blob.y + 'px'
	        }"></view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 参数状态
				circleSize: 40,
				blurAmount: 12,
				baseDistance: 15,
				randomness: 5,
				rotation: 0,
				maxRotationSpeed: 0.5,
				animationSpeed: 6,
				moveSpeed: 0.5,
				delayFactor: 0.5,
				showReferenceLines: false,
				isAnimating: false,
				isMoving: false,
				colors: [],

				// 动画状态
				randomOffsets: [0, 0, 0],
				targetOffsets: [0, 0, 0],
				currentOffsets: [0, 0, 0],

				// 小球位置
				blobTargetX: [0, 0, 0],
				blobTargetY: [0, 0, 0],
				blobCurrentX: [0, 0, 0],
				blobCurrentY: [0, 0, 0],
				blobMoving: [false, false, false],
				blobStartTime: [0, 0, 0],

				// 旋转控制
				lastDirectionChange: 0,
				currentDirection: 1,
				currentSpeed: 0,
				rotation_random_duration: 1000,
				// 其他
				animationFrameId: null,
				lastClickPosition: {
					x: 0,
					y: 0
				},
				clickTimeout: null,
				isRealClick: true,
			}
		},
		computed: {
			// 计算模糊圆点的位置
			blobs() {
				const blobs = [];
				for (let i = 0; i < 3; i++) {
					const angle = (i * 120 + this.rotation) % 360;
					const distance = this.baseDistance + this.currentOffsets[i];
					const radian = angle * Math.PI / 180;

					blobs.push({
						x: this.centerX + distance * Math.cos(radian) - this.circleSize / 2,
						y: this.centerY + distance * Math.sin(radian) - this.circleSize / 2
					});
				}
				// console.log(blobs)
				return blobs;
			},
		},
		created() {
			this.colors = uni.getStorageSync('colors')
			this.initCenterPosition();
			this.initBlobPositions();
			this.startAnimation()
		},
		beforeDestroy() {
			this.stopAnimation()
		},
		methods: {
			startAnimation() {
				if (this.isAnimating) return;

				this.isAnimating = true;

				// 重置随机偏移
				for (let i = 0; i < 3; i++) {
					this.targetOffsets[i] = (Math.random() * 2 - 1) * this.randomness;
				}
				this.animationFrameId = setTimeout(this.animate, 16);

			},
			stopAnimation() {
				if (!this.isAnimating) return;

				this.isAnimating = false;
				if (this.animationFrameId) {
					this.animationFrameId = null;
				}
			},

			animate() {
				if (!this.isAnimating) return;

				// 更新动画速度
				const now = Date.now();

				// 随机改变方向
				if (now - this.lastDirectionChange > this.rotation_random_duration) {
					if (this.currentSpeed >= 0.1) {
						this.currentSpeed -= 0.1;
					} else {
						this.currentDirection = Math.random() > 0.5 ? 1 : -1;
						this.currentSpeed = Math.random() * this.maxRotationSpeed;
						this.lastDirectionChange = now;
						this.rotation_random_duration = 1000 + Math.random() * 2000;
					}
				}

				// 更新旋转角度
				this.rotation = (10 * (this.rotation + this.currentSpeed * this.currentDirection) % 3600) / 10;

				// 更新偏移量
				const speedFactor = this.animationSpeed * 0.01;
				for (let i = 0; i < 3; i++) {
					if (Math.abs(this.currentOffsets[i] - this.targetOffsets[i]) < 0.5) {
						this.targetOffsets[i] = (Math.random() * 2 - 1) * this.randomness;
					}
					const diff = this.targetOffsets[i] - this.currentOffsets[i];
					this.currentOffsets[i] += diff * speedFactor;
				}

				// 移动小球（如果需要）
				// const nowTime = performance.now();
				// this.moveBlobs(nowTime);

				// 继续动画
				this.animationFrameId = setTimeout(this.animate, 16);
			},
			moveBlobs(now) {
				let allStopped = true;

				for (let i = 0; i < 3; i++) {
					if (this.blobMoving[i]) {
						const elapsed = now - this.blobStartTime[i];
						const progress = Math.min(elapsed * this.moveSpeed / 1000, 1);
						const t = progress < 0.5 ?
							4 * progress * progress * progress :
							1 - Math.pow(-2 * progress + 2, 3) / 2;

						// 更新位置
						this.blobCurrentX[i] =
							this.blobCurrentX[i] +
							(this.blobTargetX[i] - (this.blobCurrentX[i] + this.circleSize / 2) + this.circleSize /
								2) * t;
						this.blobCurrentY[i] =
							this.blobCurrentY[i] +
							(this.blobTargetY[i] - (this.blobCurrentY[i] + this.circleSize / 2) + this.circleSize /
								2) * t;

						// 检查是否到达目标位置
						const dx = this.blobTargetX[i] - (this.blobCurrentX[i] + this.circleSize / 2) + this
							.circleSize /
							2;
						const dy = this.blobTargetY[i] - (this.blobCurrentY[i] + this.circleSize / 2) + this
							.circleSize /
							2;
						const distance = Math.sqrt(dx * dx + dy * dy);

						if (distance < 1) {
							this.blobCurrentX[i] = this.blobTargetX[i];
							this.blobCurrentY[i] = this.blobTargetY[i];
							this.blobMoving[i] = false;
						} else {
							allStopped = false;
						}
					}
				}

				this.isMoving = !allStopped;
				return allStopped;
			},
			handlePreviewClick(e) {
				if (!this.isAnimating) return;

				// 在Uniapp中，点击事件的处理方式与Web不同
				const query = uni.createSelectorQuery().in(this);
				query.select('.preview').boundingClientRect(data => {
					const x = e.touches[0].clientX - data.left;
					const y = e.touches[0].clientY - data.top;
					console.log(x)
					console.log(y)
					this.moveToPosition(x, y);

					if (this.isRealClick) {
						this.lastClickPosition = {
							x,
							y
						};
						if (this.clickTimeout) {
							clearTimeout(this.clickTimeout);
						}

						// 4秒后触发模拟点击
						this.clickTimeout = setTimeout(() => {
							this.generateRandomClick();
						}, 4000);
					}

					this.isRealClick = true;
				}).exec();
			},

			initCenterPosition() {
				// 在Uniapp中，我们需要使用uni.getSystemInfoSync()获取屏幕信息
				const systemInfo = uni.getSystemInfoSync();
				this.previewWidth = systemInfo.windowWidth - 60; // 考虑padding
				this.previewHeight = systemInfo.windowHeight * 0.6; // 高度设为屏幕60%

				this.centerX = this.previewWidth / 2;
				this.centerY = this.previewHeight / 2;

				// 重新初始化小球位置
				this.initBlobPositions();
			},
			initBlobPositions() {
				for (let i = 0; i < 3; i++) {
					this.blobCurrentX[i] = this.centerX - this.circleSize / 2;
					this.blobCurrentY[i] = this.centerY - this.circleSize / 2;
					this.blobTargetX[i] = this.centerX - this.circleSize / 2;
					this.blobTargetY[i] = this.centerY - this.circleSize / 2;
				}
				this.lastClickPosition = {
					x: this.centerX,
					y: this.centerY
				};
			},
		}
	}
</script>

<style lang="scss" scoped>
	.preview {
		width: 100vw;
		position: relative;
		top: 0;
		left: 0;
		z-index: -1;

		.preview-circle {
			/* position: relative; */
			width: 100%;
			height: 100%;
			display: flex;
			align-items: center;
			justify-content: center;

			.blob {
				position: absolute;
				border-radius: 50%;
				filter: blur(60rpx);
				mix-blend-mode: screen;
				transform: translate(-50%, -50%);
				opacity: 0.9;
				z-index: 1;
				transition: filter 0.3s ease;
			}

			.blob:nth-child(1) {
				filter: blur(60rpx) brightness(1.2);
			}

			.blob:nth-child(2) {
				filter: blur(60rpx) brightness(1.1);
			}

			.blob:nth-child(3) {
				filter: blur(60rpx) brightness(1);
			}
		}
	}
</style>