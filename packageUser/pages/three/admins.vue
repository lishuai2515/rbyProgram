<template>

	<view class="content">
		<!-- 预览面板 -->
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
				<!-- 动态渲染参考线 -->
				<!--              <view 
                v-for="(line, index) in lines" 
                :key="'line-' + index"
                class="distance-line"
                :style="{
                  width: line.length + 'px',
                  top: line.top + 'px',
                  left: line.left + 'px',
                  transform: `rotate(${line.angle}deg)`
                }"
                v-if="showReferenceLines"
              ></view> -->
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 参数状态
				circleSize: 100,
				blurAmount: 30,
				baseDistance: 30,
				randomness: 30,
				rotation: 0,
				maxRotationSpeed: 1.0,
				animationSpeed: 5,
				moveSpeed: 0.2,
				delayFactor: 0.5,
				showReferenceLines: false,
				isAnimating: false,
				isMoving: false,
				colors: ['#4CFFDF', '#FFD74C', '#FF4CD3'],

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

				// 预览区域尺寸
				previewWidth: 375,
				previewHeight: 667,
				centerX: 187.5,
				centerY: 333.5,

				// 参数描述
				paramDescriptions: [{
						name: '单个圆形大小',
						desc: '控制三色圆形的直径尺寸'
					},
					{
						name: '模糊程度',
						desc: '控制三个圆形的模糊程度'
					},
					{
						name: '基础间距',
						desc: '控制圆形距离中心点的平均距离'
					},
					{
						name: '间距随机程度',
						desc: '每个圆形在基础间距上的随机浮动范围'
					},
					{
						name: '整体旋转角度',
						desc: '控制三个圆形成三角分布的整体旋转角度'
					},
					{
						name: '旋转速度',
						desc: '控制整体旋转的速度（度/帧）'
					},
					{
						name: '间距随机变化速度',
						desc: '控制圆形位置随机变化的速度'
					},
					{
						name: '点击移动速度',
						desc: '控制点击后小球移动的速度'
					},
					{
						name: '延迟系数',
						desc: '控制小球之间的延迟时间（值越小延迟越短）'
					},
					{
						name: '显示参考线',
						desc: '切换中心点和位置引导线的显示/隐藏'
					}
				],

				// 其他
				animationFrameId: null,
				lastClickPosition: {
					x: 0,
					y: 0
				},
				clickTimeout: null,
				isRealClick: true,
				previewCircleElement:''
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

			// 计算参考线
			lines() {
				const lines = [];
				if (!this.showReferenceLines) return lines;

				for (let i = 0; i < 3; i++) {
					const angle = (i * 120 + this.rotation) % 360;
					const distance = this.baseDistance + this.currentOffsets[i];
					const radian = angle * Math.PI / 180;

					const endX = this.centerX + distance * Math.cos(radian);
					const endY = this.centerY + distance * Math.sin(radian);
					const lineLength = Math.sqrt(Math.pow(endX - this.centerX, 2) + Math.pow(endY - this.centerY, 2));

					lines.push({
						length: lineLength,
						top: this.centerY,
						left: this.centerX,
						angle: angle
					});
				}
				return lines;
			}
		},

		mounted() {
			// this.previewCircleElement = this.$refs.previewCircle;
			// 初始化中心点位置
			this.initCenterPosition();

			// 初始化小球位置
			this.initBlobPositions();

			// 监听页面显示/隐藏
			uni.onWindowResize(() => {
				this.initCenterPosition();
			});
			this.startAnimation()
		},
		onLoad() {
		},

		beforeDestroy() {
			// 清除定时器和动画
			this.stopAnimation();
			if (this.clickTimeout) {
				clearTimeout(this.clickTimeout);
				this.clickTimeout = null;
			}
		},

		methods: {
			handleTouchStart(e) {
				// 获取触摸点坐标（相对于视口）
				const touch = e.touches[0];
				this.touchX = touch.clientX;
				this.touchY = touch.clientY;
				this.handlePreviewClick(e)
				console.log("触摸开始:", this.touchX, this.touchY);
			},
			handleTouchMove(e) {
				// 持续获取移动中的坐标
				const touch = e.touches[0];
				this.touchX = touch.clientX;
				this.touchY = touch.clientY;
				console.log("触摸移动:", this.touchX, this.touchY);
			},
			handleTouchEnd() {
				console.log("触摸结束");
			},
			// 初始化中心点位置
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

			// 初始化小球位置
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

			// 更新随机偏移量
			updateRandomOffsets() {
				for (let i = 0; i < 3; i++) {
					this.randomOffsets[i] = (Math.random() * 2 - 1) * this.randomness;
					this.targetOffsets[i] = this.randomOffsets[i];
					this.currentOffsets[i] = this.randomOffsets[i];
				}
			},

			// 移动小球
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
							(this.blobTargetX[i] - (this.blobCurrentX[i] + this.circleSize / 2) + this.circleSize / 2) * t;
						this.blobCurrentY[i] =
							this.blobCurrentY[i] +
							(this.blobTargetY[i] - (this.blobCurrentY[i] + this.circleSize / 2) + this.circleSize / 2) * t;

						// 检查是否到达目标位置
						const dx = this.blobTargetX[i] - (this.blobCurrentX[i] + this.circleSize / 2) + this.circleSize /
							2;
						const dy = this.blobTargetY[i] - (this.blobCurrentY[i] + this.circleSize / 2) + this.circleSize /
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

			// 移动到指定位置
			moveToPosition(x, y) {
				const distances = [];
				for (let i = 0; i < 3; i++) {
					const dx = (this.blobCurrentX[i] + this.circleSize / 2) - x;
					const dy = (this.blobCurrentY[i] + this.circleSize / 2) - y;
					distances[i] = Math.sqrt(dx * dx + dy * dy);
				}

				const indices = [0, 1, 2];
				indices.sort((a, b) => distances[a] - distances[b]);

				const now = performance.now();
				for (let orderIndex = 0; orderIndex < 3; orderIndex++) {
					const blobIndex = indices[orderIndex];

					this.blobTargetX[blobIndex] = x - this.circleSize / 2;
					this.blobTargetY[blobIndex] = y - this.circleSize / 2;
					this.blobMoving[blobIndex] = true;

					const delay = orderIndex * 100 * this.delayFactor;
					this.blobStartTime[blobIndex] = now + delay;
				}
				// console.log(this.blobs)
				this.$forceUpdate()
				// this.renderPreview()
				this.isMoving = true;
			},
			renderPreview() {
				console.log(this.previewCircleElement)
				// 清除旧元素
				const existingElements = this.previewCircleElement
				existingElements.forEach(el => el.remove());

				// 移动小球（如果需要）
				const now = performance.now();
				this.moveBlobs(now);

				// 创建新元素
				for (let i = 0; i < 3; i++) {
					const angle = (i * 120 + paramsState.rotation) % 360;
					const distance = paramsState.baseDistance + paramsState.currentOffsets[i];

					// 添加距离参考线
					if (paramsState.showReferenceLines) {
						const line = createDistanceLine(angle, distance, this.previewCircleElement);
						this.previewCircleElement.appendChild(line);
					}

					// 添加模糊小球
					const blob = createBlobElement(paramsState.colors[i], angle, distance, i, this.previewCircleElement);
					this.previewCircleElement.appendChild(blob);
				}
			},

			// 动画循环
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
				const nowTime = performance.now();
				this.moveBlobs(nowTime);

				// 继续动画
				this.animationFrameId = setTimeout(this.animate, 16);
			},

			// 开始动画
			startAnimation() {
				if (this.isAnimating) return;

				this.isAnimating = true;

				// 重置随机偏移
				for (let i = 0; i < 3; i++) {
					this.targetOffsets[i] = (Math.random() * 2 - 1) * this.randomness;
				}

				// 启动循环
				if (this.animationFrameId) {
					cancelAnimationFrame(this.animationFrameId);
				}
				this.animationFrameId = setTimeout(this.animate, 16);
			},

			// 停止动画
			stopAnimation() {
				if (!this.isAnimating) return;

				this.isAnimating = false;
				if (this.animationFrameId) {
					cancelAnimationFrame(this.animationFrameId);
					this.animationFrameId = null;
				}
			},

			// 生成随机点击
			generateRandomClick() {
				// 生成随机位置
				const angle = Math.random() * Math.PI * 2;
				const radius = Math.random() * 50;

				const newX = this.lastClickPosition.x + radius * Math.cos(angle);
				const newY = this.lastClickPosition.y + radius * Math.sin(angle);

				// 创建模拟点击
				this.isRealClick = false;
				this.moveToPosition(newX, newY);

				// 清除之前的定时器
				if (this.clickTimeout) {
					clearTimeout(this.clickTimeout);
				}

				// 设置下次点击
				const next_duration = 3000 + Math.random() * 3000;
				this.clickTimeout = setTimeout(() => {
					this.generateRandomClick();
				}, next_duration);
			},

			// 处理预览区域点击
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

			// 处理滑块变化
			handleSliderChange(e, key) {
				this[key] = e.detail.value;
			},

			// 更新颜色
			updateColors() {
				// 由于v-model已经绑定，这里不需要额外处理
				// 保留此方法以备将来扩展
			}
		}
	}
