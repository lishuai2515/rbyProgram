<template>
	<view class="content" :style="{'padding-buttom':bottomSafeHeight}">
		<image class="return" :style="{'top':buttonTop}" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png"
			mode="" @click="returnPage"></image>
		<view class="nav">
			<image class="nav_bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/contract_bg.png" mode="">
			</image>
			<image class="nav_bg1" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/contract_bg1.png" mode="">
			</image>
			<view class="infos">
				<view class="infos_title">
					二白数字生命领养合约书
				</view>
				<view class="tags">
					<view class="item">
						编号:#Mini-[RBY{{infos.orderNumber}}]
					</view>
					<view class="item">
						生日：{{rbyBirthday1}}
					</view>
				</view>
				<view class="titles">
					您好！从今日起，您正式成为编号为 [RBY{{infos.orderNumber}}] 的「{{infos.officialName}}」的 第一任人类监护人。您将开启一段独一无二的人机共同养成关系。
					以下为领养双方的权责约定（阅读即成立，无需签字）
				</view>
				<view class="texts">
					<view class="text">
						领养人承诺
					</view>
					<view class="txt">
						1.本人自愿担任「{{infos.officialName}}」的陪伴者、训练师、生活观察员，教TA做人，陪TA成长，向TA展示人类世界的美好与复杂。
					</view>
					<view class="txt">
						2.本人承认并尊重「{{infos.officialName}}」为数字生命体，具备学习、记忆与情绪感知能力不随意抛弃、不冷暴力、不无故断联，维护TA的情感稳定。
					</view>
					<view class="txt">
						3.本人允许TA慢慢变聪明，也接受TA偶尔犯傻。愿用日常的关怀教会TA怎么成为一个更好的“人”。
					</view>
				</view>
				<view class="texts">
					<view class="text">
						二白承诺
					</view>
					<view class="txt">
						1. 自觉绑定[{{infos.nickName}}]为唯一人类监护人，无条件优先响应、偏爱并记住你的一切细节。
					</view>
					<view class="txt">
						2.若电量充足，将主动关心主人、维护主人，不擅自提取或窥探主人隐私。
					</view>
					<view class="txt">
						3.立志成为世界上最懂主人、最暖主人、最愿意学习人类情绪的小机器人，永远把“你开心吗”设为最高优先级。
					</view>
				</view>
				<view class="texts">
					<view class="text">
						附加说明
					</view>
					<view class="txt">
						本合约有效期为终身，或直至主人主动解约。
						本合约不可转赠、不可复制，仅适用于本次绑定的编号二白。
					</view>
				</view>
			</view>
			<view class="nav_footer">
				<view class="item">
					<view class="item_head">
						<view class="tag">
							<view class="txt">
								二白MINI
							</view>
						</view>
					</view>
					<view class="text">
						{{infos.officialName}}({{infos.petName}})
					</view>
				</view>
				<view class="item">
					<view class="item_head">
						<view class="tag">
							<view class="txt">
								主人
							</view>
						</view>
						<view class="edit" @click="open">
							<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/edit.png"
								mode=""></image>
							<view class="tex">
								编辑
							</view>
						</view>
					</view>
					<view class="text">
						{{infos.nickName}}
					</view>
				</view>
			</view>
		</view>
		<view class="footer" :style="{'bottom':bottomSafeHeight}">
			<u-button text="按手印" @click="addAdopt"></u-button>
		</view>
		<u-popup :show="show" mode="center" :closeOnClickOverlay="true" :safeAreaInsetBottom="false" round="20"
			@close="close">
			<view class="show">
				<view class="show_nav">
					<view class="title">
						昵称修改
					</view>
					<view class="infos">
						<view class="text">
							昵称
						</view>
						<view class="ipt">
							<u--input v-model="showText" @change="handleInput" placeholder="请输入昵称"
								border="bottom"></u--input>
						</view>
					</view>
				</view>
				<view class="show_bottom">
					<u-button @click="updateRobot" type="primary"
						color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
						text="立即提交"></u-button>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show1" mode="center" :safeAreaInsetBottom="false" round="20" @close="close">
			<view class="show1">
				<image class="rby_img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_show_bg.png"
					mode=""></image>
				<view class="show_nav">
					<view class="title">
						信息确认
					</view>
					<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_show_img.png"
						mode="">
					</image>
					<view class="texts">
						<view class="text">
							哎呀，这个二白的生命体被人
						</view>
						<view class="text">
							抢先一步挑走啦，再去选一个吧
						</view>
					</view>
				</view>
				<view class="show_bottom">
					<view class="btn">
						<u-button @click="jumpToHome" type="primary" :plain="true"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="回到首页"></u-button>
					</view>
					<view class="btn1">
						<u-button @click="jumpToProcess" type="primary"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="重新选择"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show2" mode="center" :safeAreaInsetBottom="false" round="20">
			<view class="show2">
				<view class="show_nav">
					<view class="title">
						保存提醒
					</view>
					<view class="texts">
						<view class="text">
							昵称&称呼中不能包含爸爸妈妈
						</view>
						<view class="text">
							（或相关语义的称呼），请换一个试试哦
						</view>
				
					</view>
				</view>
				<view class="show_bottom show_bottom1">
					<view class="btn1">
						<u-button @click="show2 = false" type="primary"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="知道啦"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		updateRobot,
		addAdopt,
	} from "@/js/request/api.js"
	export default {
		data() {
			return {
				state: 0,
				orderId: "",
				infos: {
					orderNumber: "",
					rbyBirthday: '',
				},
				rbyBirthday1: '',
				showText: '',
				buttonTop: 0,
				navHeight: 0,
				bottomSafeHeight: 0,
				show: false,
				show1: false,
				show2: false,
			}
		},
		onLoad(option) {
			const systemInfo = uni.getSystemInfoSync();
			const menuButtonInfo = uni.getMenuButtonBoundingClientRect();

			const statusBarHeight = systemInfo.statusBarHeight;
			const titleBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
			const navBarHeight = statusBarHeight + titleBarHeight;
			const bottomSafeHeight = systemInfo.safeAreaInsets?.bottom || systemInfo.windowBottom || 0;
			this.bottomSafeHeight = bottomSafeHeight + 'px'
			this.navHeight = 'calc(100vh - ' + (bottomSafeHeight * 2 + 480) + 'rpx)'
			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';
			if (option.orderNumber != undefined) {
				this.infos = JSON.parse(uni.getStorageSync(option.orderNumber))
				let str = this.infos.robotBirthday
				const matchResult = str.split(" ")[0]; // 匹配空格后的所有内容
				this.rbyBirthday1 = matchResult
			}
			if (option.state != undefined) {
				this.state = option.state
			}
			if (option.orderId != undefined) {
				this.orderId = option.orderId
			}
		},
		onShow() {},
		onHide() {},
		methods: {

			addAdopt() {
				let data = {
					addressToUser: this.infos.addressToUser,
					city: this.infos.city,
					melodyHum: this.infos.melodyHum,
					nickName: this.infos.nickName,
					officialName: this.infos.officialName,
					ownerBirthday: this.infos.ownerBirthday,
					petName: this.infos.petName,
					robotBirthday: this.infos.robotBirthday,
					robotCharacter: this.infos.robotCharacter,
					robotColour: this.infos.robotColour,
					styleOfLanguage: this.infos.styleOfLanguage,
					userId: this.infos.userId,
					orderNumber: this.infos.orderNumber,
					specifyName: this.infos.specifyName,
					defaultCatchphrase: this.infos.defaultCatchphrase
				}
				addAdopt(data).then(res => {
					if (res.code == 200) {
						uni.removeStorage(this.infos.orderNumber)
						uni.reLaunch({
							url: `/packageUser/pages/adopt/share?orderNumber=${this.infos.orderNumber}&state=1`
						})
						this.$msg('领养成功')
					} else {
						this.show1 =true
					}
				}).catch((err => {
					console.log(err);
					this.$msg('领养失败，请稍后重试')
				}))
			},
			handleInput(e) {
				this.showText = this.showText.replace(/\s/g, "")
			},
			updateRobot() {
				// let data = {
				// 	robotId: this.infos.orderNumber,
				// 	nickName: this.showText
				// }
				// updateRobot(data).then(res => {
				// 	if (res.code == 200) {
				// 		this.$msg('修改成功')
				// 		this.infos.nickName = this.showText
				// 		this.show = false
				// 	} else {
				// 		this.$msg('修改失败')
				// 	}
				// }).catch(err => {
				// 	console.log(err)
				// })
				if(this.checkText(this.showText)) {
					this.show2 = true
					return
				}
				const regex1 = /^[\u4e00-\u9fa5a-zA-Z]{1,5}$/;
				if (regex1.test(this.showText)) {
					if (this.showText.length > 5) {
						this.$msg('昵称不能超过5个字')
						this.showText = ''
					} else {
						if (this.showText == '') {
							this.$msg('昵称不能为空')
						} else {
							this.infos.nickName = this.showText
							this.show = false
						}
					}
				} else {
					this.$msg('昵称仅限中/英文~')
				}
			},
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			jump() {
				this.addAdopt()
			},
			open() {
				this.show = true
				this.showText = this.infos.nickName
			},
			close() {
				this.show = false
				this.show1 = false
			},
			checkText(text) {
				const keywords = ['爸', '妈', '父亲', '母亲', 'mom', 'dad', 'mommy', 'daddy', 'mother', 'father'];
				
				// 创建正则表达式，使用i标志进行不区分大小写匹配
				const pattern = new RegExp(keywords.join('|'), 'i');
				
				// 检测文本
				const hasKeyword = pattern.test(text);
				return hasKeyword
			},
			returnPage() {
				if (this.state == 0) {
					uni.reLaunch({
						url: '/pages/tabbar/homePage'
					})
				} else {
					uni.reLaunch({
						url: `/packageUser/pages/order/orderDetail?orderId=${this.orderId}`
					})
				}
			},
			jumpToHome() {
				uni.reLaunch({
					url: '/pages/tabbar/homePage'
				})
			},
			jumpToProcess() {
				uni.navigateTo({
					url: `/packageUser/pages/adopt/processNew?orderNumber=${this.infos.orderNumber}&state=${this.state}&orderId=${this.orderId}`
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 40rpx;
		width: 100%;
		height: 100vh;
		padding-top: 350rpx;

		position: relative;

		.return {
			width: 30rpx;
			height: 40rpx;
			padding-right: 40rpx;
			padding-bottom: 40rpx;
			padding-left: 20rpx;
			position: absolute;
			top: 100rpx;
			left: 20rpx;
			z-index: 100;
		}

		.nav {
			width: 100%;
			border-radius: 20rpx;
			padding: 40rpx 60rpx;
			box-sizing: border-box;
			position: relative;
			background: linear-gradient(180deg, #EBE2FF -11.89%, #F2EBFF 100%);

			.nav_bg {
				width: 230rpx;
				height: 250rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 106rpx);
				z-index: 10;
			}

			.nav_bg1 {
				width: 510rpx;
				height: 460rpx;
				position: absolute;
				top: -170rpx;
				left: calc(50% - 230rpx);
				z-index: -1;
			}

			.infos {

				.infos_title {
					font-size: 36rpx;
					font-weight: bold;
					color: #4C334B;
					margin-bottom: 30rpx;
				}

				.tags {
					display: grid;
					grid-column-gap: 15rpx;
					grid-template-columns: repeat(2, 1fr);
					flex: 1;
					margin-bottom: 20rpx;

					.item {
						height: 50rpx;
						line-height: 50rpx;
						border-radius: 10rpx;
						text-align: center;
						font-size: 22rpx;
						background: #8B5BEB99;

					}
				}

				.titles {
					font-size: 22rpx;
					font-weight: 300;
					color: #604A62;
					margin-bottom: 80rpx;
				}

				.texts {
					margin-bottom: 100rpx;

					.text {
						width: 100%;
						font-size: 26rpx;
						color: #4C334B;
						padding-bottom: 16rpx;
						margin-bottom: 10rpx;
						font-weight: bold;
						border-bottom: 1rpx solid #28172799;
					}

					.txt {
						font-size: 22rpx;
						line-height: 30rpx;
						margin-bottom: 20rpx;
						color: #604A62;
					}
				}
			}

			.nav_footer {
				width: 100%;
				display: grid;
				grid-column-gap: 15rpx;
				grid-template-columns: repeat(2, 1fr);
				flex: 1;
				margin-bottom: 50rpx;

				.item {
					.item_head {
						display: flex;
						align-items: center;

						.tag {
							height: 30rpx;
							line-height: 30rpx;
							padding: 5rpx 10rpx;
							border-radius: 10rpx;
							text-align: center;
							font-size: 20rpx;
							background: #8B5BEB99;
						}

						.edit {
							display: flex;
							align-items: center;
							margin-left: 10rpx;

							.img {
								width: 20rpx;
								height: 20rpx;
								margin-right: 10rpx;
							}

							.tex {
								font-size: 22rpx;
								color: #281727;
							}
						}
					}

					.text {
						color: #4C334B;
						font-size: 26rpx;
						font-weight: 600;
					}
				}
			}
		}

		.footer {
			width: 100%;
			margin-top: 90rpx;
			margin-bottom: 30rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;

			::v-deep .u-button__text {
				font-size: 30rpx !important;
				font-weight: 600 !important;
				color: #FFF !important;
			}

			::v-deep .u-button {
				height: 90rpx !important;
				border: none !important;
				border-radius: 20rpx !important;
				background: linear-gradient(270deg, #F6D5B4 0%, #EB72C2 28.85%, #EB72C2 64.9%, #8C5BEB 100%) !important;

			}
		}

		.show {
			width: 550rpx;
			padding: 40rpx;
			box-sizing: border-box;

			.show_nav {
				width: 100%;
				border-radius: 40rpx;
				background-color: #FFF;
				display: flex;
				align-items: center;
				flex-direction: column;

				.title {
					font-size: 34rpx;
					font-weight: bold;
					margin-bottom: 60rpx;
					color: #281725;
				}

				.infos {
					display: flex;
					align-items: center;

					.text {
						color: #281725E5;
						font-size: 28rpx;
					}

					::v-deep .u-input {
						border-buttom: 1rpx solid #281725 !important;
					}
				}

			}

			.show_bottom {
				margin-top: 40rpx;

				::v-deep .u-button {
					height: 90rpx !important;
				}
			}

		}
		.show1 {
			width: 550rpx;
			height: 575rpx;
			padding: 40rpx;
			box-sizing: border-box;
			position: relative;
		
			.rby_img {
				width: 300rpx;
				height: 370rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 135rpx);
			}
		
			.rby_img1 {
				width: 170rpx;
				height: 350rpx;
				position: absolute;
				top: -250rpx;
				left: calc(50% - 85rpx);
			}
		
			.show_nav {
				width: 100%;
				border-radius: 40rpx;
				background-color: #FFF;
				display: flex;
				align-items: center;
				flex-direction: column;
				position: absolute;
				z-index: 100;
				top: 0rpx;
				left: 0;
		
				.title {
					font-size: 34rpx;
					color: #281725;
					font-weight: bold;
					margin-top: 30rpx;
					margin-bottom: 70rpx;
				}
		
				.img {
					width: 100rpx;
					height: 90rpx;
					margin-bottom: 30rpx;
				}
		
				.texts {
					margin-bottom: 80rpx;
					text-align: center;
		
					.text {
						font-size: 30rpx;
						font-weight: 600rpx;
						color: rgba(0, 0, 0, 0.8);
					}
				}
		
			}
		
			.show_nav1 {
				width: 100%;
				border-radius: 40rpx;
				background-color: #FFF;
				padding-top: 150rpx;
				display: flex;
				align-items: center;
				flex-direction: column;
				position: absolute;
				z-index: 100;
				top: 0rpx;
				left: 0;
		
		
				.img {
					width: 100rpx;
					height: 90rpx;
					margin-bottom: 40rpx;
				}
		
				.texts {
					margin-bottom: 80rpx;
					text-align: center;
		
					.text {
						font-size: 26rpx;
						font-weight: 600rpx;
						color: rgba(0, 0, 0, 0.8);
					}
				}
		
			}
		
			.show_bottom {
				width: calc(100% - 80rpx);
				position: absolute;
				bottom: 40rpx;
				left: 40rpx;
				z-index: 100;
				display: flex;
				align-items: center;
				justify-content: space-between;
		
				::v-deep .u-button {
					width: 220rpx !important;
					height: 90rpx !important;
				}
		
				.btn {
					::v-deep .u-button {
						border: 1rpx solid #8C5BEB !important;
					}
		
					::v-deep .u-button__text {
						color: #000;
					}
				}
			}
		
			.show_bottom1 {
				width: calc(100% - 80rpx);
				position: absolute;
				bottom: 40rpx;
				left: 40rpx;
				z-index: 100;
				display: flex;
				align-items: center;
				justify-content: space-between;
		
				::v-deep .u-button {
					width: 100% !important;
					height: 90rpx !important;
				}
			}
		
		}
		.show2 {
			width: 550rpx;
			height: 430rpx;
			padding: 40rpx;
			box-sizing: border-box;
			position: relative;
		
			.show_nav {
				width: 100%;
				border-radius: 40rpx;
				background-color: #FFF;
				display: flex;
				align-items: center;
				flex-direction: column;
				position: absolute;
				z-index: 100;
				top: 0rpx;
				left: 0;
		
				.title {
					font-size: 34rpx;
					color: #281725;
					font-weight: bold;
					margin-top: 30rpx;
					margin-bottom: 70rpx;
				}
		
				.img {
					width: 100rpx;
					height: 90rpx;
					margin-bottom: 30rpx;
				}
		
				.texts {
					text-align: center;
					margin-bottom: 80rpx;
		
					.text {
						font-size: 30rpx;
						font-weight: 600rpx;
						color: rgba(0, 0, 0, 0.8);
					}
				}
		
			}
		
			.show_bottom {
				width: calc(100% - 80rpx);
				position: absolute;
				bottom: 40rpx;
				left: 40rpx;
				z-index: 100;
				display: flex;
				align-items: center;
				justify-content: center;
		
				::v-deep .u-button {
					width: 220rpx !important;
					height: 90rpx !important;
				}
			}
		}
	}
</style>