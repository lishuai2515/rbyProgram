<template>
	<view class="content">
		<!-- <tricolor class="tricolor" v-if="tricolorState"></tricolor> -->
		<view class="header" v-if="robotInfoState">
			<image class="head_bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/fuzzyGlass1.png" mode="">
			</image>
			<view class="header_head">
				<view class="edit" @click="jumpToEdit">
					<u-icon size="12" name="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/edit.png"
						color="#FFF"></u-icon>
					<view class="txt">
						编辑
					</view>
				</view>

				<view class="head_left">
					<view class="image">
						<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/rby_Img.png"
							mode=""></image>
					</view>
					<view class="robotCreateTime">
						<view class="times">
							<view class="text">
								领养日期
							</view>
							<view class="text">
								{{robotCreateTime1}}
							</view>
						</view>
					</view>
				</view>
				<view class="head_right">
					<view class="orderNumber">
						<view class="head" @click="openOrderNumList">
							<view class="num">
								RBY-{{orderList[orderIndex].orderNumber}}
							</view>
							<u-icon name="play-left-fill" size="12" color="#0F2250"></u-icon>
						</view>
						<view class="orderNumberList" v-if="orderListState">
							<view class="orderNumber_item" @click="chooseOrder(index)" v-for="(item,index) in orderList"
								:key="index">
								RBY-{{orderList[index].orderNumber}}
							</view>

						</view>
					</view>
					<view class="names">
						<view class="name">
							{{info.officialName}}
						</view>
						<view class="nam">
							({{info.petName}})
						</view>
						<u-icon @click="bofang" name="volume-fill" color="#0F2250"></u-icon>
					</view>
				</view>
			</view>
			<view class="header_bottom">
				<view class="info">
					<view class="text">
						{{info.robotBirthday}}
					</view>
					<view class="constellation">
						{{info.robotConstellation}}
					</view>
				</view>
				<view class="info">
					<view class="texts" v-for="(item,index) in info.robotCharacter1" :key="index">
						<view class="text">
							{{item}}
						</view>
						<view class="shu"></view>
					</view>
					<view class="text">
						{{info.specifyName}}
					</view>
				</view>
			</view>
		</view>
		<view class="header1" v-else>
			<image class="head_bg" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/fuzzyGlass.png" mode="">
			</image>
			<view class="header_head">
				<view class="orderNumber">
					<view class="head">
						<view class="num" @click="openOrderNumList">
							RBY-{{orderList[orderIndex].orderNumber}}
						</view>
						<u-icon name="play-left-fill" size="12" color="#0F2250"></u-icon>
					</view>
					<view class="orderNumberList" v-if="orderListState">
						<view class="orderNumber_item" @click="chooseOrder(index)" v-for="(item,index) in orderList"
							:key="index">
							RBY-{{orderList[index].orderNumber}}
						</view>

					</view>
				</view>
				<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/rbyPge_img.png"
					mode="widthFix"></image>
			</view>
			<view class="header_bottom">
				<view class="text">
					你还没有领养小二白哦~
				</view>
				<view class="text1">
					点击立即领养，解锁更多有趣功能吧~
				</view>
				<view class="btn">
					<u-button color="#d6e2ff" @click="jumpToHistory" type="primary" shape="circle"
						text="立即领养"></u-button>
				</view>
			</view>
		</view>
		<view class="nav" v-if="robotInfoState">
			<view class="nav_head">
				<view class="tags">
					<view class="tags_ite" @click="jumpToRbyMoments">
						<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/subtract.png"
							mode=""></image>
						<view class="text">
							二白朋友圈
						</view>
					</view>
					<view class="tags_ite" @click="jumpToShare">
						<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/edit1.png" mode="">
						</image>
						<view class="text">
							分享二白
						</view>
					</view>
				</view>
			</view>
			<view class="nav_navs" v-if="isOpen">
				<view class="titles">
					成长训练：教小二白做人
				</view>
				<view class="nav_navs_head">
					<view class="stage" :class="stageList[stageIndex].currentState == 1?'stage1':''"
						@click="show = true">
						<view class="text">
							{{stageList[stageIndex].stage}}
						</view>
						<image class="icon" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/arrow_right.png"
							mode=""></image>
					</view>
					<view class="state">
						<image v-if="stageList[stageIndex].currentState == 0" class="img"
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/taskState.png" mode=""></image>
						<image v-if="stageList[stageIndex].currentState == 1" class="img"
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/taskState1.png" mode=""></image>
						<image v-if="stageList[stageIndex].currentState == 2" class="img"
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/taskState2.png" mode=""></image>
					</view>
				</view>
				<view class="nav_list">
					<view class="list_item" @click="jumpToConversation(item,index)"
						v-for="(item,index) in stageList[stageIndex].list" :key="index">
						<view class="left">
							<view class="line" :class="item.isComplete == 1?'line1':item.isComplete == 2?'line2':''">
							</view>
							<view class="texts">
								<view class="num">
									{{index+1}}
								</view>
								<view class="text">
									{{item.subjectName}}
								</view>
							</view>
						</view>
						<view class="state">
							<image v-if="item.isComplete == 0" class="img"
								src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/listState.png" mode=""></image>
							<image v-if="item.isComplete == 1" class="img"
								src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/listState1.png" mode="">
							</image>
							<image v-if="item.isComplete == 2" class="img"
								src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/listState2.png" mode="">
							</image>
						</view>
					</view>
				</view>
			</view>
			<view class="nav_navs1" @click="openState==0?show2 = true:''" v-if="!isOpen">
				<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/isOpen.png" mode=""></image>
				<view class="texts" v-if="openState == 0">
					<view class="text">
						二白成长训练升级中
					</view>
					<view class="text">
						敬请期待
					</view>
				</view>
				<view class="texts" v-if="openState == 1">
					<view class="text">
						您的二白正在构建中，
					</view>
					<view class="text">
						稍等一会儿再来看看吧～
					</view>
				</view>
			</view>
		</view>
		<view class="nav1" v-else>
			<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/rbyPageNav_bg.png" mode="">
			</image>
		</view>
		<div class="login" v-if="phoneState == 0">
			<u-button @getphonenumber="getPhone" open-type="getPhoneNumber"></u-button>
		</div>
		<view class="login" v-if="phoneState==1&&login_btn">
			<u-button @click="login"></u-button>
		</view>
		<u-picker :show="show" :columns="columns" :immediateChange="true" @cancel="show = false"
			@confirm="pickerConfirm"></u-picker>
		<u-popup :show="show1" mode="center" :safeAreaInsetBottom="false" round="20" @close="show1 = false">
			<view class="show">
				<image class="rby_img"
					:src="'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/show_bg.png?time='+timestamp" mode="">
				</image>
				<view class="show_nav">
					<view class="show_title">
						二白朋友圈
					</view>
					<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/show_img.png" mode="">
					</image>
					<view class="text">
						您还没开启成长任务
					</view>
					<view class="text">
						完成第四天任务后
					</view>
					<view class="text">
						就可以看到二白朋友圈啦~
					</view>
					<view class="btn">
						<u-button @click="show1 = false" type="primary" shape="circle" text="我知道啦"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show2" mode="center" :safeAreaInsetBottom="false" round="20" @close="show = false">
			<view class="show1">
				<view class="show_nav">
					<view class="show_nav_head">
						<view class="show_title">
							训练升级中
						</view>
						</image>
						<view class="text">
							主人别着急，我的训练正在升级中，很快就会回来哒～
						</view>
					</view>
					<view class="btn">
						<u-button color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" @click="show2 = false"
							type="primary" shape="circle" text="我知道啦"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<footTabbar :navgatState="navgatState" @tabClick="tabClick"></footTabbar>
	</view>
