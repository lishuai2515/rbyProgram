<template>
	<view class="content">
		<view class="header">
			<u--textarea height="100" v-model="texts" placeholder="「粘贴识别」或输入文本，智能拆分姓名、电话和地址"></u--textarea>
			<u-button type="primary" @click="fillInfo" shape="circle" :plain="true" text="智能识别地址"></u-button>
		</view>
		<view class="nav">
			<view class="infos">
				<view class="detail">
					<view class="text">
						收货人
					</view>
					<u--input @change="check" placeholder="请填写收货人姓名" border="none" v-model="info.name"></u--input>
				</view>
				<view class="detail">
					<view class="text">
						手机号
					</view>
					<u--input @change="check" placeholder="请填写收货人手机号" @blur="checkPhone()" border="none"
						v-model="info.phone"></u--input>
				</view>
				<view class="detail detail1" @click="pickerState = true">
					<view class="text">
						省市区
					</view>
					<u--input :disabled="true" @change="check" placeholder="请选择" border="none"
						v-model="text"></u--input>
					<!-- <view class="right">
						<image class="img" :src="icons[0].url" mode=""></image>
						<view class="title">
							{{icons[0].text}}
						</view>
					</view> -->
				</view>
				<view class="detail detail2">
					<view class="text">
						详细地址
					</view>
					<u--input @change="check" placeholder="（例如**街**号**）" border="none"
						v-model="info.detailAddress"></u--input>
				</view>
				<view class="detail detail2">
					<view class="text">
						邮政编码
					</view>
					<u--input @change="check" placeholder="例000001" border="none" v-model="info.postcode"></u--input>
				</view>
			</view>
			<view class="nav_footer">
				<view class="left" @click="changeDefault">
					<image class="img" :src="info.isDefault?icons[1].url:icons[2].url" mode="">
					</image>
					<view class="text">
						默认邮寄地址
					</view>
				</view>
				<view class="right">
					<view class="text">

					</view>
				</view>
			</view>
		</view>
		<view class="footer">
			<view class="btn" v-if="!btnState">
				<u-button shape="circle" text="确定" @click="submit"></u-button>
			</view>
			<view class="btn1" v-else>
				<u-button type="primary" shape="circle" text="确定" @click="submit"></u-button>
			</view>
		</view>
		<u-picker :show="pickerState" ref="uPicker" keyName="name" :columns="arrList" @confirm="confirm1"
			@cancel="pickerState = false" @change="changeHandler"></u-picker>
	</view>
</template>

