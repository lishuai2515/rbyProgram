<template>
	<view class="content" :style="{'padding-buttom':bottomSafeHeight}">
		<image class="return" :style="{'top':buttonTop}" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png"
			mode="" @click="returnPage"></image>
		<view class="header">
			<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/rbyInfo_img.png" mode="">
			</image>
			<view class="name">
				{{info.officialName}}/{{info.petName}}
			</view>
			<view class="number">
				RBY-{{info.orderNumber}}
			</view>
		</view>
		<view class="nav" :style="{'height':navHeight}">
			<view class="nav_item">
				<view class="item">
					<view class="left">
						<view class="text">
							二白学名
						</view>
					</view>
					<view class="right">
						<u--input placeholder="请输入" border="onne" v-model="officialName1"></u--input>
					</view>
				</view>
				<view class="line"></view>
				<view class="item">
					<view class="left">
						<view class="text">
							能量色彩
						</view>
					</view>
					<view class="right" @click="show1 = true">
						<view class="text">
							{{colorText}}
						</view>
						<u-icon name="arrow-right" class="#FFF"></u-icon>
					</view>
				</view>
			</view>
			<view class="nav_item">
				<view class="item">
					<view class="left">
						<view class="text">
							主人昵称
						</view>
					</view>
					<view class="right">
						<u--input placeholder="请输入" border="onne" v-model="nickName1"></u--input>
					</view>
				</view>
				<view class="line"></view>
				<view class="item">
					<view class="left">
						<view class="text">
							主人称呼
						</view>
					</view>
					<view class="right">
						<u--input placeholder="请输入" border="onne" v-model="addressToUser1"></u--input>
					</view>
				</view>
			</view>
			<view class="nav_item">
				<view class="item">
					<view class="left left1">
						<image v-if="cityState==0" class="img" @click="changeCity(0,0)"
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState1.png" mode=""></image>
						<image v-else class="img" @click="changeCity(0,1)"
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState2.png" mode=""></image>
						<view class="text" @click="changeCity(0,0)">
							国内地址
						</view>
					</view>
					<view class="right right1" @click="optionCity">
						<view class="text">
							{{info.city !=''?info.city:'请先选择'}}
						</view>
						<u-icon name="arrow-right" class="#FFF"></u-icon>
					</view>
				</view>
				<view class="line"></view>
				<view class="item">
					<view class="left left1">
						<image v-if="cityState ==1" class="img" @click="changeCity(1,0)"
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState1.png" mode=""></image>
						<image v-else class="img" @click="changeCity(1,1)"
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState2.png" mode=""></image>
						<view class="text" @click="changeCity(1,0)">
							国外地址
						</view>
					</view>
					<view class="right">
						<u--input placeholder="请输入所在海外城市,例如:韩国-首尔" @blur="completions1" border="onne"
							v-model="info.overSeas"></u--input>
						<u-icon v-if="btnState == 1" name="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/loading.png"
							class="#FFF"></u-icon>
					</view>
				</view>
			</view>
			<view class="nav_foot">
				<view class="btn" v-if="btnState == 0">
					<u-button type="primary" shape="circle" @click="updateRobotInfo" text="确认修改"></u-button>
				</view>
				<view class="btn1" v-else>
					<u-button color="#524f79" type="primary" shape="circle" text="位置确认中..."></u-button>
				</view>
			</view>
		</view>
		<u-popup :show="show" mode="center" :closeOnClickOverlay="true" :safeAreaInsetBottom="false" round="20"
			@close="close">
			<view class="show">
				<view class="show_nav">
					<view class="title">
						地区确认
					</view>
					<view class="text">
						您要填写的海外地址为
					</view>
					<view class="address">
						{{info.overSeas}}
					</view>
					<view class="show_bottom">
						<u-button @click="close" type="primary"
							color="linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%)" shape="circle"
							text="我已确认"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show1" mode="center" :closeOnClickOverlay="true" :safeAreaInsetBottom="false" round="20"
			@close="close">
			<view class="show1">
				<view class="show1_nav">
					<view class="title">
						颜色修改
					</view>
					<view class="colorList">
						<view class="color_item" @click="chooseColor(index)" :class="item.isChecked?'color_item1':''"
							v-for="(item,index) in colorList" :key="index">
							<image class="img" v-if="!item.isChecked" :src="item.url" mode=""></image>
							<image class="img" v-if="item.isChecked" :src="item.url1" mode=""></image>
							<view class="text" :style="{'color':item.color}">
								{{item.text}}
							</view>
						</view>
					</view>
					<view class="show_bottom">
						<u-button @click="require" type="primary"
							color="linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%)" shape="circle"
							text="我已确认"></u-button>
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
		<u-picker :show="cityShow" ref="uPicker" keyName="name" :columns="arrList" @confirm="confirm1"
			@cancel="cityShow = false" @change="changeHandler"></u-picker>
	</view>