</script>

<style>

	.container {
		width: 100%;
		background: rgba(30, 30, 46, 0.7);
		border-radius: 20rpx;
		backdrop-filter: blur(10rpx);
		box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.5);
		padding: 30rpx;
		display: flex;
		flex-direction: column;
		gap: 30rpx;
	}

	.header {
		text-align: center;
		padding: 20rpx 0;
	}

	.title {
		font-size: 36rpx;
		margin-bottom: 10rpx;
		background: linear-gradient(90deg, #3498db, #9b59b6, #1abc9c);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.2);
	}

	.subtitle {
		color: #bdc3c7;
		font-size: 24rpx;
	}

	.content {
		width: 100%;
		height: 100%;
		display: flex;
		gap: 30rpx;
		flex-wrap: wrap;
	}

	.preview-panel,
	.controls-panel,
	.info-panel {
		flex: 1;
		min-width: 300rpx;
		background: rgba(30, 30, 46, 0.3);
		border-radius: 20rpx;
		padding: 25rpx;
		border: 1px solid rgba(255, 255, 255, 0.1);
	}

	.panel-header {
		display: flex;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.info-icon {
		background: rgba(52, 152, 219, 0.3);
		border-radius: 50%;
		width: 36rpx;
		height: 36rpx;
		display: inline-flex;
		justify-content: center;
		align-items: center;
		margin-right: 12rpx;
		font-size: 24rpx;
	}

	.panel-title {
		font-size: 28rpx;
		color: #3498db;
	}

	.preview-container {
		height: 100%;
		display: flex;
		justify-content: center;
		margin-bottom: 20rpx;
	}

	.preview {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		/* position: relative; */
		transition: all 0.3s ease;
		background: rgba(0, 0, 0, 0.2);
		border-radius: 20rpx;
	}

	.preview-circle {
		/* position: relative; */
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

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

	.center-point {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 12rpx;
		height: 12rpx;
		background: rgba(255, 255, 255, 0.8);
		border-radius: 50%;
		z-index: 2;
	}

	.distance-line {
		position: absolute;
		top: 50%;
		left: 50%;
		height: 2rpx;
		background: rgba(255, 255, 255, 0.3);
		transform-origin: 0% 0%;
		z-index: 0;
	}

	.section {
		margin-bottom: 25rpx;
		padding-bottom: 20rpx;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.control-group {
		margin-bottom: 20rpx;
	}

	.color-pickers {
		display: flex;
		flex-wrap: wrap;
		gap: 15rpx;
		margin-top: 15rpx;
	}

	.color-picker {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.label {
		display: block;
		margin-bottom: 8rpx;
		font-size: 24rpx;
		color: #ecf0f1;
	}

	.color-input {
		width: 80rpx;
		height: 60rpx;
		border: none;
		border-radius: 8rpx;
		background: rgba(0, 0, 0, 0.3);
		padding: 2rpx;
	}

	.explanation {
		background: rgba(0, 0, 0, 0.2);
		padding: 15rpx;
		border-radius: 10rpx;
		margin-top: 15rpx;
		color: #bdc3c7;
		font-size: 24rpx;
		display: flex;
		flex-direction: column;
		gap: 8rpx;
	}

	.toggle-container {
		display: flex;
		align-items: center;
		gap: 12rpx;
		margin-top: 15rpx;
	}

	.toggle-label {
		font-size: 24rpx;
	}

	.animation-controls {
		display: flex;
		gap: 15rpx;
		align-items: center;
		margin-top: 15rpx;
	}

	.animation-btn {
		padding: 8rpx 15rpx;
		background: rgba(52, 152, 219, 0.3);
		border: none;
		border-radius: 8rpx;
		color: #ecf0f1;
		font-size: 24rpx;
	}

	.animation-btn:active {
		background: rgba(52, 152, 219, 0.5);
	}

	.status-indicator {
		display: inline-flex;
		align-items: center;
		font-weight: bold;
		font-size: 24rpx;
	}

	.status-dot {
		width: 10rpx;
		height: 10rpx;
		border-radius: 50%;
		display: inline-block;
		margin-right: 6rpx;
	}

	.status-dot.active {
		background-color: #2ecc71;
	}

	.status-dot.paused {
		background-color: #f1c40f;
	}

	.status-dot.inactive {
		background-color: #e74c3c;
	}

	.info-list {
		max-height: 300rpx;
		overflow-y: auto;
	}

	.info-item {
		padding: 12rpx 15rpx;
		margin-bottom: 10rpx;
		background: rgba(0, 0, 0, 0.15);
		border-radius: 8rpx;
		display: flex;
		flex-direction: column;
		font-size: 24rpx;
	}

	.info-item:before {
		content: "•";
		color: #3498db;
		font-size: 24rpx;
		margin-right: 10rpx;
	}

	.parameter-name {
		font-weight: bold;
		color: #3498db;
		margin-right: 5rpx;
	}

	.parameter-value {
		font-family: monospace;
		background: rgba(0, 0, 0, 0.25);
		padding: 2rpx 6rpx;
		border-radius: 4rpx;
		margin-left: 8rpx;
		font-size: 22rpx;
	}


</style>