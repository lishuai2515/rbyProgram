<template>
	<view class="content" :style="{'padding-buttom':bottomSafeHeight}">
		<image class="return" :style="{'top':buttonTop}" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png"
			mode="" @click="returnPage"></image>
		<view class="header">
			<video class="video" object-fit="fill" :muted="true" :show-progress="false" :controls="false"
				:autoplay="true" :loop="true"
				:src="'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/mp4/day'+day+'.mp4?time='+timestamp"></video>
			<!-- <u-parse :content="videoHtml" /> -->
			<!-- <tricolor class="tricolor" v-if="tricolorState"></tricolor> -->
		</view>
		<view class="nav" :style="{'height':navHeight}">
			<scroll-view class="scroll-view" scroll-y :scroll-into-view="scrollIntoId" :scroll-top="scrollTop"
				:scroll-with-animation="true" :style="{'height':navHeight1}" @scroll="handleScroll">
				<!-- <view class="tex" @click="fuzhi">
					{{errorText}}
				</view> -->
				<view class="list" v-for="(item,index) in list" :key="index">
					<view class="item"
						v-if="item.btnType == 5 &&(item.circleOfFriends == '123'||item.circleOfFriends == undefined)&&item.rby!= ''">
						<!-- <view class="times" v-if="item.times != 0&&item.timeState" @click="bofang(index)">
							<u-icon name="play-right-fill" color="#FFF" size="15"></u-icon>
							<view class="time">
								{{item.times}}
							</view>
						</view> -->
						<view class="question">
							{{item.rby}}
						</view>
					</view>
					<view class="item item1" v-if="item.btnType == 5&&item.user != ''">
						<view class="text">
							{{item.user}}
						</view>
					</view>
					<view class="item2" v-if="item.btnType == 8&&item.image != ''">
						<image class="img" :src="item.image" mode="widthFix">
						</image>
					</view>
					<view class="item item3" v-if="item.btnType == 2">
						<!-- <view class="times" v-if="item.times != 0&&item.timeState" @click="bofang(index)">
							<u-icon name="play-right-fill" color="#FFF" size="15"></u-icon>
							<view class="time">
								{{item.times}}
							</view>
						</view> -->
						<view class="question">
							{{item.rby}}
						</view>
						<view class="answer">
							<view class="answer_item" @click="chooseOption(index,ind)" v-for="(ite,ind) in item.option"
								:key="ind" :class="ite.isChecked?'answer_item1':''">
								<view class="left">
									{{ite.text}}
								</view>
								<view class="right" :class="ite.isChecked?'right1':''">
									<u-icon v-if="ite.isChecked" name="checkbox-mark" color="#FFF"></u-icon>
								</view>
							</view>
						</view>
					</view>
					<view class="item item4" v-if="item.btnType == 13&&momentState&&item.momentState">
						<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/rby_moments.png"
							mode=""></image>
						<view class="right">
							<view class="text">
								{{item.circleOfFriends}}
							</view>
							<view class="btn">
								<u-button type="primary" color="#4b4a6b" @click="jumpToRbyMoments" shape="circle"
									text="立即查看"></u-button>
							</view>
						</view>
					</view>
					<view class="item" v-if="item.btnType == 15">
						<view class="question">
							{{item.rby}}
						</view>
					</view>
				</view>
				<view id="bottom-anchor"></view>
			</scroll-view>
			<view class="nav_foot">
				<view class="footer" v-if="bottomType == 5&&!sendState">
					<!--  :adjustPosition="false"  @focus="inputFocus" @blur="inputBlur" :style="{'bottom':bottomSafeHeight1}"  -->
					<u--input :cursorSpacing="0" :disabled="disabled" border="none" @input="checkText"
						placeholder="发送消息给二白MINI" v-model="inputText"></u--input>
					<image class="img_right" @click="send"
						:src="'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/send.png?time='+timestamp" mode="">
					</image>
				</view>
				<view class="footer1" v-if="bottomType == 8&&!sendState">
					<u-button type="primary" @click="chooseavatar" shape="circle" icon="plus-circle-fill"
						text="点击上传图片"></u-button>
				</view>
				<view class="footer1" v-if="bottomType == 2&&!sendState">
					<u-button @click="chooseRequire" type="primary" shape="circle" text="确认选择"></u-button>
				</view>
				<view class="footer1" v-if="bottomType == 10&&previewState == 0">
					<u-button @click="clickPreview" type="primary" shape="circle" text="预告"></u-button>
				</view>
				<!-- <view class="footer1" v-if="bottomType == 10&&!returnState">
					<u-button @click="clickPreview" type="primary" shape="circle" text="明日预告"></u-button>
				</view> -->
				<view class="footer1" v-if="returnState">
					<u-button @click="returnPage" type="primary" shape="circle" text="回到二白主页"></u-button>
				</view>
			</view>
		</view>
		<view class="foot">
			以上内容由AI生成
		</view>
		<view class="loading-mask" v-if="loading">
			<view class="mask_nav">
				<view class="text">
					二白正在思考，请不要离开哦
				</view>
				<view class="dot-loading">
					<view class="dot dot1"></view>
					<view class="dot dot2"></view>
					<view class="dot dot3"></view>
				</view>
			</view>
		</view>
		<u-popup :show="show" mode="center" :safeAreaInsetBottom="false" round="20" @close="show = false">
			<view class="show">
				<view class="show_nav">
					<view class="show_nav_head">
						<view class="show_title">
							预告
						</view>
						<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/show_bg1.png"
							mode="">
						</image>
						<view class="text">
							{{previewText}}
						</view>
					</view>
					<view class="btn">
						<u-button @click="closeShow" type="primary" shape="circle" text="我知道啦"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show1" mode="center" :safeAreaInsetBottom="false" round="20">
			<view class="show1">
				<view class="show_nav">
					<view class="text">
						信号不好二白走丢啦，
					</view>
					<view class="text">
						回到二白主页重新开始吧
					</view>
					<view class="btn">
						<u-button @click="returnPage" type="primary" shape="circle" text="我知道啦"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show2" mode="center" :safeAreaInsetBottom="false" round="20">
			<view class="show2">
				<image class="rby_img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_show_bg.png"
					mode=""></image>
				<view class="show_nav">
					<view class="title">
						信息保存
					</view>
					<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_show_img.png"
						mode="">
					</image>
					<view class="texts" v-if="saveState == 0">
						<view class="text">
							主人不要走开~
						</view>
						<view class="text">
							训练记录正在保存中...
						</view>
					</view>
					<view class="texts" v-if="saveState == 1">
						<view class="text">
							哦豁，二白信号丢失了，
						</view>
						<view class="text">
							辛苦主人重新训练啦!
						</view>
					</view>
					<view class="texts" v-if="saveState == 2">
						<view class="text">
							保存成功!
						</view>
						<view class="text">
							今天主人教我的全部记住啦
						</view>
					</view>
				</view>
				<view class="show_bottom" v-if="saveState == 1">
					<view class="btn">
						<u-button @click="restart" type="primary" :plain="true"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="重新开始"></u-button>
					</view>
					<view class="btn1">
						<u-button @click="tryAgain" type="primary"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="再次提交"></u-button>
					</view>
				</view>
				<view class="show_bottom show_bottom1" v-if="saveState == 2">
					<view class="btn1">
						<u-button @click="iKnow" type="primary"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="知道啦"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show3" mode="center" :safeAreaInsetBottom="false" round="20">
			<view class="show3">
				<image class="rby_img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_show_bg.png"
					mode=""></image>
				<view class="show_nav">
					<view class="texts">
						<view class="text">
							主人 我正在认真思考你说的话，有
						</view>
						<view class="text">
							点卡卡了，请主人稍等一下~
						</view>
					</view>
					<view class="texts">
						<view class="text">
							(二白思考调用了大模型，请耐心
						</view>
						<view class="text">
							等等很快就好)
						</view>
					</view>
				</view>
				<view class="show_bottom">
					<view class="btn">
						<u-button @click="returnPage" type="primary" :plain="true"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="重新开始"></u-button>
					</view>
					<view class="btn1">
						<u-button @click="whait" type="primary"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="再等一会儿"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		generateDeductionKey,
		getRobotSession,
		addDialogueInfo,
		saveFriendCircleInfo,
		getDialogueInfo,
		generateAudio,
		addErrorInfo
	} from "@/js/request/api.js"
	import {
		callCozeAPI,
	} from '@/js/utils/coze.js';
	import {
		callCozeAPI1,
	} from '@/js/utils/coze1.js';
	import tricolor from "@/components/tricolor/index.vue"
	export default {
		components: {
			tricolor
		},
		data() {
			return {
				state: 0,
				officialName: "",
				petName: "",
				robotId: "",
				orderNumber: "",
				stage: "",
				subjectName: "",
				stageName: "",
				day: "",
				workId: "",
				workId1: "7530144793817595914",
				sessionId: "",
				cozeToken: '',
				buttonTop: 0,
				navHeight: 0,
				navHeight1: 0,
				bottomSafeHeight: 0,
				bottomSafeHeight1: 0,
				list: [],
				listIndex: 0,
				timestamp: Date.now(),
				imageUrl: '',
				askText: '',
				inputText: '',
				disabled: false,
				resume_data: '',
				previewText: "",
				bottomType: 0,
				returnState: false,
				show: false,
				show1: false,
				show2: false,
				show3: false,
				showTitleState: 0,
				previewState: 0,
				saveState: 0,
				keepState: 0,
				sendState: false,
				momentState: false,
				event_id: "",
				interrupt_type: "",

				scrollTop: 0,
				oldScrollTop: 0,
				isScrolling: false,
				scrollIntoId: 'bottom-anchor',


				sentences: [], // 分割后的句子数组
				audioUrls: [], // 音频路径数组
				audioCtx: null, // 音频实例数组
				retryCount: 3,

				errorText: '',
				tricolorState: false,
				loading: false,

				upLoadState: false,
				chooseState: true,


				timeInterval: null,
				setTime: 0,
				videoHtml: "",

				inputBottom: '0',
				keyboardHeight: 0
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
			this.navHeight = 'calc(100vh - ' + (bottomSafeHeight * 2 + 520) + 'rpx)'
			this.navHeight1 = 'calc(100vh - ' + (bottomSafeHeight * 2 + 620) + 'rpx)'
			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo
				.pixelRatio) / 2) + 'px';

			if (option.workId != undefined) {
				this.workId = option.workId
			}
			// if (option.robotId != undefined) {
			// 	this.robotId = option.robotId
			// }
			// if (option.orderNumber != undefined) {
			// 	this.orderNumber = option.orderNumber
			// }
			if (uni.getStorageSync('userOrderNumber') != '') {
				this.orderNumber = uni.getStorageSync('userOrderNumber')
			}
			if (uni.getStorageSync('userRobotId') != '') {
				this.robotId = uni.getStorageSync('userRobotId')
			}
			if (option.stage != undefined) {
				this.stage = option.stage
			}
			if (option.subjectName != undefined) {
				this.subjectName = option.subjectName
			}
			if (option.stageName != undefined) {
				this.stageName = option.stageName
			}
			if (option.day != undefined) {
				this.day = option.day
			}
			if (option.state != undefined) {
				this.state = option.state
			}
			if (option.officialName != undefined) {
				this.officialName = option.officialName
			}
			if (option.petName != undefined) {
				this.petName = option.petName
			}
			if (uni.getStorageSync('previewState') == '') {
				this.previewState = 0
			} else {
				this.previewState = uni.getStorageSync('previewState')
			}
			if (this.state == 0) {
				const savedTimestamp = uni.getStorageSync('myTimestamp');
				const currentTime = new Date().getTime();
				const twentyHoursInMs = 23 * 60 * 60 * 1000;
				if (currentTime - savedTimestamp > twentyHoursInMs) {
					uni.removeStorageSync('myTimestamp');
					uni.removeStorageSync('day')
					uni.removeStorageSync('historyProcess')
					this.isLoading()
					this.generateDeductionKey(0)
				} else {
					if (uni.getStorageSync('historyProcess') != '') {
						if (uni.getStorageSync('day') == this.day) {
							let list = JSON.parse(uni.getStorageSync('historyProcess'))
							this.getHistory(list)
						} else {
							this.isLoading()
							this.generateDeductionKey(0)
						}
					} else {
						this.isLoading()
						this.generateDeductionKey(0)
					}
				}

			} else if (this.state == 1) {
				this.getDialogueInfo()
			}
			this.tricolorState = true
		},
		onReady() {
			this.keyboardHeight = '0px';
			uni.onKeyboardHeightChange(res => {
				let systemInfo = uni.getSystemInfoSync();
				let virtualKeyHeight = systemInfo.screenHeight - systemInfo.windowHeight; // 计算虚拟按键栏高度
				let actualKeyboardHeight = res.height - virtualKeyHeight; // 计算实际键盘高度
				actualKeyboardHeight = actualKeyboardHeight > 0 ? actualKeyboardHeight : 0; // 避免负值
				this.keyboardHeight = actualKeyboardHeight + 'px';
			});
		},
		onHide() {
			clearInterval(this.timeInterval)
			this.timeInterval = null
			this.setTime = 0
			if (this.keepState == 0) {
				if (this.list.length > 1) {
					const timestamp = new Date().getTime();
					uni.setStorageSync('myTimestamp', timestamp);
					uni.setStorageSync('historyProcess', JSON.stringify(this.list))
					uni.setStorageSync('day', this.day)
				}
			}
		},
		onUnload() {
			if (this.audioCtx) {
				this.audioCtx.destroy();
			}
			if (this.keepState == 0) {
				if (this.list.length > 1) {
					const timestamp = new Date().getTime();
					uni.setStorageSync('myTimestamp', timestamp);
					uni.setStorageSync('historyProcess', JSON.stringify(this.list))
					uni.setStorageSync('day', this.day)
				}
			}
		},
		methods: {
			async streamRun(e) {

				let data = {
					parameters: {
						conversation_id: "",
						robot_no: this.orderNumber,
						prompt: "",
						image_url: "",
						resume_data: ""
					},
					// cozeToken: this.cozeToken,
					cozeToken: 'pat_EVRhvNb5LOLEhyC6ZA67JDUM6K14crUWKcngiwyfHF8bxXaMWqCOXELAc531UM0Q',
					workflow_id: e == 0 ? this.workId : this.workId1,
				}
				let inputText = String(JSON.stringify({
					'input': this.resume_data
				}))
				if (e == 1) {
					this.isLoading()
					data.parameters.image_url = this.imageUrl
					data.parameters.resume_data = inputText
				} else {
					data.parameters.conversation_id = this.sessionId
				}
				const reply = await callCozeAPI(data);
				if (reply.success) {
					this.loading = false
					let datas = this.analysis(reply.data.data)
					console.log(2222, datas);
					if (datas[datas.length - 1].event == 'Done'||datas[datas.length - 1].event == 'event:Done') {
						for (var i = 0; i < datas.length; i++) {
							if (datas[i].data.content == '流程异常') {
								this.disabled = true
								if (datas[datas.length - 1].data.interrupt_data == undefined) {
									this.list.push({
										rby: datas[0].data.content,
										option: '',
										user: "",
										btnType: 15,
										event_id: '',
										times: 0,
										audioUrl: [],
										states: 1
									})
									this.returnState = true
								}
							} else {
								this.inputText = JSON.parse(datas[0].data.content).output
								this.list.push({
									rby: '',
									option: [],
									user: "",
									image: this.imageUrl,
									btnType: 8,
									event_id: '',
									states: 2
								})
								this.streamResume(2, 0)
								this.scrollToBottom()
								return
							}
						}
					} else {
						for (var i = 0; i < datas.length; i++) {
							if (datas[i].event == 'Error'||datas[i].event == 'event:Error') {
								if (datas[i].data.error_code == 4000) {
									this.errorText = datas[i].data.error_message
									return
								} else if (datas[i].data.error_code == 5000) {
									this.errorText = datas[i].data.debug_url
									this.addErrorInfo()
									this.show1 = true
								}
							}
							if (datas[i].event == 'Message'||datas[i].event == "event:Message") {
								const containsFrontendOperation = datas[i].data.content.includes("前端操作：") || datas[i]
									.data
									.content
									.includes("前端操作:");
								if (containsFrontendOperation) {
									const matchResult = datas[i].data.content.match(/[:：]([^\n]*)/);
									const extractedContent = matchResult ? matchResult[1].trim() : "未找到匹配内容";
									if (extractedContent != '未找到匹配内容') {
										if (extractedContent == "图像解析") {
											this.bottomType = 8
											this.sendState = false
										}
									}
								} else {
									if (datas[i].data.node_type != "<UNSET>") {
										this.list.push({
											rby: this.processText(datas[i].data.content),
											user: "",
											btnType: 5,
											event_id: datas[datas.length - 1].data.interrupt_data.event_id,
											times: 0,
											audioUrl: [],
											states: 0
										})
										this.processAndPlay(this.processText(datas[i].data.content))
										this.scrollToBottom()
										this.sendState = false
									}
								}
							}
							if (datas[i].event == "Interrupt"||datas[i].event == "event:Interrupt") {
								this.bottomType = datas[datas.length - 1].data.interrupt_data.type
								this.event_id = datas[datas.length - 1].data.interrupt_data.event_id
								if (datas[i].data.interrupt_data.type == 2) {
									if (JSON.parse(datas[datas.length - 1].data.interrupt_data.data)
										.content.includes('\n- ')) {

										let arr = []
										const text = JSON.parse(datas[datas.length - 1].data.interrupt_data.data)
											.content
											.replace(
												/^[\s\S]*?\n- /, "")
										const text1 = JSON.parse(datas[datas.length - 1].data.interrupt_data.data)
											.content
											.split(
												"\n- ")[0]
										const parts = text.split("\n- ");
										// 2. 去除可能的空字符串（如果有）
										const optionList = parts.filter(item => item.trim() !== "");
										for (var i = 0; i < optionList.length; i++) {
											arr.push({
												text: optionList[i],
												isChecked: false
											})
										}
										this.list.push({
											rby: this.processText(text1),
											option: arr,
											user: "",
											btnType: datas[datas.length - 1].data.interrupt_data.type,
											event_id: datas[datas.length - 1].data.interrupt_data.event_id,
											times: 0,
											audioUrl: [],
											states: 0
										})
										this.listIndex = this.list.length - 1
										this.chooseState = true
										this.sendState = false
										this.processAndPlay(this.processText(text1))
										this.scrollToBottom()
									} else {
										let text = JSON.parse(datas[i].data.interrupt_data.data)
											.content
										this.list.push({
											rby: this.processText(text),
											user: "",
											btnType: 5,
											event_id: datas[i].data.interrupt_data.event_id,
											states: 0
										})
										this.bottomType = 5
										this.sendState = false
										this.processAndPlay(this.processText(text))
										this.scrollToBottom()
									}
								} else if (datas[i].data.interrupt_data.type == 5) {
									// this.list.push({
									// 	rby: this.processText(datas[i].data.content),
									// 	option: [],
									// 	user: "",
									// 	btnType: datas[i].data.interrupt_data.type,
									// 	event_id: datas[i].data.interrupt_data.event_id,
									// 	times: 0,
									// 	audioUrl: [],
									// 	states: 0
									// })
									// this.processAndPlay(this.processText(datas[i].data.content))
									// this.scrollToBottom()
									// this.sendState = false
								}
							}

						}
					}
				} else {
					this.show1 = true
				}
			},
			async streamResume(e, e1) {
				var that = this
				this.timeInterval = setInterval(() => {
					that.setTime += 1
					if (that.setTime == 15) {
						that.show3 = true
						that.loading = false
					}
				}, 1000)
				this.sendState = true
				let inputText = ''
				if (e1 == 0) {
					inputText = String(JSON.stringify({
						'image_info': this.inputText
					}))
				} else {
					inputText = String(JSON.stringify({
						'input': this.inputText
					}))
				}

				let data = {
					// cozeToken: this.cozeToken,
					cozeToken: 'pat_EVRhvNb5LOLEhyC6ZA67JDUM6K14crUWKcngiwyfHF8bxXaMWqCOXELAc531UM0Q',
					conversation_id: this.sessionId,
					workflow_id: this.workId,
					event_id: e == 0 ? this.list[this.listIndex].event_id : this.event_id,
					interrupt_type: e == 0 ? this.list[this.listIndex].btnType : 5,
					resume_data: e == 2 ? inputText : this.resume_data,
				}
				this.inputText = ''
				const reply = await callCozeAPI1(data);
				let content = ''
				if (reply.success) {
					clearInterval(this.timeInterval)
					this.timeInterval = null
					this.setTime = 0
					this.show3 = false
					this.loading = false
					if (JSON.stringify(reply.data.data) == "{}") {
						this.show1 = true
						this.keepState = 3
						this.loading = false
					} else {
						this.loading = false
						let data1 = this.analysis(reply.data.data)
						let filteredData = data1.filter(item => item.event !== "PING"||item.event !== "event:PING");
						let datas = filteredData
						console.log(2222, datas);
						for (var i = 0; i < datas.length; i++) {
							if (datas[i].event == 'Error') {
								if (datas[i].data.error_code == 4000) {
									this.errorText = datas[i].data.error_message
									return
								} else if (datas[i].data.error_code == 5000) {
									this.errorText = datas[i].data.debug_url
									this.addErrorInfo()
									this.show1 = true
								}
							}
						}
						if (datas[datas.length - 1].event == "Done"||datas[datas.length - 1].event == "event:Done") {
							for (var i = 0; i < datas.length; i++) {
								if (datas[i].data.node_type != 'End') {
									const containsFrontendOperation = datas[i].data.content.includes(
											"前端操作：") ||
										datas[i].data.content
										.includes("前端操作:");
									if (containsFrontendOperation) {
										const matchResult = datas[i].data.content.match(/[:：]([^\n]*)/);
										const extractedContent = matchResult ? matchResult[1].trim() :
											"未找到匹配内容";
										if (extractedContent != '未找到匹配内容') {
											if (extractedContent == "生成明日预告") {
												const parts = datas[i].data.content.split("内容：");
												// 2. 取第二部分（索引 1），并去除可能的换行符
												const content = parts[1]?.trim();
												this.list.push({
													rby: "",
													option: [],
													user: "",
													circleOfFriends: "",
													tomorrow: this.processText(content),
													btnType: 12,
													event_id: "",
													states: 0
												})
												this.bottomType = 10
												this.scrollToBottom()
											} else if (extractedContent == "生成朋友圈") {
												const parts = datas[i].data.content.split("内容：");
												const content = parts[1]?.trim();
												this.list.push({
													rby: this.processText(content),
													option: [],
													user: "",
													momentState: true,
													circleOfFriends: this.processText(datas[0].data
														.content),
													btnType: 13,
													event_id: "",
													states: 0
												})
												this.scrollToBottom()
											}
										}
									} else {
										if (datas[i].data.content == '流程结束') {
											this.list.push({
												rby: this.processText(datas[0].data.content),
												option: [],
												user: "",
												// circleOfFriends: this.processText(datas[i].data.content),
												btnType: 5,
												event_id: "",
												states: 0
											})
											this.scrollToBottom()
										} else {
											this.list.push({
												rby: this.processText(datas[i].data.content),
												option: [],
												user: "",
												moments: '',
												circleOfFriends: '123',
												btnType: 5,
												event_id: "",
												states: 1
											})
											this.scrollToBottom()
										}
									}
								} else {
									if (datas[i].data.content == '流程结束') {
										let num = 0
										for (var i = 0; i < this.list.length; i++) {
											if (this.list[i].btnType == 12) {
												num += 1
											}
										}
										if (num == 0) {
											this.returnState = true
										}
										that.addDialogueInfo()
										return
									} else if (datas[i].data.content == '流程异常') {
										this.disabled = true
										this.returnState = true
									}
								}
							}
						} else {
							for (var i = 0; i < datas.length; i++) {
								if (datas[i].event == "Message"||datas[i].event == "event:Message") {
									const containsFrontendOperation = datas[i].data.content.includes(
											"前端操作：") ||
										datas[i]
										.data
										.content.includes(
											"前端操作:");
									if (containsFrontendOperation) {
										const matchResult = datas[i].data.content.match(/[:：]([^\n]*)/);
										const extractedContent = matchResult ? matchResult[1].trim() :
											"未找到匹配内容";
										// console.log(123,extractedContent);
										if (extractedContent != '未找到匹配内容') {
											if (extractedContent == "图像理解") {

												const parts = datas[i].data.content.split("内容：");
												const content = parts[1]?.trim();
												this.resume_data = this.processText(content)
												this.bottomType = datas[datas.length - 1].data.interrupt_data.type
												this.event_id = datas[datas.length - 1].data.interrupt_data
													.event_id
												this.bottomType = 8
												this.sendState = false
												this.list.push({
													rby: '',
													user: "",
													event_id: datas[datas.length - 1].data.interrupt_data
														.event_id,
													times: 0,
													bottomType: 8,
													image_url: this.imageUrl,
													resume_data: this.processText(content),
													audioUrl: [],
													states: 0
												})
												return
											}
										}
									} else {
										if (datas[i].data.node_type != "<UNSET>") {
											this.list.push({
												rby: this.processText(datas[i].data.content),
												user: "",
												btnType: 5,
												event_id: datas[datas.length - 1].data.interrupt_data.event_id,
												times: 0,
												audioUrl: [],
												states: 0
											})
											this.processAndPlay(this.processText(datas[i].data.content))
											this.scrollToBottom()
											this.sendState = false
										}
									}
								}
								if (datas[i].event == "Interrupt" || datas[i].event == "event:Interrupt") {
									this.bottomType = datas[datas.length - 1].data.interrupt_data.type
									this.event_id = datas[datas.length - 1].data.interrupt_data
										.event_id
									if (datas[i].data.interrupt_data.type == 2) {
										if (JSON.parse(datas[datas.length - 1].data.interrupt_data
												.data)
											.content.includes('\n- ')) {

											let arr = []
											const text = JSON.parse(datas[datas.length - 1].data
													.interrupt_data
													.data)
												.content
												.replace(
													/^[\s\S]*?\n- /, "")
											const text1 = JSON.parse(datas[datas.length - 1].data
													.interrupt_data
													.data)
												.content
												.split(
													"\n- ")[0]
											const parts = text.split("\n- ");
											// 2. 去除可能的空字符串（如果有）
											const optionList = parts.filter(item => item.trim() !==
												"");
											for (var i = 0; i < optionList.length; i++) {
												arr.push({
													text: optionList[i],
													isChecked: false
												})
											}
											this.list.push({
												rby: this.processText(text1),
												option: arr,
												user: "",
												btnType: datas[datas.length - 1].data
													.interrupt_data
													.type,
												event_id: datas[datas.length - 1].data
													.interrupt_data
													.event_id,
												states: 0
											})
											this.listIndex = this.list.length - 1
											this.chooseState = true
											this.sendState = false
											this.processAndPlay(text1)
											this.scrollToBottom()
										} else {
											let text = JSON.parse(datas[datas.length - 1].data
													.interrupt_data
													.data)
												.content
											this.list.push({
												rby: this.processText(text),
												user: "",
												btnType: 5,
												event_id: datas[datas.length - 1].data
													.interrupt_data
													.event_id,
												states: 0
											})
											this.bottomType = 5
											this.sendState = false
											this.processAndPlay(text)
											this.scrollToBottom()
										}
									} else if (datas[datas.length - 1].data.interrupt_data.type == 5) {

										// this.list.push({
										// 	rby: this.processText(datas[0].data.content),
										// 	option: [],
										// 	user: "",
										// 	btnType: datas[datas.length - 1].data
										// 		.interrupt_data.type,
										// 	event_id: datas[datas.length - 1].data
										// 		.interrupt_data
										// 		.event_id,
										// 	states: 0
										// })
										// this.processAndPlay(this.processText(datas[i].data.content))
										this.scrollToBottom()
										this.sendState = false
									}
								}
							}
						}
					}
				} else {
					clearInterval(this.timeInterval)
					this.timeInterval = null
					this.setTime = 0
					this.show3 = false
					this.loading = false
					this.show1 = true
				}
			},
			isLoading() {
				this.loading = true
			},
			// async callCozeAPI2() {
			// 	let data = {
			// 		cozeToken: this.cozeToken,
			// 		workflow_id: '7534933412533796914',
			// 		execute_id: "7534966864250781705",
			// 		node_execute_uuid: "3299552d-26a7-4862-963a-4b6f0dde301c"
			// 	}
			// 	const reply = await callCozeAPI2(data);
			// 	console.log(reply);
			// },
			// async callCozeAPI3() {
			// 	let data = {
			// 		cozeToken: this.cozeToken,
			// 		workflow_id: '7534933412533796914',
			// 		execute_id: "7534966864250781705",
			// 	}
			// 	const reply = await callCozeAPI3(data);
			// 	console.log(reply);
			// },
			getHistory(list) {
				if (list[list.length - 1].states == 0) {
					this.bottomType = list[list.length - 1].btnType
					this.event_id = list[list.length - 1].event_id
					if (list[list.length - 1].bottomType == 8) {
						this.bottomType = list[list.length - 1].bottomType
						this.resume_data = list[list.length - 1].resume_data
						this.imageUrl = list[list.length - 1].imageUrl
					}
					this.list = list
					this.generateDeductionKey(1)
				} else {
					if (list[list.length - 1].states == 2) {
						this.isLoading()
						this.list = []
						this.generateDeductionKey(0)
					} else if (list[list.length - 1].states == 1) {
						this.isLoading()
						this.list = []
						this.generateDeductionKey(0)
					}
				}
				uni.removeStorageSync('myTimestamp')
				uni.removeStorageSync('day')
				uni.removeStorageSync('historyProcess')
			},
			generateDeductionKey(e) {
				generateDeductionKey().then(res => {
					if (res.code == 200) {
						this.cozeToken = res.data
						// this.callCozeAPI2()
						this.getRobotSession(e)
					}
				}).catch(err => {
					console.log(err);
					this.show1 = true
				})
			},
			getRobotSession(e) {
				let data = {
					robotId: this.robotId
				}
				getRobotSession(data).then(res => {
					this.sessionId = res.data[0].sessionId
					if (e == 0) {
						this.streamRun(0)
					}
				}).catch(err => {
					console.log(err);
					this.show1 = true
				})
			},
			addDialogueInfo() {
				clearInterval(this.timeInterval)
				this.timeInterval = null
				this.setTime = 0
				this.show2 = true
				this.saveState = 0
				this.keepState = 0
				let text = ''
				for (var i = 0; i < this.list.length; i++) {
					if (this.list[i].btnType == 13 && this.list[i].momentState) {
						text = this.list[i].rby
						for (var a = 0; a < this.list.length; a++) {
							if (this.list[a].moments == '') {
								this.list.splice(a, 1)
							}
						}
					}
				}
				let data = {
					dialogueContent: JSON.stringify(this.list),
					dialogueDay: this.day,
					dialogueSubject: this.subjectName,
					orderNumber: this.orderNumber,
					popUpPreview: this.list[this.list.length - 1].moments,
					robotId: this.robotId,
					stageName: this.stage,
					stageTrain: this.stageName
				}
				addDialogueInfo(data).then(res => {
					if (res.code == 200) {
						this.keepState = 1
						uni.removeStorageSync('myTimestamp');
						uni.removeStorageSync('day')
						uni.removeStorageSync('historyProcess')
						for (var i = 0; i < this.list.length; i++) {
							if (this.list[i].momentState) {
								this.saveFriendCircleInfo()
							} else {
								this.saveState = 2
							}
						}
						this.scrollToBottom()
					} else {
						this.saveState = 1
					}
				}).catch(err => {
					console.log(err);
					this.saveState = 1
				})
			},
			saveFriendCircleInfo() {
				let circleOfFriends = {
					text: "",
					image: this.imageUrl,
				}
				for (var i = 0; i < this.list.length; i++) {
					if (this.list[i].btnType == 13 && this.list[i].momentState) {
						circleOfFriends.text = this.list[i].rby
					}
				}

				let data = {
					circleOfFriends: JSON.stringify(circleOfFriends),
					dialogueDay: this.day,
					friendshipCircleTime: String(this.getTime()),
					robotId: this.robotId
				}
				saveFriendCircleInfo(data).then(res => {
					if (res.code == 200) {
						this.saveState = 2
						this.keepState = 2
						for (var i = 0; i < this.list.length; i++) {
							if (this.list[i].momentState) {
								this.momentState = true
								uni.setStorageSync('previewState', 0)
								this.previewState = 0
							}
						}
						this.scrollToBottom()
					} else {
						this.saveState = 1
					}
				}).catch((err => {
					console.log(err);
					this.saveState = 1
				}))
			},
			tryAgain() {
				if (this.keepState == 0) {
					this.addDialogueInfo()
				} else if (this.keepState == 1) {
					this.saveFriendCircleInfo()
				}
			},
			getDialogueInfo() {
				let data = {
					orderNumber: this.orderNumber,
					robotId: this.robotId
				}
				getDialogueInfo(data).then(res => {
					if (res.code == 200) {
						if (res.data.length != 0) {
							this.keepState = 2
							for (var i = 0; i < res.data.length; i++) {
								if (res.data[i].dialogueDay == this.day) {
									this.list = JSON.parse(JSON.parse(res.data[i].dialogueContent))
								}
							}
							for (var i = 0; i < this.list.length; i++) {
								if (this.list[i].btnType == 2) {
									this.chooseState = false
								}
								if (this.list[i].btnType == 13) {
									this.momentState = true
								}
							}
							this.returnState = true
						}
						console.log(this.list);
						if (this.list.length == 0) {
							this.generateDeductionKey()
						}
					}
				}).catch(err => {
					console.log(err);
				})
			},
			getTime() {
				const timestamp = Date.now();
				const date = new Date(timestamp);
				const year = date.getFullYear();
				const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以要加1
				const day = String(date.getDate()).padStart(2, '0');
				const hours = String(date.getHours()).padStart(2, '0');
				const minutes = String(date.getMinutes()).padStart(2, '0');
				const seconds = String(date.getSeconds()).padStart(2, '0');
				const formattedTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
				return formattedTime
			},
			iKnow() {
				this.show2 = false
				this.scrollToBottom()
			},
			send() {
				if (this.inputText != "") {
					if (this.audioCtx != null) {
						this.audioCtx.stop()
					}
					this.list.push({
						rby: '',
						option: [],
						user: this.inputText,
						circleOfFriends: '123',
						btnType: 5,
						event_id: "",
						states: 2
					})
					this.inputBottom = '0'
					this.sendState = true
					this.isLoading()
					this.streamResume(2, 1)
					this.scrollToBottom()
					this.bottomSafeHeight1 = 0
				} else {
					this.$msg("请先输入")
				}
			},
			analysis(data) {
				const eventBlocks = data.trim().split('\n\n');

				// 2. 解析每个事件块
				const parsedEvents = eventBlocks.map(block => {
					const lines = block.split('\n');
					const eventObj = {};

					lines.forEach(line => {
						if (line.startsWith('id:')) {
							eventObj.id = parseInt(line.replace('id: ', ''));
						} else if (line.startsWith('event:')) {
							eventObj.event = line.replace('event: ', '');
						} else if (line.startsWith('data:')) {
							const jsonString = line.replace('data: ', '');
							let parsedData = ''
							try {
								eventObj.data = JSON.parse(jsonString); // 核心转换 [2,7](@ref)
							} catch (e) {
								// this.errorText = 'JSON 解析失败:'+JSON.stringify(data)
								// this.addErrorInfo()
								// this.show1 = true
								const startIndex = jsonString.indexOf('{');
								const endIndex = jsonString.lastIndexOf('}') + 1; // 加1是为了包含右花括号本身

								if (startIndex === -1 || endIndex === -1 || startIndex >= endIndex) {
									console.error("无法在字符串中找到有效的JSON对象结构");
								} else {
									const jsonString1 = jsonString.substring(startIndex, endIndex);

									// 2. 使用 JSON.parse() 解析提取出的字符串
									try {
										parsedData = JSON.parse(jsonString1);
									} catch (error) {}
								}
								eventObj.data = parsedData; // 保留原始数据
							}
						}
					});
					return eventObj;
				});
				return parsedEvents
			},
			processText(text) {
				// 第一步：移除所有括号及其内部内容（包括中文/英文圆括号、方括号）
				let result = text.replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]/g, '');

				// 第二步：处理特殊情况 - 若结果为空，说明原文本仅包含括号内容
				if (result.trim() === '') {
					// 移除所有括号但保留内部文本，并添加换行符
					result = text.replace(/[()（）[\]]/g, ''); // 删除所有括号符号
					return result ? `\n${result}` : result; // 非空时添加换行符
				}

				// 常规处理流程
				result = result.replace(/【([^】]*)】/g, '\n($1)'); // 替换中文方括号为换行+英文括号
				result = result.replace(/\n{2,}/g, '\n'); // 合并连续换行符
				return result;
			},
			chooseOption(index, ind) {
				if (!this.chooseState) {
					return
				}
				if (this.listIndex != index) {
					return
				}
				if (this.list[index].option[ind].isChecked) {
					this.list[index].option[ind].isChecked = false
					this.resume_data = ''
				} else {
					for (var i = 0; i < this.list[index].option.length; i++) {
						this.list[index].option[i].isChecked = false
					}
					this.list[index].option[ind].isChecked = true
					this.resume_data = this.list[index].option[ind].text
				}
			},
			chooseRequire() {
				if (this.bottomType == 5) {

				} else if (this.bottomType == 2) {
					let num = 0
					for (var i = 0; i < this.list[this.listIndex].option.length; i++) {
						if (this.list[this.listIndex].option[i].isChecked) {
							num += 1
						}
					}
					if (num == 0) {
						this.$msg('请先选择')
					} else {
						this.isLoading()
						this.chooseState = false
						this.streamResume(0, 1)
						// this.chooseavatar()
					}
				}
			},
			jumpToRbyMoments() {
				uni.navigateTo({
					url: `/packageUser/pages/task/rbyMoments?userState=1&userDay=${this.day}`
				})
			},
			checkText(value) {
				if (value.length > 30) {
					this.$msg('最多30个字')
					this.$nextTick(() => {
						this.inputText = value.substring(0, 30);
					});
				} else {
					this.inputText = value
				}
			},
			closeShow() {
				this.show = false
				uni.setStorageSync('previewState', 1)
			},
			chooseavatar() {
				var that = this
				this.sendState = true
				uni.chooseImage({
					count: 1, // 只能选择一张图片
					sizeType: ['compressed'], // 可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有
					success: (res) => {
						const tempFilePaths = res.tempFilePaths;
						uni.getFileInfo({
							filePath: tempFilePaths[0],
							success: (res) => {
								const maxSize = 5 * 1024 * 1024;
								console.log(res.size);
								if (res.size > maxSize) {
									uni.showToast({
										title: '图片大小不能超过5MB',
										icon: 'none'
									});
									this.sendState = false
									return;
								}
								// 文件大小符合要求，继续上传
								uni.uploadFile({
									url: 'https://shop.robot-by.com/api/api/file/upload', //仅为示例，非真实的接口地址
									filePath: tempFilePaths[0],
									name: 'file',
									header: {
										'Content-Type': 'Content-Type: multipart/form-data;'
									},
									success: (uploadFileRes) => {
										that.$msg('图片上传成功')
										that.imageUrl = JSON.parse(
												uploadFileRes.data)
											.data.fileUrl
										setTimeout(() => {
											if (that.audioCtx !=
												null) {
												that.audioCtx.stop()
											}
											that.streamRun(1)
											that.upLoadState = true
										}, 2000)
									},
									fail: (err) => {
										this.$msg("图片上传失败")
										this.sendState = false
									}
								});
							},
							fail: (err) => {
								this.sendState = false
							}
						});

					},
					fail: (err) => {
						this.$msg("取消选择")
						this.sendState = false
					}
				});
			},
			clickPreview() {
				for (var i = 0; i < this.list.length; i++) {
					if (this.list[i].btnType == 12) {
						this.previewText = this.list[i].tomorrow
					}
				}
				this.show = true
			},
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			restart() {
				this.list = []
				this.saveState = 0
				this.show2 = false
				this.streamRun(0)
			},
			returnPage() {
				uni.redirectTo({
					url: '/pages/tabbar/rbyPage'
				})
			},
			scrollToBottom() {
				this.scrollIntoId = 'bottom-anchor'
				setTimeout(() => {
					this.scrollIntoId = '';
				}, 300);
			},
			handleScroll(e) {
				// this.oldScrollTop = e.detail.scrollTop
			},
			whait() {
				this.show3 = false
				this.isLoading()
				clearInterval(this.timeInterval)
				this.timeInterval = null
				this.setTime = 0
			},
			addErrorInfo() {
				let data = {
					orderNumber: this.orderNumber,
					robotId: this.robotId,
					errorUrl: this.errorText
				}
				addErrorInfo(data).then(res => {

				}).catch(err => {

				})
			},
			bofang(e) {
				this.audioUrls = this.list[e].audioUrl
			},
			splitText(text) {
				let result =
					text.replace(/（[^）]*）|\([^)]*\)/g, '');
				let result1 = result.replace(/\n/g, '')
				let result2 = result1.replace(/[\s\u3000]+/g, '，')
				const segments = result2.split(/([，。！？])/).filter(seg => seg.trim());
				this.sentences = [];
				for (let i = 0; i < segments.length; i += 2) {
					this.sentences.push(segments[i] + (segments[i + 1] || ''));
				}
			},
			async fetchAudioUrls() {
				this.audioUrls = [];
				for (const [index, sentence] of this.sentences.entries()) {
					try {
						const time = 0
						const yinpinInfo = await this.getYinpin(sentence);
						const url = yinpinInfo[0].audioLink // 调用接口
						if (yinpinInfo[0].voiceLength != null) {
							this.list[this.list.length - 1].times = Math.ceil(Number(this.list[this.list
									.length - 1].times) +
								Number(yinpinInfo[0].voiceLength))
						}
						this.audioUrls.push(url);
						this.list[this.list.length - 1].audioUrl = this.audioUrls
						this.list[this.list.length - 1].timeState = false
						if (index == this.sentences.length - 1) {
							this.list[this.list.length - 1].timeState = true
						}
					} catch (error) {
						console.error('获取音频失败:', error);
						this.audioUrls.push(''); // 失败时用空路径占位
					}
				}
			},
			// 模拟接口请求
			getYinpin(sentence) {
				return new Promise((resolve) => {
					let data = {
						informant: 1,
						orderNumber: this.orderNumber,
						textContent: sentence,
					}
					generateAudio(data).then(res => {
						resolve(res.data)
					}).catch(err => {
						resolve('')
					})
				});
			},
			async initAndCheckAudio() {
				var that = this
				// if (this.audioCtx == null) {
				this.audioCtx = uni.createInnerAudioContext();
				// }
				// this.audioCtx.seek(0)
				this.audioCtx.src = this.audioUrls[0];
				this.audioCtx.autoplay = false;
				// this.audioCtx.play()
				this.audioCtx.onCanplay(() => {
					this.audioCtx.play();
				});
				this.audioCtx.onEnded(() => {
					if (that.audioUrls.length != 1) {
						that.audioUrls.shift()
						that.audioCtx.src = that.audioUrls[0]
						that.audioCtx.play()
					}
				});
			},
			async processAndPlay(text) {
				this.audioUrls = []
				this.splitText(text)
				await this.fetchAudioUrls(); // 获取所有音频路径
				await this.initAndCheckAudio(); // 加载并检测前四句
			},
			fuzhi() {
				uni.setClipboardData({
					data: this.errorText, // 要复制的文本
					success: () => {
						this.$msg('复制成功')
					},
					fail: (err) => {
						this.$msg('复制失败')
					}
				});
			},
			inputFocus(e) {
				setTimeout(() => {
					this.bottomSafeHeight1 = this.keyboardHeight > 0 ? this.keyboardHeight +
						'px' : '300px'
				}, 200)
			},
			inputBlur() {
				this.bottomSafeHeight1 = 0
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		width: 100%;
		height: 100vh;
		padding: 0;
		background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/history_bg1.png');
		background-repeat: no-repeat;
		background-size: 100% 100vh;
		padding-top: 60rpx;
		padding-bottom: 40rpx;
		position: relative;
		overflow-x: hidden;

		.tricolor {
			position: absolute;
			top: -240rpx;
			right: -300rpx;
			z-index: 1000000;
		}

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
			width: 100%;
			height: 320rpx;
			box-sizing: border-box;
			position: relative;


			.video {
				width: 100%;
				height: 100%;
				position: absolute;
				z-index: 1;
			}

			.header_left {
				.img {
					height: 320rpx;
					position: absolute;
					left: 10rpx;
					bottom: 0;
				}

				.orderNumber {
					width: 160rpx;
					height: 40rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					border-radius: 20rpx;
					background: linear-gradient(90deg, #FFECC2 0%, #FFCE55 100%);
					font-size: 22rpx;
					color: #0F2250;
					position: absolute;
					bottom: 0;
					left: 30rpx;
				}
			}

			.header_right {
				position: absolute;
				top: 100rpx;
				left: 370rpx;

				.num {
					width: 100rpx;
					text-align: center;
					font-size: 22rpx;
					color: #1D2F20;
					background-color: #73f1b2;
					padding: 5rpx;
					border-radius: 5rpx;
					margin-bottom: 10rpx;
				}

				.text {
					max-width: 250rpx;
					font-size: 30rpx;
					font-weight: 800;
				}
			}
		}

		.nav {
			padding: 40rpx;
			padding-top: 50rpx;
			position: relative;

			.list {

				.item {
					width: 100%;
					position: relative;

					.times {
						width: 100rpx;
						height: 75rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						padding-bottom: 24rpx;
						box-sizing: border-box;
						position: absolute;
						background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/times_img.png');
						background-size: 100% 100%;
						top: -40rpx;
						left: 0;


						.time {
							font-size: 26rpx;
							margin-left: 10rpx;
						}
					}

					.question {
						border: 0.5px solid linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.2) 100%);
						background-color: #333337;
						border-radius: 20rpx;
						padding: 20rpx 40rpx;
						font-size: 30rpx;
						color: #FFFFFFCC;
						margin-bottom: 30rpx;
						white-space: pre-line;
					}

					.text {
						line-height: 40rpx;
						font-size: 30rpx;
						color: #FFFFFFCC;
						white-space: pre-line;
					}
				}

				.item1 {
					padding: 20rpx 40rpx;
					box-sizing: border-box;
					border: 0.5px solid linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.2) 100%);
					border-radius: 20rpx;
					margin-bottom: 30rpx;
					background-color: #3289ff;
					margin-bottom: 30rpx;

					.text {
						width: 100%;
						color: #FFF;
						white-space: pre-line;
					}
				}

				.item2 {
					display: flex;
					justify-content: flex-end;
					margin-bottom: 30rpx;

					.img {
						width: 340rpx;
					}
				}

				.item3 {

					margin-bottom: 30rpx;

					.question {
						border: 0.5px solid linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.2) 100%);
						background-color: #333337;
						border-radius: 20rpx;
						margin-bottom: 30rpx;
						padding: 20rpx 40rpx;
						font-size: 30rpx;
						color: #FFFFFFCC;
						white-space: pre-line;
					}

					.answer {
						border: 0.5px solid linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.2) 100%);
						background-color: #333337;
						margin-bottom: 30rpx;
						padding: 20rpx 40rpx;
						border-radius: 20rpx;

						.answer_item {
							display: flex;
							align-items: center;
							justify-content: space-between;
							background-color: #45464b;
							padding: 20rpx 30rpx;
							border-radius: 10rpx;
							margin-bottom: 20rpx;

							.left {
								font-size: 30rpx;
								color: #FFFFFFCC;
							}

							.right {
								width: 50rpx;
								height: 50rpx;
								border-radius: 5rpx;
								background-color: #333337;
							}
						}

						.answer_item1 {
							background-color: #3289ff;

							.left {
								color: #FFF;
							}

							.right {
								display: flex;
								align-items: center;
								justify-content: center;
								background-color: #1470ef;
							}
						}
					}
				}

				.item4 {
					display: flex;
					align-items: center;
					justify-content: space-around;
					padding: 30rpx;
					border: 2rpx solid #3289FF;
					background-color: #3a375c;
					border-radius: 20rpx;
					margin-bottom: 30rpx;
					box-sizing: border-box;

					.img {
						width: 180rpx;
						height: 210rpx;
					}

					.right {
						width: calc(100% - 250rpx);
						display: flex;
						align-items: baseline;
						flex-direction: column;

						.text {
							display: -webkit-box;
							-webkit-box-orient: vertical;
							-webkit-line-clamp: 6;
							overflow: hidden;
							text-overflow: ellipsis;
							color: #FFFFFFCC;
							font-size: 28rpx;
							margin-bottom: 30rpx;
						}

						.btn {
							width: 180rpx;

							::v-deep .u-button {
								height: 70rpx !important;
							}
						}
					}
				}
			}

			.list1 {
				padding-top: 50rpx;
			}

			.nav_foot {
				width: calc(100% - 80rpx);
				position: absolute;
				bottom: 0;
				left: 40rpx;


				.footer {
					width: 100%;
					display: flex;
					align-items: center;
					justify-content: space-between;
					background-color: #18172e;
					border-radius: 100rpx;
					padding: 20rpx 30rpx;
					box-sizing: border-box;
					margin-bottom: 20rpx;
					position: absolute;
					bottom: 0;

					::v-deep .u-input {
						width: calc(100% - 150rpx) !important;
					}

					::v-deep .u-input__content__field-wrapper__field {
						color: #FFF !important;
					}

					.img_right {
						width: 70rpx;
						height: 70rpx;
					}
				}

				.footer1 {
					width: 100%;
					margin-bottom: 20rpx;
				}
			}
		}

		.foot {
			font-size: 20rpx;
			font-weight: 400;
			color: #FFFFFF66;
			text-align: center;
		}

		.show {
			width: 550rpx;
			height: 580rpx;
			box-sizing: border-box;

			.show_title {
				width: 100rpx;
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

				.img {
					width: 180rpx;
					height: 250rpx;
					position: absolute;
					top: 30rpx;
					right: 50rpx;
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
			height: 300rpx;
			box-sizing: border-box;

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

		.show2 {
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
				justify-content: center;
			}
		}

		.show3 {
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
				padding-top: 100rpx;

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

		.loading-mask {
			position: fixed;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			background: rgba(0, 0, 0, 0.3);
			display: flex;
			justify-content: center;
			align-items: center;
			z-index: 999;

			.mask_nav {
				display: flex;
				align-items: center;
				padding: 30rpx 40rpx;
				background-color: #3e3e3e;
				border-radius: 20rpx;
			}

			.text {
				font-size: 30rpx;
				margin-right: 10rpx;
			}

			.dot-loading {
				display: flex;
				gap: 10rpx;
			}

			.dot {
				width: 10rpx;
				height: 10rpx;
				border-radius: 50%;
				background: #FFF;
				animation: bounce 1.2s infinite;
			}

			.dot1 {
				animation-delay: 0s;
			}

			.dot2 {
				animation-delay: 0.2s;
			}

			.dot3 {
				animation-delay: 0.4s;
			}

			@keyframes bounce {

				0%,
				100% {
					transform: translateY(0);
				}

				50% {
					transform: translateY(-20rpx);
				}
			}
		}
	}
</style>