<script>
	import {
		addAddress,
		getAddressDetail,
		areasAll,
		provinces,
		cities,
		districts,
		changeAddresses
	} from '@/js/request/api.js'
	import {
		completions
	} from "@/js/request/api1.js"
	export default {
		data() {
			return {
				state: 0,
				info: {
					id: '',
					name: "",
					phone: "",
					province: "",
					city: "",
					district: "",
					detailAddress: "",
					postcode: "",
					isDefault: 0
				},
				text: '',
				provincesList: [],
				cityList: [],
				districtsList: [],
				arrList: [],
				texts: '',
				icons: [{
						name: "locate",
						text: "定位",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/locate.png"
					},
					{
						name: "selected",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/selected.png"
					},
					{
						name: "isSelected",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/isSelected.png"
					},
				],
				pickerState: false,
				btnState: false,
			}
		},
		onLoad(option) {
			if (option.id != undefined) {
				this.info.id = option.id
				this.getAddressDetail()
			}
			if (option.state != undefined) {
				this.state = option.state
			}
			this.provinces()
		},
		methods: {
			getAddressDetail() {
				let data = {
					id: this.info.id
				}
				getAddressDetail(data).then(res => {
					this.info = res.data
					this.text = this.info.province + '' + this.info.city + '' + this.info.district
				}).catch(err => {
					console.log(err);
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
			changeDefault() {
				if (this.info.isDefault == 0) {
					this.info.isDefault = 1
				} else {
					this.info.isDefault = 0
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
				console.log(e);
				this.info.province = e.value[0].name
				this.info.city = e.value[1].name
				this.info.district = e.value[2].name
				this.text = e.value[0].name + "" + e.value[1].name + "" + e.value[2].name
				if (e.value[1].name == undefined) {
					this.$msg('请先选择市区')
				}
				this.pickerState = false
				this.btnState = true
			},
			check() {
				if (this.info.name != '' && this.info.phone != '' && this.info.province != '' && this.info.city != '' &&
					this
					.info.district != '' && this.info.detailAddress != '' && this.info.postcode != '') {
					this.btnState = true
				} else {
					this.btnState = false
				}
			},
			fillInfo() {
				uni.showToast({
					title: "识别中请稍等",
					icon: 'loading',
					duration: 4000
				})
				let data = {
					model: "bot-20250605010335-887p5",
					stream: false,
					messages: [{
							role: "system",
							content: "You are a helpful assistant."
						},
						{
							role: "user",
							content: this.texts
						}
					]
				}
				completions(data).then(res => {
					let date = JSON.parse(res.choices[0].message.content)
					if (date.success) {
						uni.hideToast()
						this.info.name = date.data.name
						this.info.phone = date.data.phone
						this.info.province = date.data.province
						this.info.city = date.data.city
						this.info.postcode = date.data.postal_code
						this.info.district = date.data.district
						this.info.detailAddress = date.data.full_address
						this.text = this.info.province + '' + this.info.city + '' + this.info.district
						this.btnState = true
						this.$msg('地址解析成功')
					} else {
						this.$msg(date.message)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			checkPhone() {
				let phoneRegex = /^1[3-9]\d{9}$/;
				if (!phoneRegex.test(this.info.phone)) {
					uni.showToast({
						title: '请输入有效的手机号',
						icon: 'none'
					});
				}
			},
			submit() {
				if (this.info.name == '') {
					this.$msg('请先填写收货人')
					return
				}
				if (this.info.phone == '') {
					this.$msg('请先填写手机号')
					return
				} else {
					let phoneRegex = /^1[3-9]\d{9}$/;
					if (!phoneRegex.test(this.info.phone)) {
						this.$msg('手机号格式有误，请重新输入')
						return
					}
				}
				if (this.info.province == '') {
					this.$msg('请先选择省市区')
					return
				}
				if (this.info.detailAddress == '') {
					this.$msg('请先填写详细地址')
					return
				}
				if (this.state == 0) {
					if (this.info.id == '') {
						delete this.info.id
						addAddress(this.info).then(res => {
							if (res.code == 200) {
								setTimeout(() => {
									uni.navigateBack({
										delta: 1
									})
								}, 2000)
							}
							this.$msg(res.message)
						}).catch(err => {
							console.log(err);
						})
					}else {
						this.changeAddresses()
					}
				} else if (this.state == 2) {
					this.changeAddresses()
				}
			},
			changeAddresses() {
				changeAddresses(this.info).then(res => {
					if (res.code == 200) {
						setTimeout(() => {
							uni.navigateBack({
								delta: 1
							})
						}, 2000)
					}
					this.$msg(res.message)
				}).catch(err => {
					console.log(err);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		::v-deep .u-input__content__field-wrapper__field {
			color: #FFFFFFCC !important;
		}

		.header {
			height: 240rpx;
			margin-bottom: 60rpx;
			position: relative;

			::v-deep .u-textarea {
				padding: 30rpx 20rpx !important;
				box-sizing: border-box;
				background-color: #19191a !important;
				border-radius: 30rpx !important;
				border: 1px solid #FFFFFF59 !important;
			}

			::v-deep .u-textarea__field {
				font-size: 26rpx !important;
				color: #FFFFFF66 !important;
			}

			::v-deep .u-button {
				width: 170rpx !important;
				height: 50rpx !important;
				font-size: 26rpx !important;
				background-color: #21344d !important;
				border: 1px solid #066EFC !important;
				color: #066EFC !important;
				position: absolute;
				bottom: 20rpx;
				right: 20rpx;
				z-index: 1000;
			}
			::v-deep .u-button__text {
				font-size: 24rpx !important;
			}
		}

		.nav {
			padding: 30rpx;
			box-sizing: border-box;
			border-radius: 30rpx;
			border: 1px solid #FFFFFF59;

			.infos {
				margin-bottom: 200rpx;

				.detail {
					display: flex;
					align-items: center;
					padding: 30rpx 0;
					border-bottom: 1px solid #302f3a;

					.text {
						font-size: 26rpx;
						margin-right: 30rpx;
					}

					::v-deep .u-input {
						font-size: 26rpx !important;
						color: #FFFFFF66 !important;
						background-color: #0a0821 !important;
					}
				}

				.detail1 {
					.right {
						display: flex;
						align-items: center;
						justify-content: center;
						flex-direction: column;
						padding-left: 30rpx;
						border-left: 1px solid #302f3a;

						.img {
							width: 27rpx;
							height: 30rpx;
						}

						.title {
							font-size: 18rpx;
							color: #FFFFFF66;
						}
					}
				}

				.detail2 {
					::v-deep .u-input {
						font-size: 26rpx !important;
						color: #FFF !important;
					}
				}
			}

			.nav_footer {
				display: flex;
				align-items: center;
				justify-content: space-between;

				.text {
					font-size: 22rpx;
					color: #FFFFFFCC;
				}

				.img {
					width: 20rpx;
					height: 20rpx;
					margin-right: 10rpx;
				}

				.left {
					display: flex;
					align-items: center;

				}
			}
		}

		.footer {
			width: calc(100% - 60rpx);
			position: absolute;
			bottom: 50rpx;
			left: 30rpx;

			::v-deep .u-button {
				height: 100rpx !important;

				::v-deep .u-button__text {
					font-size: 42rpx !important;
				}
			}

			.btn {
				::v-deep .u-button {
					border: 1px solid #56546f;
					background-color: #56546f !important;

					::v-deep .u-button__text {
						color: #9998a6 !important;
					}
				}
			}
		}
	}
</style>