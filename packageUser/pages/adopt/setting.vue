<template>
	<view class="content" :style="{'padding-buttom':bottomSafeHeight}">
		<image class="return" :style="{'top':buttonTop}" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png"
			mode="" @click="returnPage"></image>
		<view class="header_title" :style="{'top':buttonTop}">
			二白设定
		</view>
		<view class="header">
			<view class="text">
				{{current == 1?'选择小二白的生日':current == 2?'选择3个小二白的性格':current ==3 ?'最后确认你的选择':''}}
			</view>
			<image class="img" @click="show1 = true"
				:src="'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/question.png?time='+timestamp" mode="">
			</image>
		</view>
		<view class="nav" :style="{'height':navHeight}">
			<view class="nav_head" v-if="current == 1">
				<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/setting_nav_bg.png" mode="">
				</image>
			</view>
			<view class="nav_head" v-if="current == 2">
				<image class="img1" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/setting_nav_bg1.png"
					mode=""></image>
			</view>
			<view class="nav_head" v-if="current == 3">
				<image class="img2" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/setting_nav_bg3.png"
					mode=""></image>
				<view class="texts">
					<view class="text" @click="chooseStyle(index)" :class="'text'+index"
						v-for="(item,index) in styleList" :key="index">
						<view class="txt" :class="item.isChecked?'txt3':''">
							{{item.styleOfLanguage}}
						</view>
						<view class="txt1" :class="item.isChecked?'txt3':''">
							{{item.text}}出生
						</view>
					</view>
				</view>
				<!-- <view class="item3">
					<view class="text" v-for="(item,index) in styleList" @click="chooseStyle(index)" :key="index">
						<u-button :type="item.isChecked?'warning':'primary'" size="small"
							:text="item.styleOfLanguage+timeText"></u-button>
					</view>
					<view class="text">

					</view>
				</view> -->
			</view>

			<view class="nav_footer" v-if="current == 1">
				<view class="constellation">
					<image class="img" :src="constellationList[constellationIndex].url" mode=""></image>
				</view>
				<view class="picker" @click="timeShow = true">
					<view class="picker_item">
						{{checkTime[0]}}年
					</view>
					<view class="picker_item picker_item1">
						{{checkTime[1]}}月
					</view>
					<view class="picker_item">
						{{checkTime[2]}}日
					</view>
				</view>
			</view>
			<view class="nav_footer" v-if="current == 2">
				<view class="texts">
					<view class="text">
						{{characterText}}
					</view>
					<view class="text1">
						{{characterText1}}
					</view>
				</view>
				<view class="list">
					<view class="item" @click="chooseItem(index)" :class="item.isChecked?'item1' :''"
						v-for="(item,index) in characterList" :key="index">
						<view class="text" :class="!item.showType&&!item.isChecked?'text2':''">
							{{item.keyword}}
						</view>
						<view class="text1" v-if="item.isChecked">
							×
						</view>
					</view>
				</view>
			</view>
			<view class="nav_footer" v-if="current == 3">
				<view class="texts">
					<view class="text2">
						好啦，到了最后的挑选环节啦
					</view>
					<view class="text1">
						每个二白都是独一无二的生命体，就像满天的小星星…
					</view>
					<view class="text1">
						每一颗都是独特的存在。
					</view>
				</view>
				<view class="texts">
					<view class="text1">
						当你选中它那一刻，你们的奇妙缘分就此开启～
					</view>
					<view class="text1">
						往后的日子里，ta 会慢慢了解你，更懂你…
					</view>
					<view class="text1">
						直到成为你的知心伙伴…
					</view>
				</view>
			</view>
		</view>
		<view class="footer" :style="{'bottom':bottomSafeHeight}">
			<view class="btn" v-if="current == 1">
				<u-button text="选好啦" @click="checkCurrent(0)"></u-button>
			</view>
			<view class="btn1" v-if="current == 2">
				<u-button v-if="characterNum == 3" text="选好啦" @click="checkCurrent(1)"></u-button>
				<u-button text="选好啦" v-else :disabled="true"></u-button>
			</view>
			<view class="btn" v-if="current == 3">
				<u-button text="就是ta了" @click="checkCurrent(2)"></u-button>
			</view>
		</view>
		<question :show1="show1" @show1Close="show1Close"></question>
		<u-datetime-picker ref="datetimePicker" :immediateChange="true" @cancel="timeShow = false" @confirm="sure"
			:formatter="formatter" :show="timeShow" :minDate="minDate" :maxDate="maxDate" v-model="time"
			mode="date"></u-datetime-picker>
	</view>
</template>

