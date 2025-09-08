<script>
	import {
		getConfig
	} from '@/js/request/api2.js'
	export default {
		data(){
			return {
				version:"2.1.34",
				vsesionKey:"prod",
				
				// version:"2.1.24",
				// vsesionKey:"test"
			}
		},
		onLaunch: function() {
			console.log('App Launch')
			// this.checkForUpdate()
			this.getConfig()
		},
		onShow: function() {
			uni.setStorageSync('version',this.version)
			uni.setStorageSync('vsesionKey',this.vsesionKey)
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		},
		methods: {
			getConfig() {
				getConfig().then(res => {
					if (res.success) {
						uni.setStorageSync('config', res.result.content)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			checkForUpdate() {
				console.log(uni.canIUse('getUpdateManager'));
				if (uni.canIUse('getUpdateManager')) {
					const updateManager = uni.getUpdateManager();

					updateManager.onCheckForUpdate(res => {
						if (res.hasUpdate) {
							// 检测到新版本，提示用户更新
							updateManager.onUpdateReady(() => {
								uni.showModal({
									title: '更新提示',
									content: '新版本已经准备好，是否重启应用？',
									success(res) {
										if (res.confirm) {
											// 用户确认更新，应用新版本并重启
											updateManager.applyUpdate();
										}
									}
								});
							});

							updateManager.onUpdateFailed(() => {
								// 新版本下载失败，提示用户
								uni.showModal({
									title: '提示',
									content: '新版本下载失败，请删除当前小程序后重新打开',
									showCancel: false
								});
							});
						}
					});
				} else {
					// 当前微信版本过低，提示用户升级
					uni.showModal({
						title: '提示',
						content: '当前微信版本过低，可能无法使用该功能，请升级到最新版本后重试',
						showCancel: false
					});
				}
			}
		}
	}
</script>

<style lang="scss">
	body {
		background-color: #0a0821;
	}

	/*每个页面公共css */
	@import "@/uni_modules/uview-ui/index.scss";

	.content {
		width: 100%;
		height: 100vh;
		overflow: auto;
		padding: 30rpx;
		color: #FFF;
		box-sizing: border-box;
		// background-color: #0a0821;
		// background: linear-gradient(159.38deg, rgba(57, 155, 255, 0.8) 5.08%, rgba(57, 140, 255, 0) 48.08%);
	}
</style>