</template>

<script>
	import {
		getRobotInfo,
		updateRobotInfo,
		provinces,
		cities,
		districts,
	} from "@/js/request/api.js"
	import {
		completions1
	} from "@/js/request/api1.js"
	export default {
		data() {
			return {
				robotId: '',
				info: {
					orderNumber: "",
					officialName: "",
					petName: "",
					nickName: "",
					addressToUser: "",
					city: "",
					overSeas: "",
				},
				officialName1: "",
				nickName1: "",
				addressToUser1: "",
				provincesList: [],
				cityList: [],
				districtsList: [],
				arrList: [],
				cityState: 0,
				buttonTop: 0,
				navHeight: 0,
				bottomSafeHeight: 0,
				timestamp: Date.now(),
				btnState: 0,
				show: false,
				show1: false,
				show2: false,
				colorList: [{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color1_no.png",
						url1: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color1.png",
						text: '明亮黄',
						color: '#FFE96A',
						isChecked: false,
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color2_no.png",
						url1: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color2.png",
						text: '二白青',
						color: '#7DE9FF',
						isChecked: false,
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color3_no.png",
						url1: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color3.png",
						text: '田野绿',
						color: '#9EFFA6',
						isChecked: false,
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color4_no.png",
						url1: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color4.png",
						text: '科技蓝',
						color: '#529DFF',
						isChecked: false,
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color5_no.png",
						url1: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color5.png",
						text: '梦幻紫',
						color: '#B96AFF',
						isChecked: false,
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color6_no.png",
						url1: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color6.png",
						text: '魅力粉',
						color: '#FF9AD3',
						isChecked: false,
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color7_no.png",
						url1: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color7.png",
						text: '热情红',
						color: '#FF8282',
						isChecked: false,
					},
					{
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color8_no.png",
						url1: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/color8.png",
						text: '动力橙',
						color: '#FF9C63',
						isChecked: false,
					}
				],
				colorText: '',
				cityShow: false,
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
			this.navHeight = 'calc(100vh - ' + (bottomSafeHeight * 2 + 500) + 'rpx)'
			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';
			if (option.robotId != undefined) {
				this.robotId = option.robotId
				this.getRobotInfo()
			}
			this.provinces()
		},
		methods: {
			getRobotInfo() {
				let data = {
					robotId: this.robotId
				}
				getRobotInfo(data).then(res => {
					if (res.code == 200) {
						this.info = res.data
						this.officialName1 = this.info.officialName
						this.nickName1 = this.info.nickName
						this.addressToUser1 = this.info.addressToUser
						let colors = this.info.robotColour.split(",")
						for (var i = 0; i < this.colorList.length; i++) {
							if (this.colorList[i].color == colors[1]) {
								this.colorText = this.colorList[i].text
								this.colorList[i].isChecked = true
							}
							if (this.colorList[i].color == colors[2]) {
								this.colorList[i].isChecked = true
								this.colorText = this.colorText + '/' + this.colorList[i].text
							}
						}
						if (this.info.overSeas == null || this.info.overSeas == "") {
							this.cityState = 0
							this.info.overSeas = ''
							let arr = this.info.city.split('-')
							this.checkCity = [arr[0], arr[1], arr[2]]
						} else {
							this.cityState = 1
						}

					}
				}).catch(err => {
					console.log(err);
				})
			},
			completions1() {
				if (this.info.overSeas == '') {
					return
				}
				this.btnState = 1
				let data = {
					model: "bot-20250723155740-vgzz6",
					stream: false,
					messages: [{
							role: "system",
							content: "You are a helpful assistant."
						},
						{
							role: "user",
							content: this.info.overSeas
						}
					]
				}
				completions1(data).then(res => {
					let date = JSON.parse(res.choices[0].message.content)
					if (date.success) {
						this.info.overSeas = date.data.country + "-" + date.data.city
						this.show = true
						this.btnState = 0
					} else {
						this.$msg(date.message)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			updateRobotInfo() {
				if (this.validateText(this.officialName1)) {
					this.show2 = true
					return
				}
				if (this.validateText(this.nickName1)) {
					this.show2 = true
					return
				}
				if (this.validateText(this.addressToUser1)) {
					this.show2 = true
					return
				}
				if (this.cityState == 0) {
					this.overSeas = ''
				} else if (this.cityState == 1) {
					this.info.city = ''
				}
				let data = {
					officialName: this.info.officialName,
					petName: this.petName,
					nickName: this.nickName1,
					addressToUser: this.addressToUser1,
					city: this.info.city,
					overSeas: this.info.overSeas,
					userId: this.info.userId,
					orderNumber: this.info.orderNumber,
					robotId: this.robotId,
					afterName: this.officialName1,
					beforeName: this.info.petName,
					robotColour: this.info.robotColour
				}
				updateRobotInfo(data).then(res => {
					if (res.code == 200) {
						this.$msg("修改成功")
						setTimeout(() => {
							uni.navigateBack()
						}, 2000)
					} else {
						this.$msg("修改失败")
					}
				}).catch(err => {
					console.log(err)
				})
			},
			provinces() {
				provinces().then(res => {
					let arr = []
					for (var i = 0; i < res.data.length; i++) {
						arr.push({
							name: res.data[i].name,
							code: res.data[i].code
						})
					}
					this.provincesList = arr
					this.arrList[0] = this.provincesList
					this.cities(this.provincesList[0].code, 0)
				}).catch(err => {
					console.log(err);
				})
			},
			cities(code, e) {
				let data = {
					code: code
				}
				cities(data).then(res => {
					this.cityList = []
					if (res.data.length == 0) {
						this.cityList.push({
							name: '无',
							code: '0'
						})
					} else {
						let arr = []
						for (var i = 0; i < res.data.length; i++) {
							arr.push({
								name: res.data[i].name,
								code: res.data[i].code
							})
						}
						this.cityList = arr
					}
					this.arrList[1] = this.cityList
					this.districts(this.cityList[0].code, 0)
				}).catch(err => {
					console.log(err);
				})
			},
			districts(code, e) {
				let data = {
					code: code
				}
				districts(data).then(res => {
					this.districtsList = []
					if (res.data.length == 0) {
						this.districtsList.push({
							name: '无',
							code: '0'
						})
					} else {
						let arr = []
						for (var i = 0; i < res.data.length; i++) {
							arr.push({
								name: res.data[i].name,
								code: res.data[i].code
							})
						}
						this.districtsList = arr
					}
					this.arrList[2] = this.districtsList
				}).catch(err => {
					console.log(err);
				})
			},
			chooseColor(index) {
				const selectedCount = this.colorList.filter(item => item.isChecked).length;

				if (this.colorList[index].isChecked) {
					this.colorList[index].isChecked = false;
				} else {
					if (selectedCount < 2) {
						this.colorList[index].isChecked = true;
					} else {
						const lastSelectedIndex = this.colorList.findLastIndex(item => item.isChecked);
						if (lastSelectedIndex !== -1) {
							this.colorList[lastSelectedIndex].isChecked = false;
						}
						this.colorList[index].isChecked = true;
					}
				}

			},
			changeCity(e, e1) {
				if (e == 0) {
					if (e1 == 0) {
						this.cityState = 1
						this.info.city = ""
					} else {
						this.cityState = 0
						this.info.overSeas = ''
					}
				} else {
					if (e1 == 0) {
						this.cityState = 0
						this.info.overSeas = ''
					} else {
						this.cityState = 1
						this.info.city = ""
					}
				}
			},
			changeHandler(e) {
				const {
					columnIndex,
					value,
					values,
					index,
					picker = this.$refs.uPicker
				} = e
				if (e.columnIndex == 0) {
					this.cities(this.provincesList[e.index].code, 1)
				} else if (e.columnIndex == 1) {
					this.districts(this.cityList[e.index].code, 1)
				}
			},
			confirm1(e) {
				this.info.city = e.value[0].name + "-" + e.value[1].name + "-" + e.value[2].name
				if (e.value[1].name == undefined) {
					this.$msg('请先选择市区')
				}
				this.info.overSeas = ''
				this.cityShow = false
			},
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			require() {
				let color = this.info.robotColour.split(",")
				let num = 0
				this.colorText = ''
				for (var i = 0; i < this.colorList.length; i++) {
					if (this.colorList[i].isChecked) {
						if (num == 0) {
							color[1] = this.colorList[i].color
							num += 1
							this.colorText = this.colorList[i].text
						} else {
							color[2] = this.colorList[i].color
							this.colorText = this.colorText + "/" + this.colorList[i].text
						}
					}
				}
				this.info.robotColour = color.join(",")
				console.log(this.info.robotColour)
				this.show1 = false
			},
			validateText(text) {
				const keywords = ['爸', '妈', '父亲', '母亲', 'mom', 'dad', 'mommy', 'daddy', 'mother', 'father'];

				// 创建正则表达式，使用i标志进行不区分大小写匹配
				const pattern = new RegExp(keywords.join('|'), 'i');

				// 检测文本
				const hasKeyword = pattern.test(text);
				return hasKeyword
			},
			close() {
				this.show = false
				this.show1 = false
				this.info.city = ""
			},
			optionCity() {
				if (this.cityState == 0) {
					this.cityShow = true
				}
			},
			cancel() {
				this.timeShow = false
				this.cityShow = false
			},
			returnPage() {
				uni.navigateBack()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 40rpx;
		width: 100%;
		height: 100vh;
		overflow: hidden;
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

		.header {
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;

			.img {
				width: 180rpx;
				height: 180rpx;
				background-color: #fff;
				border-radius: 100rpx;
			}

			.name {
				font-size: 40rpx;
				font-weight: 800;
				margin: 20rpx 0;
			}

			.number {
				color: #000;
				font-size: 22rpx;
				font-weight: 500;
				padding: 10rpx 20rpx;
				border-radius: 100rpx;
				background: linear-gradient(90deg, #FFECC2 0%, #FFCE55 100%);
			}
		}

		.nav {
			margin-top: 40rpx;

			.nav_item {
				border: 0.5px solid #FFFFFF99;
				padding: 30rpx 40rpx;
				border-radius: 20rpx;
				background-color: #2f3035;
				margin-bottom: 30rpx;

				.item {
					display: flex;
					align-items: center;

					.left {
						width: 100rpx;
						color: #FFFFFF99;
						font-size: 24rpx;
						margin-right: 20rpx;
					}

					.left1 {
						width: 140rpx;
						display: flex;
						align-items: center;

						.img {
							width: 20rpx;
							height: 20rpx;
							margin-right: 10rpx;
						}
					}

					.right {
						width: calc(100% - 100rpx);
						display: flex;
						align-items: center;
						justify-content: space-between;
						color: #FFFFFFE5;
						font-weight: 700;
						font-size: 24rpx;

						::v-deep .u-input {
							padding: 0 !important;
						}

						::v-deep .u-input__content__field-wrapper__field {
							font-size: 24rpx !important;
							font-weight: 700 !important;
							color: #FFF !important;
						}
					}

					.right1 {
						width: calc(100% - 140rpx);
					}
				}

				.line {
					width: 100%;
					height: 1rpx;
					background-color: #FFFFFF33;
					margin: 20rpx 0;
				}
			}

			.nav_foot {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 100rpx;

				::v-deep .u-button {
					width: 460rpx !important;
					height: 90rpx;
				}

				::v-deep .u-button__text {
					font-size: 32rpx !important;
				}

				.btn1 {
					::v-deep .u-button__text {
						color: #FFFFFF99 !important;
					}
				}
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
					color: #0F2250;
				}

				.text {
					font-size: 28rpx;
					color: #0F2250;
				}

				.address {
					padding: 10rpx;
					margin-top: 10rpx;
					border-radius: 10rpx;
					background-color: #3a9cff;
				}

			}

			.show_bottom {
				width: 100%;
				margin-top: 40rpx;

				::v-deep .u-button {
					width: 100%;
					height: 90rpx !important;
				}
			}

		}

		.show1 {
			background-color: #2c2f4b;
			padding: 40rpx;
			border-radius: 20rpx;

			.show1_nav {
				width: 100%;
				border-radius: 40rpx;
				display: flex;
				align-items: center;
				flex-direction: column;

				.title {
					font-size: 34rpx;
					font-weight: bold;
					margin-bottom: 60rpx;
					color: #FFF;
				}

				.colorList {
					display: grid;
					grid-row-gap: 15rpx;
					grid-column-gap: 15rpx;
					grid-template-columns: repeat(4, 1fr);
					flex: 1;

					.color_item {
						display: flex;
						align-items: center;
						justify-content: center;
						flex-direction: column;
						padding: 30rpx 0;

						.img {
							width: 110rpx;
							height: 110rpx;
							margin-bottom: 20rpx;
						}

						.text {
							font-size: 24rpx;
						}
					}

					.color_item1 {
						border-radius: 10rpx;
						background: linear-gradient(180deg, rgba(197, 203, 255, 0.2) 0%, rgba(197, 203, 255, 0.1) 100%);
					}
				}

				.show_bottom {
					width: 100%;
					margin-top: 40rpx;

					::v-deep .u-button {
						width: 100%;
						height: 90rpx !important;
					}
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