<script>
	import {
		getRobotList,
		getRobotBirthday,
		getRobotByKeyWord
	} from "@/js/request/api.js"
	import question from "../../components/question.vue"
	export default {
		components: {
			question,
		},
		data() {
			return {
				state: 0,
				orderId: '',
				buttonTop: 0,
				current: 1,
				infos: {
					orderNumber: "",
					robotDate: "2024-07-01",
					robotKeyword1: "",
					robotKeyword2: "",
					robotKeyword3: "",
					styleOfLanguage: "",
					rbyBirthday: '',
					specifyName: '',
				},
				constellationIndex: 7,
				constellationList: [{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation1.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation2.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation3.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation4.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation5.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation6.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation7.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation8.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation9.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation10.png"
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/constellation11.png"
					},
				],
				characterList: [],
				characterText: '',
				characterText1: '',
				characterNum: 0,
				styleList: [],
				icons: [{
					name: "",
					url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/picture.png",
				}, ],
				show1: false,
				navHeight: 0,
				bottomSafeHeight: 0,

				timeShow: false,
				checkTime: ['2024', '07', '01'],
				time: 1719763200000,
				minDate: 1719763200000,
				maxDate: "",

			}
		},
		onLoad(option) {
			if (option.orderNumber != undefined) {
				this.infos.orderNumber = option.orderNumber
			}
			if (option.state != undefined) {
				this.state = option.state
			}
			if (option.orderId != undefined) {
				this.orderId = option.orderId
			}
			const systemInfo = uni.getSystemInfoSync();
			const menuButtonInfo = uni.getMenuButtonBoundingClientRect();

			const statusBarHeight = systemInfo.statusBarHeight;
			const titleBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
			const navBarHeight = statusBarHeight + titleBarHeight;
			const bottomSafeHeight = systemInfo.safeAreaInsets?.bottom || systemInfo.windowBottom || 0;
			this.bottomSafeHeight = bottomSafeHeight + 'px'
			this.navHeight = 'calc(100vh - ' + (bottomSafeHeight * 2 + 500) + 'rpx)'

			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';
				
			const now = new Date();
			const yesterday = new Date(now.getTime() - 1);
			const yesterdayTimestamp = yesterday.getTime();
			this.maxDate = Number(yesterdayTimestamp)
		},
		onShow() {},
		onHide() {},
		methods: {
			getRobotList() {
				getRobotList(this.infos).then(res => {
					if (res.code == 200) {
						let arr = []
						for (var i = 0; i < res.data.length; i++) {
							res.data[i].isChecked = false
							arr.push(res.data[i])
						}
						this.characterList = arr
						console.log(this.characterList)
						this.current = 2
					}
				}).catch((err => {
					console.log(err);
				}))
			},
			getRobotByKeyWord() {
				getRobotByKeyWord(this.infos).then(res => {
					if (res.code == 200) {
						this.styleList = res.data
						for (var i = 0; i < this.styleList.length; i++) {
							this.styleList[i].isChecked = false
							this.styleList[i].text = this.styleList[i].robotBirthday.split(" ").slice(1).join(" ")
						}
						this.current = 3
					}
				}).catch(err => {
					console.log(err);
				})
			},
			chooseItem(index) {
				const item = this.characterList[index];
				if (index >= 8 && !this.characterList[index].showType) {
					this.$msg('该性格仅限【' + this.characterList[index].constellation + '】可选')
					return
				} else {
					if (!this.characterList[index].showType) {
						if (this.characterList[index].wordGroup != null) {
							let arr = []
							for (var i = 0; i < this.characterList.length; i++) {
								if (this.characterList[i].wordGroup == this.characterList[index].wordGroup) {
									arr.push(this.characterList[i].keyword)
								}
							}
							this.$msg(arr[0] + '和' + arr[1] + '只能二选一哦')
							return
						}
					}
				}
				if (item.isChecked) {
					// 当前已选中，取消选中
					item.isChecked = false;

					// 恢复同 wordGroup 的 showType（如果 wordGroup 不为 null）
					if (item.wordGroup !== null) {
						this.characterList.forEach(i => {
							if (i.wordGroup === item.wordGroup) {
								i.showType = true;
							}
						});
					}
				} else {
					// 当前未选中，检查是否超过最大选择数
					const selectedItems = this.characterList.filter(i => i.isChecked);

					if (selectedItems.length >= 3) {
						// 超过 3 个，取消最后一个选中的
						const lastSelectedIndex = this.characterList.findLastIndex(i => i.isChecked);
						if (lastSelectedIndex !== -1) {
							const lastItem = this.characterList[lastSelectedIndex];
							lastItem.isChecked = false;

							// 恢复同 wordGroup 的 showType（如果 wordGroup 不为 null）
							if (lastItem.wordGroup !== null) {
								this.characterList.forEach(i => {
									if (i.wordGroup === lastItem.wordGroup) {
										i.showType = true;
									}
								});
							}
						}
					}

					// 选中当前项
					item.isChecked = true;

					// 隐藏同 wordGroup 的其他项（如果 wordGroup 不为 null）
					if (item.wordGroup !== null) {
						this.characterList.forEach(i => {
							if (i !== item && i.wordGroup === item.wordGroup) {
								i.showType = false;
							}
						});
					}
					this.characterText = this.characterList[index].keyword
					this.characterText1 = this.characterList[index].description
				}
				let num = 0
				for (var i = 0; i < this.characterList.length; i++) {
					if (this.characterList[i].isChecked) {
						num += 1
					}
				}
				this.characterNum = num
			},
			chooseStyle(e) {
				for (var i = 0; i < this.styleList.length; i++) {
					this.styleList[i].isChecked = false
				}
				this.styleList[e].isChecked = true
				this.infos.color = this.styleList[e].robotColour + ','
				this.infos.rbyBirthday = this.styleList[e].robotBirthday
				this.infos.styleOfLanguage = this.styleList[e].styleOfLanguage
				this.infos.specifyName = this.styleList[e].specifyName

			},
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			checkCurrent(e) {
				if (e == 0) {
					this.getRobotList()
				} else if (e == 1) {
					let arr = []
					for (var i = 0; i < this.characterList.length; i++) {
						if (this.characterList[i].isChecked) {
							arr.push(this.characterList[i].keyword)
						}
					}
					this.infos.robotKeyword1 = arr[0]
					this.infos.robotKeyword2 = arr[1]
					this.infos.robotKeyword3 = arr[2]
					this.getRobotByKeyWord()
					this.getRobotByKeyWord()
				} else {
					if (this.infos.styleOfLanguage == '') {
						this.$msg('请先选择二白的类型')
						return
					}
					uni.setStorageSync(this.infos.orderNumber, JSON.stringify(this.infos))
					uni.redirectTo({
						url: `/packageUser/pages/adopt/guide?orderNumber=${this.infos.orderNumber}&state=${this.state}&orderId=${this.orderId}`
					});
				}
			},
			getRandomItem(array) {
				const randomIndex = Math.floor(Math.random() * array.length);
				return array[randomIndex];
			},
			sure(data) {
				const date = new Date(data.value);
				const year = date.getFullYear(); // 获取年份
				const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份（0-11，需要+1）
				const day = String(date.getDate()).padStart(2, '0'); // 日（1-31）
				this.infos.robotDate = year + "-" + month + "-" + day
				this.checkTime = [year, month, day]
				this.calculateZodiacSign()
				this.timeShow = false
			},
			calculateZodiacSign() {

				const [year, month, day] = this.infos.robotDate.split('-').map(Number);
				const date = month + (day / 100); // 转换为浮点数（如 3.21 表示 3月21日）

				// 判断星座
				if ((date >= 12.22 && date <= 12.31) || (date >= 1.01 && date < 1.20)) {
					this.constellationIndex = 10;
				} else if (date >= 1.20 && date < 2.19) {
					this.constellationIndex = 5;
				} else if (date >= 2.19 && date < 3.21) {
					this.constellationIndex = 11;
				} else if (date >= 3.21 && date < 4.20) {
					this.constellationIndex = 0;
				} else if (date >= 4.20 && date < 5.21) {
					this.constellationIndex = 6;
				} else if (date >= 5.21 && date < 6.21) {
					this.constellationIndex = 1;
				} else if (date >= 6.21 && date < 7.23) {
					this.constellationIndex = 7;
				} else if (date >= 7.23 && date < 8.23) {
					this.constellationIndex = 2;
				} else if (date >= 8.23 && date < 9.23) {
					this.constellationIndex = 8;
				} else if (date >= 9.23 && date < 10.23) {
					this.constellationIndex = 3;
				} else if (date >= 10.23 && date < 11.22) {
					this.constellationIndex = 9;
				} else if (date >= 11.22 && date < 12.22) {
					this.constellationIndex = 4;
				} else if (date >= 12.22 && date < 12.31) {
					this.constellationIndex = 10;
				}
			},
			show1Close(e) {
				this.show1 = e
			},
			returnPage() {
				if (this.current != 1) {
					this.current = this.current - 1
				} else {
					if (this.state == 0) {
						uni.redirectTo({
							url: '/pages/tabbar/homePage'
						})
					} else {
						uni.reLaunch({
							url: `/packageUser/pages/order/orderDetail?orderId=${this.orderId}`
						})
					}
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 40rpx;
		width: 100%;
		height: 100vh;
		background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/history_bg1.png');
		background-repeat: no-repeat;
		background-size: 100% 100vh;
		padding-top: 200rpx;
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

		.header_title {
			width: 100%;
			text-align: center;
			position: absolute;
			top: 100rpx;
			left: 0;
			font-size: 30rpx;
			font-weight: 700;
		}

		.header {
			height: 80rpx;
			position: relative;
			margin-bottom: 80rpx;

			.text {
				width: 100%;
				text-align: center;
				font-size: 52rpx;
			}

			.img {
				width: 60rpx;
				height: 60rpx;
				position: absolute;
				top: calc(50% - 30rpx);
				right: 0;
			}
		}

		.nav {
			display: flex;
			align-items: center;
			justify-content: space-between;
			flex-direction: column;

			.nav_head {
				position: relative;

				.img {
					width: 680rpx;
					height: 510rpx;
				}

				.img1 {
					width: 620rpx;
					height: 480rpx;
				}

				.img2 {
					width: 700rpx;
					height: 700rpx;
				}

				.texts {
					width: 700rpx;
					height: 700rpx;
					font-size: 20rpx;
					position: absolute;
					top: 0;
					left: 0;

					.text {
						display: flex;
						align-items: center;
						justify-content: center;
						flex-direction: column;

						.txt {
							font-size: 24rpx;
						}

						.txt1 {
							font-size: 20rpx;
						}

						.txt3 {
							color: #ff0004;
						}
					}


					.text0 {
						color: #9FE5FF;
						position: absolute;
						bottom: 110rpx;
						left: 86rpx;
					}

					.text1 {
						color: #FF8BCA;
						position: absolute;
						bottom: 154rpx;
						right: 74rpx;
					}

					.text2 {
						color: #D4BE60;
						position: absolute;
						top: 266rpx;
						right: 44rpx;
					}

					.text3 {
						color: #6C68E7;
						position: absolute;
						top: 100rpx;
						right: 174rpx;
					}

					.text4 {
						color: #7AC493;
						position: absolute;
						top: 200rpx;
						left: 68rpx;
					}
				}
			}

			.nav_footer {
				width: 100%;

				.constellation {
					width: 100%;
					display: flex;
					align-items: center;
					justify-content: center;

					.img {
						width: 160rpx;
						height: 40rpx;
						margin-bottom: 40rpx;
					}
				}

				.picker {
					width: 100%;
					padding: 40rpx;
					box-sizing: border-box;
					border-radius: 20rpx;
					display: grid;
					grid-column-gap: 15rpx;
					grid-template-columns: repeat(3, 1fr);
					flex: 1;
					background: linear-gradient(96.08deg, #2A2659 5.83%, #16112B 106.22%);
					margin-bottom: 60rpx;

					.picker_item {
						text-align: center;

					}

					.picker_item1 {
						border-left: 1px solid #36325B;
						border-right: 1px solid #36325B;
					}
				}

				.texts {
					text-align: center;

					.text {
						font-size: 30rpx;
						font-weight: 700;
						margin-bottom: 10rpx;
					}

					.text1 {
						font-size: 24rpx;
						font-weight: 300;
						margin-bottom: 20rpx;
					}

					.text2 {
						font-size: 24rpx;
						font-weight: 700;
						margin-bottom: 10rpx;
					}
				}

				.list {
					width: 100%;
					display: grid;
					grid-row-gap: 15rpx;
					grid-column-gap: 15rpx;
					grid-template-columns: repeat(3, 1fr);
					flex: 1;

					.item {
						display: flex;
						align-items: center;
						justify-content: center;
						font-size: 32rpx;
						padding: 30rpx 0;
						border: 1rpx solid rgba(255, 255, 255, 0.5);
						background: linear-gradient(96.08deg, #2A2659 5.83%, rgba(42, 38, 89, 0.2) 106.22%);

						.text {
							font-weight: 700;
						}

						.text2 {
							color: rgba(255, 255, 255, 0.2);
						}
					}

					.item1 {
						border: none;
						background: linear-gradient(96.08deg, #7E88F4 5.83%, #5A6FF3 106.22%);
					}
				}
			}
		}

		.footer {
			width: calc(100% - 80rpx);
			display: flex;
			align-items: center;
			justify-content: space-between;
			position: absolute;
			bottom: 0;
			left: 40rpx;

			::v-deep .u-button__text {
				font-size: 30rpx !important;
				font-weight: 600 !important;
				color: #FFF !important;
			}

			.btn {
				width: 100%;

				::v-deep .u-button {
					height: 90rpx !important;
					border: none !important;
					border-radius: 20rpx !important;
					background: linear-gradient(270deg, #F6D5B4 0%, #EB72C2 28.85%, #EB72C2 64.9%, #8C5BEB 100%) !important;

				}
			}

			.btn1 {
				width: 100%;

				::v-deep .u-button {
					height: 90rpx !important;
					border: none !important;
					border-radius: 20rpx !important;
					background: linear-gradient(270deg, #F6D5B4 0%, #EB72C2 28.85%, #EB72C2 64.9%, #8C5BEB 100%) !important;
				}
			}
		}
	}
</style>