</template>

<script>
	import {
		getRobotInfo,
		getRobotIdByRobotNo,
		getStageSubject,
		userOrders,
		getDialogueInfo,
		getAdoptPoster,
		generateAudio,
		checkTrainStatus,
		wechat,
		douyin,
		getUserData
	} from "@/js/request/api.js"
	import tricolor from "@/components/tricolor/index.vue"
	import footTabbar from "../components/tabbar.vue"
	export default {
		components: {
			footTabbar,
			tricolor
		},
		data() {
			return {
				robotId: '',
				info: {
					robotCharacter1: [],
					officialName: "",
					petName: ""

				},
				columns: [],
				orderList: [{
					orderNumber: "",
				}],
				orderIndex: 0,
				stageList: [{
						stage: '第一阶段：叽哩咕噜学说话',
						list: []
					},
					{
						stage: '第二阶段：搞懂人类的生活',
						list: []
					},
					{
						stage: '第三阶段：搞懂人类情绪',
						list: []
					},
					{
						stage: '第四阶段：搞懂人类关系',
						list: []
					},
					{
						stage: '第五阶段：搞懂自我价值',
						list: []
					}
				],
				robotCreateTime1: "",
				stageIndex: 0,
				navgatState: 1,
				visitsCount: 0,
				show: false,
				show1: false,
				show2: false,
				nowDay: 1,
				completeList: [],
				orderListState: false,
				robotInfoState: false,
				tricolorState: false,
				audioContext: null,
				isOpen: true,
				openState: 0,
				phoneState: 2,
				phoneCode: "",
				login_btn: false,
			}
		},
		onLoad() {
			// if (uni.getStorageSync('phone') == '') {
			// 	this.phoneState = 0
			// }
			this.init()
			this.audioContext = uni.createInnerAudioContext();
		},
		onShow() {
			var visitsCount = this.visitsCount;
			if (visitsCount > 0) {
				this.init();
			}
			this.visitsCount = visitsCount + 1;
		},
		onUnload() {
			if (this.audioContext) {
				this.audioContext.destroy();
			}
		},
		methods: {
			init() {
				// this.getStageSubject()
				this.columns = []
				this.userOrders()
			},
			userOrders() {
				let data = {
					userId: uni.getStorageSync('userId')
				}
				userOrders(data).then(res => {
					const arr = res.data.filter(order => order.orderNumber != null && order.giftStatus != 2);
					if (arr.length == 0) {
						uni.redirectTo({
							url: '/packageUser/pages/product/product?id=3'
						})
					} else {
						this.orderList = arr
						for (var i = 0; i < this.orderList.length; i++) {
							if (this.orderList[i].adoptStatus == 1) {
								this.orderIndex = i
							}
						}
						if (this.orderList[this.orderIndex].adoptStatus == 1) {
							this.robotInfoState = true
							this.getRobotIdByRobotNo()
							this.getAdoptPoster()
							uni.setStorageSync('userOrderNumber', this.orderList[this.orderIndex].orderNumber)
							let num = Number(this.orderList[this.orderIndex].orderNumber)
							if (num > 1000 && num < 2000) {
								this.isOpen = false
								this.openState = 0
							} else {
								this.isOpen = true
							}
						} else {
							this.robotInfoState = false

						}
					}
				}).catch(err => {
					console.log(err);
				})
			},
			getAdoptPoster() {
				let data = {
					orderNumber: String(this.orderList[this.orderIndex].orderNumber)
				}
				getAdoptPoster(data).then(res => {
					if (res.code == 200) {
						uni.setStorageSync('colors', res.data.robotColour.split(','))
						this.tricolorState = true
					}
				}).catch(err => {
					console.log(err);
				})
			},
			getStageSubject() {
				let data = {
					orderNumber: String(this.orderList[this.orderIndex].orderNumber)
				}
				getStageSubject(data).then(res => {
					this.columns = []
					this.stageList = [{
							stage: '第一阶段：叽哩咕噜学说话',
							list: []
						},
						{
							stage: '第二阶段：搞懂人类的生活',
							list: []
						},
						{
							stage: '第三阶段：搞懂人类情绪',
							list: []
						},
						{
							stage: '第四阶段：搞懂人类关系',
							list: []
						},
						{
							stage: '第五阶段：搞懂自我价值',
							list: []
						}
					]
					if (res.code == 200) {
						let newArr = res.data
						for (var i = 0; i < newArr.length; i++) {
							newArr[i].isComplete = 2
						}
						const groupedArray = Object.values(
							newArr.reduce((acc, item) => {
								const stage = item.stage;
								if (!acc[stage]) {
									acc[stage] = [];
								}
								acc[stage].push(item);
								return acc;
							}, {})
						);
						let arr = groupedArray
						this.stageList[0].list = arr[0]
						this.stageList[0].currentState = 0
						this.stageList[0].stage = arr[0][0].stage + ":" + arr[0][0].stageName
						this.stageList[1].list = arr[1]
						this.stageList[1].currentState = 0
						this.stageList[1].stage = arr[1][0].stage + ":" + arr[1][0].stageName
						this.stageList[2].list = arr[2]
						this.stageList[2].currentState = 0
						this.stageList[2].stage = arr[2][0].stage + ":" + arr[2][0].stageName
						this.stageList[3].list = arr[3]
						this.stageList[3].currentState = 0
						this.stageList[3].stage = arr[3][0].stage + ":" + arr[3][0].stageName
						this.stageList[4].list = arr[4]
						this.stageList[4].currentState = 0
						this.stageList[4].stage = arr[4][0].stage + ":" + arr[4][0].stageName
						let colList = []
						for (var i = 0; i < this.stageList.length; i++) {
							colList.push(this.stageList[i].stage)
						}
						this.columns.push(colList)
						this.getDialogueInfo()
					} else {
						this.isOpen = false
						this.robotInfoState = true
						if (res.message == '训练暂未开放') {
							this.openState = 0
						} else {
							this.openState = 1
						}
					}
				}).catch(err => {
					console.log(err);
				})
			},
			getDialogueInfo() {
				let data = {
					orderNumber: this.orderList[this.orderIndex].orderNumber,
					robotId: this.robotId
				}
				getDialogueInfo(data).then(res => {
					if (res.code == 200) {
						if (res.data.length != 0) {
							this.completeList = []
							let arr = []
							for (var i = 0; i < res.data.length; i++) {
								arr.push(Number(res.data[i].dialogueDay))
							}
							this.completeList = arr
							if (arr.length != 0) {
								this.nowDay = Number(arr[arr.length - 1]) + 1
							}
							// 3. 遍历 arr，检查 stageStatus 并更新 currentState
							this.stageList.forEach((group, index) => {
								const hasStageStatusTrue = group.list.some(item => item.stageStatus ===
									true);
								if (hasStageStatusTrue) {
									group.currentState = 1;
									if (group.currentState == 1) {
										this.stageIndex = index
									}
								}

								// 4. 检查 stageStatus 为 true 但 isComplete 为 2 的情况
								group.list.forEach(item => {
									if (item.stageStatus === true && item.isComplete === 2) {
										item.isComplete = 1;
									}
								});
							});
							this.stageList.forEach(group => {
								group.list.forEach(item => {
									if (arr.includes(parseInt(item.id))) {
										item.isComplete = 0;
									}
								});

								// 2. 检查当前 group 的 list 是否所有 isComplete 都为 0
								const allCompleteZero = group.list.every(item => item.isComplete === 0);
								if (allCompleteZero) {
									group.currentState = 2;
								}
							});
						} else {
							for (var i = 0; i < this.stageList.length; i++) {
								this.stageList[i].currentState = 0
								for (var a = 0; a < this.stageList[i].list.length; a++) {
									this.stageList[i].list[a].isComplete = 2
								}
							}
							this.stageList[0].currentState = 1
							this.stageList[0].list[0].isComplete = 1
						}
						console.log(this.stageList);
					}
				}).catch(err => {
					console.log(err);
				})
			},
			getRobotIdByRobotNo() {
				let data = {
					robotNumber: this.orderList[this.orderIndex].orderNumber
				}
				getRobotIdByRobotNo(data).then(res => {
					if (res.code == 200) {
						this.robotId = res.data
						this.getRobotInfo()
						this.getStageSubject()
						uni.setStorageSync('userRobotId', this.robotId)
					} else {
						uni.redirectTo({
							url: '/pages/tabbar/homePage'
						})
					}
				}).catch(err => {
					console.log(err);
				})
			},
			getRobotInfo(id) {
				let data = {
					robotId: this.robotId
				}
				getRobotInfo(data).then(res => {
					if (res.code == 200) {
						this.info = res.data
						this.robotCreateTime1 = res.data.robotCreateTime.split(' ')[0]
						this.info.robotCharacter1 = this.info.robotCharacter.split(",")
						uni.setStorageSync('defaultCatchphrase', res.data.defaultCatchphrase)
						this.getYinpin()

						uni.setStorageSync('userOfficialName', this.info.officialName)
						uni.setStorageSync('userPetName', this.info.petName)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			pickerConfirm(e) {
				if (this.stageList[e.indexs[0]].currentState == 0) {
					this.$msg("主人，此阶段还没开放，耐心一点")
					return
				} else {
					this.stageIndex = e.indexs[0]
					// this.getDialogueInfo()
					this.show = false
				}
			},
			openOrderNumList() {
				uni.removeStorageSync('myTimestamp');
				uni.removeStorageSync('day')
				uni.removeStorageSync('historyProcess')
				if (this.orderListState == false) {
					if (this.orderList.length >= 2) {
						this.orderListState = true
					}
				} else {
					this.orderListState = false
				}
			},
			chooseOrder(e) {
				this.orderIndex = e
				if (this.orderList[e].adoptStatus == 1) {
					let num = Number(this.orderList[this.orderIndex].orderNumber)
					if (num > 1000 && num < 2000) {
						this.isOpen = false
						this.openState = 0
						this.orderListState = false
						this.getRobotIdByRobotNo()
					} else {
						this.isOpen = true
						uni.setStorageSync('userOrderNumber', this.orderList[this.orderIndex].orderNumber)
						this.robotInfoState = true
						this.getRobotIdByRobotNo()
						this.getAdoptPoster()
						this.getStageSubject()
					}

				} else {
					this.robotInfoState = false
				}
				this.orderListState = false
			},
			getYinpin() {
				var that = this
				this.audioContext.seek(0)
				let data = {
					informant: 1,
					orderNumber: this.orderList[this.orderIndex].orderNumber,
					textContent: this.info.defaultCatchphrase,
				}
				generateAudio(data).then(res => {
					this.audioContext.src = res.data[0].audioLink
				}).catch(err => {
					console.log(err);
				})

			},
			getPhone(datas) {
				if (datas.detail.errMsg == "getPhoneNumber:ok") {
					this.phoneState = 1
					this.phoneCode = datas.detail.code
					this.login_btn = true
					uni.removeStorageSync('isTourist')
				} else {
					this.$msg('请先授权手机号')
				}
			},
			login(e) {
				let that = this;
				uni.getUserProfile({
					desc: '用于完善用户资料',
					lang: 'zh_CN',
					success: (res) => {
						uni.login({
							success(codeData) {
								let date = {
									code: codeData.code,
									encryptedData: res.encryptedData,
									iv: res.iv,
								}
								if (uni.getStorageSync('platform') == 'wx') {
									that.wxLogin(date, e)
								} else {
									that.dyLogin(date, e)
								}
							}
						})
					}
				});
			},
			wxLogin(datas) {
				let data = {
					code: datas.code,
					encryptedData: datas.encryptedData,
					iv: datas.iv,
					phoneCode: this.phoneCode
				}
				if (this.phoneCode != '') {
					data.phoneCode = this.phoneCode
				}
				wechat(data).then((res) => {
					if (res.code == 200) {
						this.$msg('授权成功')
						this.phoneState = 2
						this.getUserData()
					} else {
						this.$msg("授权失败")
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			dyLogin(datas) {
				let data = {
					code: datas.code,
				}
				douyin(data).then((res) => {
					if (res.code == 200) {
						this.$msg('授权成功')
						this.phoneState = 2
						this.getUserData()
					} else {
						this.$msg("授权失败")
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			getUserData() {
				let data = {
					page: 1,
					size: 100
				}
				getUserData(data).then((res) => {
					if (res.code == 200) {
						uni.setStorageSync('phone', res.data.userInfo.mobile)
					}
				}).catch((err) => {
					console.error('失败', err);
				});
			},
			bofang() {
				this.audioContext.play()
			},
			jumpToHistory() {
				uni.navigateTo({
					url: `/packageUser/pages/adopt/history?orderNumber=${this.orderList[this.orderIndex].orderNumber}&state=0`
				})
			},
			jumpToEdit() {
				uni.navigateTo({
					url: `/packageUser/pages/task/rbyInfoEdit?robotId=${this.robotId}`
				})
			},
			jumpToRbyMoments() {
				if (!this.isOpen) {
					if (this.openState == 0) {
						this.show2 = true
					} else {
						this.show1 = true
					}
					return
				}
				let count = 0;
				// 遍历数组中的每个group
				this.stageList.forEach(group => {
					// 遍历当前group的list数组
					group.list.forEach(item => {
						// 检查isComplete是否为0
						if (item.isComplete === 0) {
							count++;
						}
					});
				});
				if (count < 4) {
					this.show1 = true
				} else {
					uni.navigateTo({
						url: `/packageUser/pages/task/rbyMoments?state=0`
					})
				}
			},
			jumpToShare() {
				uni.navigateTo({
					url: `/packageUser/pages/adopt/share?orderNumber=${this.orderList[this.orderIndex].orderNumber}&orderId=${this.orderList[this.orderIndex].id}&state=1`
				})
			},
			jumpToConversation(data, index) {
				let date = {
					dialogueDay: data.id,
					orderNumber: this.orderList[this.orderIndex].orderNumber,
					robotId: this.robotId
				}
				checkTrainStatus(date).then(res => {
					if (res.code == 200 && res.success) {
						if (data.isComplete != 0) {
							uni.navigateTo({
								url: `/packageUser/pages/task/conversation?orderNumber=${this.orderList[this.orderIndex].orderNumber}&workId=${data.popUpPreview}&robotId=${this.robotId}&stage=${data.stage}&subjectName=${data.subjectName}&stageName=${data.stageName}&day=${data.id}&officialName=${this.info.officialName}&petName=${this.info.petName}&state=0`
							})
						} else if (data.isComplete == 0) {
							uni.navigateTo({
								url: `/packageUser/pages/task/conversation?orderNumber=${this.orderList[this.orderIndex].orderNumber}&workId=${data.popUpPreview}&robotId=${this.robotId}&stage=${data.stage}&subjectName=${data.subjectName}&stageName=${data.stageName}&day=${data.id}&officialName=${this.info.officialName}&petName=${this.info.petName}&state=1`
							})
						}
					} else {
						this.$msg(res.message)
						return
					}
				}).catch(err => {
					console.log(err);
				})

			},
			tabClick(data) {
				this.navgatState = data
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		overflow-x: hidden;
		padding-top: 200rpx;
		position: relative;

		.tricolor {
			position: absolute;
			top: 430rpx;
			right: -330rpx;
			z-index: -1;
		}

		.header {
			width: 100%;
			border-radius: 20rpx;
			background-color: #d2dfff;
			position: relative;

			padding: 10rpx;
			box-sizing: border-box;

			.head_bg {
				width: 500rpx;
				height: 70rpx;
				position: absolute;
				top: -30rpx;
				right: 0rpx;
			}

			.header_head {
				display: flex;
				align-items: center;
				margin-bottom: 50rpx;
				padding: 0 30rpx;
				position: relative;

				.edit {
					display: flex;
					align-items: center;
					position: absolute;
					top: 10rpx;
					right: 40rpx;

					.txt {
						font-size: 24rpx;
						color: #657090;
						margin-left: 10rpx;
					}
				}

				.head_left {
					position: relative;

					.image {
						width: 216rpx;
						height: 216rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						background-color: #d2dfff;
						border-radius: 100rpx;
						margin-top: -60rpx;

						.img {
							width: 210rpx;
							height: 210rpx;
						}
					}

					.robotCreateTime {
						width: 90rpx;
						height: 90rpx;
						background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/adopt_time.png');
						background-repeat: no-repeat;
						background-size: 100% 100%;
						display: flex;
						align-items: center;
						justify-content: center;
						position: absolute;
						top: 80rpx;
						left: -20rpx;
						transform: rotate(-20deg);

						.times {
							display: flex;
							align-items: center;
							justify-content: center;
							flex-direction: column;

							.text {
								font-size: 12rpx;
								color: #4986DC;
							}
						}
					}
				}

				.head_right {
					margin-left: 20rpx;

					.orderNumber {
						width: 160rpx;
						height: 40rpx;
						box-sizing: border-box;

						margin-bottom: 30rpx;
						position: relative;

						.head {
							width: 100%;
							height: 40rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							border-radius: 20rpx;
							background: linear-gradient(90deg, #FFECC2 0%, #FFCE55 100%);
							position: absolute;
							top: 0;
							left: 0;
							z-index: 10;

							.num {
								font-size: 22rpx;
								color: #0F2250;
							}
						}

						.orderNumberList {
							width: 160rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							flex-direction: column;
							position: absolute;
							top: 0;
							left: 0;
							z-index: 9;
							background-color: #FFF;
							border-radius: 20rpx;
							padding-top: 40rpx;

							.orderNumber_item {
								color: #000;
								font-size: 22rpx;
								margin: 5rpx 0;
							}
						}
					}

					.names {
						display: flex;
						align-items: center;
						justify-content: flex-end;
						color: #0F2250;
						font-weight: bold;

						.name {
							font-size: 40rpx;
						}

						.nam {
							font-size: 30rpx;
							margin: 0 10rpx;
						}
					}
				}
			}

			.header_bottom {
				padding: 30rpx;
				background: linear-gradient(0deg, #657190 0%, #525F81 100%);
				border-bottom-left-radius: 20rpx;
				border-bottom-right-radius: 20rpx;

				.info {
					display: flex;
					align-items: center;
					margin-bottom: 10rpx;

					.text {
						font-size: 24rpx;
						color: #FFF;
					}

					.texts {
						display: flex;
						align-items: center;
						justify-content: center;

						.shu {
							width: 1rpx;
							height: 22rpx;
							background-color: #FFFFFF66;
							margin: 0 10rpx;
						}
					}

					.constellation {
						font-size: 24rpx;
						color: #5D698A;
						padding: 5rpx 10rpx;
						margin-left: 10rpx;
						border-radius: 10rpx;
						background-color: #B1C6FFB2;
					}
				}

			}
		}

		.header1 {
			width: 100%;
			padding: 10rpx;
			background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/rbyPageHead_bg.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
			position: relative;

			.head_bg {
				width: 500rpx;
				height: 40rpx;
				position: absolute;
				top: 2rpx;
				left: 0rpx;
			}

			.header_head {
				width: calc(100% - 20rpx);
				padding: 40rpx 0;
				padding-top: 70rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				position: relative;

				.img {
					width: 280rpx;
				}

				.orderNumber {
					width: 160rpx;
					height: 40rpx;
					box-sizing: border-box;

					position: absolute;
					top: 10rpx;
					right: 30rpx;

					.head {
						width: 100%;
						height: 40rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						border-radius: 20rpx;
						background: linear-gradient(90deg, #FFECC2 0%, #FFCE55 100%);
						position: absolute;
						top: 0;
						left: 0;
						z-index: 10;

						.num {
							font-size: 22rpx;
							color: #0F2250;
						}
					}

					.orderNumberList {
						width: 160rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-direction: column;
						position: absolute;
						top: 0;
						left: 0;
						z-index: 9;
						background-color: #FFF;
						border-radius: 20rpx;
						padding-top: 40rpx;

						.orderNumber_item {
							width: 100%;
							text-align: center;
							color: #000;
							font-size: 22rpx;
							margin: 5rpx 0;
						}
					}
				}

			}

			.header_bottom {
				padding: 30rpx;
				background: linear-gradient(0deg, #657190 0%, #525F81 100%);
				border-bottom-left-radius: 20rpx;
				border-bottom-right-radius: 20rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				font-size: 28rpx;

				.text {
					font-weight: 700;
				}

				.text1 {
					font-weight: 300;
					margin-top: 10rpx;
					margin-bottom: 30rpx;
				}

				.btn {
					width: calc(100% - 80rpx);
					padding: 0 70rpx;

					::v-deep .u-button__text {
						color: #000 !important;
					}
				}
			}

		}

		.nav {
			.nav_head {
				.tags {
					display: grid;
					grid-column-gap: 20rpx;
					grid-template-columns: repeat(2, 1fr);
					flex: 1;

					.tags_ite {
						display: flex;
						align-items: center;
						justify-content: center;
						flex-direction: column;
						border: 0.91px solid #FFFFFF33;
						padding: 40rpx 0;
						border-radius: 30rpx;
						margin-top: 40rpx;
						margin-bottom: 60rpx;
						background: linear-gradient(180deg, #242631 0%, #2B2D3A 100%);

						.img {
							width: 40rpx;
							height: 40rpx;
							margin-bottom: 20rpx;
						}

						.text {
							display: flex;
							align-items: center;
							justify-content: center;
							font-size: 24rpx;
						}
					}
				}
			}

			.nav_navs {
				padding: 50rpx 40rpx;
				border-radius: 20rpx;
				border: 1rpx solid #FFFFFF33;
				background: linear-gradient(180deg, #242631 0%, rgba(43, 45, 58, 0.7) 100%);
				margin-top: 50rpx;
				margin-bottom: 170rpx;

				.titles {
					font-size: 40rpx;
					font-weight: bold;
					color: #FFFFFFE5;
					margin-bottom: 30rpx;
				}

				.nav_navs_head {
					display: flex;
					align-items: center;
					justify-content: space-between;

					.stage {
						display: flex;
						align-items: center;
						padding: 10rpx 40rpx;
						border-radius: 100rpx;
						border: 1rpx solid #FFFFFF;
						background-color: #363742;

						.text {
							font-size: 28rpx;
							color: #FFFFFFE5;
							margin-right: 10rpx;
						}

						.icon {
							width: 30rpx;
							height: 30rpx;
						}
					}

					.stage1 {
						border: 1rpx solid #4C99FF;
					}

					.state {
						.img {
							width: 110rpx;
							height: 50rpx;
						}
					}
				}

				.nav_list {
					margin-top: 40rpx;

					.list_item {
						display: flex;
						align-items: center;
						justify-content: space-between;
						padding-right: 30rpx;
						background: #00000033;
						margin-bottom: 30rpx;
						border-top-right-radius: 10rpx;
						border-bottom-right-radius: 10rpx;

						.left {
							width: calc(100% - 70rpx);
							height: 100rpx;
							display: flex;
							align-items: center;

							.line {
								width: 1rpx;
								height: 100%;
								background-color: #8AE8AA;
							}

							.line1 {
								background-color: #3fa0ff;
							}

							.line2 {
								background-color: #000;
							}

							.texts {
								width: 100%;
								display: flex;
								align-items: center;

								.num {
									width: 22rpx;
									height: 22rpx;
									line-height: 22rpx;
									border-radius: 100rpx;
									font-size: 18rpx;
									background-color: #FFFFFFE5;
									margin-left: 30rpx;
									margin-right: 10rpx;
									color: #000;
									text-align: center;
								}

								.text {
									width: calc(100% - 62rpx);
									font-size: 24rpx;
									color: #FFFFFFE5;
								}
							}
						}

						.state {
							.img {
								width: 30rpx;
								height: 30rpx;
							}
						}
					}
				}
			}

			.nav_navs1 {
				width: 100%;
				height: 890rpx;
				position: relative;

				.img {
					width: 100%;
					height: 100%;
				}

				.texts {
					width: 100%;
					position: absolute;
					top: 440rpx;

					.text {
						text-align: center;
					}
				}

			}
		}

		.nav1 {
			margin-top: 50rpx;
			margin-bottom: 100rpx;

			.img {
				width: 100%;
				height: 890rpx;
			}
		}

		.show {
			width: 550rpx;
			height: 560rpx;
			position: relative;

			.rby_img {
				width: 320rpx;
				height: 350rpx;
				position: absolute;
				top: -260rpx;
				left: calc(50% - 160rpx);
			}

			.show_title {
				color: #0F2250;
				font-size: 38rpx;
				font-weight: bold;
				text-align: center;
			}

			.show_nav {
				width: 550rpx;
				height: 560rpx;
				border-radius: 40rpx;
				background-color: #FFF;
				display: flex;
				align-items: center;
				flex-direction: column;
				padding: 40rpx;
				box-sizing: border-box;
				position: absolute;
				z-index: 100;
				top: 0rpx;
				left: 0;

				.img {
					width: 100rpx;
					height: 100rpx;
					margin: 40rpx 0;
				}

				.text {
					color: #0F2250E5;
					font-size: 28rpx;
					font-weight: 400;
				}

				.btn {
					width: 100%;
					margin-top: 40rpx;
				}


			}

		}

		.show1 {
			width: 550rpx;
			height: 580rpx;
			box-sizing: border-box;

			.show_title {
				width: 220rpx;
				color: #0F2250;
				font-size: 38rpx;
				font-weight: bold;
				padding-bottom: 10rpx;
				border-bottom: 1rpx solid #8c99b9;
				margin-bottom: 50rpx;
			}

			.show_nav {
				width: 550rpx;
				height: 100%;
				border-radius: 40rpx;
				background-color: #FFF;
				display: flex;
				justify-content: space-between;
				flex-direction: column;
				padding: 50rpx;
				box-sizing: border-box;
				position: absolute;
				z-index: 100;
				top: 0rpx;
				left: 0;

				.text {
					color: #0F2250E5;
					font-size: 28rpx;
					font-weight: 400;
				}

				.btn {
					width: 100%;
					margin-top: 40rpx;
				}
			}

		}

		.login {
			width: 100%;
			height: 100%;
			position: absolute;
			top: 0;
			left: 0;
			z-index: 99;

			::v-deep .u-button {
				width: 100% !important;
				height: 100% !important;
				background-color: #fff0 !important;
				border-color: #fff0 !important;
			}
		}
	}
</style>