<template>
	<view class="content" :style="{'padding-buttom':bottomSafeHeight}">
		<image class="return" :style="{'top':buttonTop}" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/return.png"
			mode="" @click="returnPage"></image>
		<view class="nav" :style="{'height':navHeight}">
			<view class="nav_head">
				<image @click="show1 = true" class="question"
					src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/question.png" mode="">
				</image>
				<image class="picture" :src="icons[0].url" mode=""></image>
				<view class="texts" v-if="current <= 7">
					<view class="text">
						宝，终于见面啦~我是
					</view>
					<view class="text1">
						白妈海薇
					</view>
					<image class="img1" @click="isMute" v-if="mute"
						src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/mute.png" mode=""></image>
					<image class="img" @click="isMute" v-if="!mute"
						src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/noMute.png" mode=""></image>
				</view>
				<view class="texts" v-if="current > 7">
					<view class="text">
						别着急走啊，最后
					</view>
					<view class="text1">
						肯定是有彩蛋的
					</view>
					<image class="img2" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/easterEgg.png" mode="">
					</image>

				</view>
				<view class="texts1" v-if="current <= 7">
					接下来，让我们一起先花几分钟的时间
				</view>
				<view class="texts1 texts2" v-if="current <= 7">
					<view class="text">
						让你的二白开始认识你吧!
					</view>
					<view class="right">
						{{current}}/7
					</view>
				</view>
				<!-- <view class="line"></view> -->
				<view class="chat_bubble">
					<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/chatImg.png" mode="">
					</image>
					<view class="txt" v-for="(item,index) in chat_bubbleList1[current-1]" :key="index">
						{{item}}
					</view>
				</view>
			</view>

			<view class="nav_footer">
				<view class="item">
					<view class="ipt" v-if="current == 1">
						<view class="error" v-if="errorState">
							昵称最多5个字哦
							<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/chatImg1.png"
								mode=""></image>
						</view>
						<u--input placeholder="请输入你的昵称" @change="handleInput" @blur="checkText(0)" border="surround"
							v-model="infos.nickName"></u--input>
					</view>
					<view class="ipt" v-if="current == 2">
						<view class="error" v-if="errorState">
							二白名字仅限中文哦
						</view>
						<u--input placeholder="请输入二白Mini的乳名(仅限中文)" @blur="checkText(1)" border="surround"
							v-model="infos.petName"></u--input>
					</view>
					<view class="ipt" v-if="current == 2">
						<u--input placeholder="请输入二白Mini的学名(仅限中文)" @blur="checkText(1)" border="surround"
							v-model="infos.officialName"></u--input>
					</view>
					<view class="ipt" v-if="current == 3">

						<u--input placeholder="请输入二白Mini对你的称呼" @change="handleInput1" @blur="checkText(3)"
							border="surround" v-model="infos.addressToUser"></u--input>
					</view>
					<view class="picker1" v-if="current == 4">
						<view class="picker" @click="cityShow = true">
							<view class="picker_item">
								{{checkCity[0]}}
							</view>
							<view class="picker_item picker_item1">
								{{checkCity[1]}}
							</view>
							<view class="picker_item">
								{{checkCity[2]}}
							</view>
						</view>
					</view>
					<view class="picker1" v-if="current == 5">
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
					<view class="luyin ipt" v-if="current == 6">
						<view class="error" v-if="errorState">
							昵称最多5个字哦
							<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/chatImg1.png"
								mode=""></image>
						</view>
						<view class="text text1" @click="bofang" v-if="infos.melodyHum != ''&&bofangState">
							<view class="times">
							</view>
						</view>
						<view class="luyinIng" v-if="luyinState == 1">
							<view class="luyinTime" v-if="luyinState == 1">
								<view class="txt">
									{{luyinTime}}
								</view>
								<view class="txt1">
									s
								</view>
							</view>
							<view class="tet" v-if="luyinState == 1">
								正在录制中
							</view>
						</view>
						<image class="img" @click="luyin()"
							:src="luyinState==0?'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/luyin.png':'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/luyin1.png'"
							mode="">
						</image>
					</view>
					<view class="colorList" v-if="current == 7">
						<view class="color_item" @click="chooseColor(index)" :class="item.isChecked?'color_item1':''"
							v-for="(item,index) in colorList" :key="index">
							<image class="img" v-if="!item.isChecked" :src="item.url" mode=""></image>
							<image class="img" v-if="item.isChecked" :src="item.url1" mode=""></image>
							<view class="text" :style="{'color':item.color}">
								{{item.text}}
							</view>
						</view>
					</view>
					<view class="video" v-if="current== 8">
						<video @ended="checkVideo" ref="videoPlayer" :autoplay="true" :controls="true"
							:show-mute-btn="true" :show-center-play-btn="false" class="vid"
							:src="'https://rby-shop-test.oss-cn-hangzhou.aliyuncs.com/test/uploads/video/easterEggVideo2.mp4?time='+timestamp"></video>
					</view>
					<view class="text" v-if="current == 1">
						—— 中英文不限，长度限5个字 ——
					</view>
					<view class="text" v-if="current == 2">
						—— 二白名称仅限中文，学名限5个字，乳名限3个字 ——
					</view>
					<view class="text" v-if="current == 3">
						—— 中英不限，长度限5个字 ——
					</view>
					<view class="text text1" v-if="current == 6" @click="example()">
						—— 白妈哼唱示例 <image class="img"
							src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/noMute.png" mode=""></image> ——
					</view>
				</view>
			</view>
		</view>
		<view class="footer" :style="{'bottom':bottomSafeHeight}">
			<image class="img" v-if="current != 1" @click="changeCurrent(0)"
				src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/button_left.png" mode="">
			</image>
			<image class="img" v-else src="" mode="">
			</image>
			<image class="img" v-if="!errorState&&!btnState" @click="changeCurrent(1)"
				src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/button_right.png" mode="">
			</image>
			<image class="img" v-else src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/button_right1.png"
				mode="" @click="checkTost">
			</image>
		</view>
		<u-popup :show="show" mode="center" :safeAreaInsetBottom="false" round="20" @close="close">
			<view class="show">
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
							再检查一下有没有
						</view>
						<view class="text">
							想要修改的信息吧
						</view>
					</view>
				</view>
				<view class="show_bottom">
					<view class="btn">
						<u-button @click="show=false" type="primary" :plain="true"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="我再看看"></u-button>
					</view>
					<view class="btn1">
						<u-button @click="jump" type="primary"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="我已确认"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<question :show1="show1" @show1Close="show1Close"></question>
		<u-popup :show="show2" mode="center" :closeOnClickOverlay="false" :safeAreaInsetBottom="false" round="20"
			@close="close">
			<view class="show">
				<image class="rby_img1" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/guide_show_bg1.png"
					mode=""></image>
				<view class="show_nav1">
					<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/Vector.png" mode="">
					</image>
					<view class="texts">
						<view class="text">
							记得关闭静音模式哦
						</view>
						<view class="text">
							否则会错过二白妈妈的语音设定指引～
						</view>
					</view>
				</view>
				<view class="show_bottom1">
					<u-button @click="closeShow" type="primary"
						color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
						text="我知道啦"></u-button>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show3" mode="center" :safeAreaInsetBottom="false" round="20">
			<view class="show3">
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
						<u-button @click="show3 = false" type="primary"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="知道啦"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
		<u-datetime-picker ref="datetimePicker" :immediateChange="true" @cancel="" @confirm="sure"
			:formatter="formatter" :show="timeShow" :minDate="31507200000" v-model="time"
			mode="date"></u-datetime-picker>
		<u-picker :show="cityShow" ref="uPicker" keyName="name" :columns="arrList" @confirm="confirm1"
			@cancel="cityShow = false" @change="changeHandler"></u-picker>
	</view>
</template>

<script>
	import {
		uploadAudio,
		generateAudio,
		addAdopt,
		provinces,
		cities,
		districts,
	} from "@/js/request/api.js"
	import question from "../../components/question.vue"
	export default {
		components: {
			question,
		},
		data() {
			return {
				state: 0,
				orderId: "",
				buttonTop: 0,
				current: 1,
				timestamp: Date.now(),
				infos: {
					addressToUser: "",
					city: "浙江省-杭州市-上城区",
					melodyHum: "",
					nickName: "",
					officialName: "",
					orderNumber: "",
					ownerBirthday: "1971-01-01",
					petName: "",
					robotBirthday: "",
					robotCharacter: "",
					robotColour: "",
					styleOfLanguage: "",
					specifyName: "",
				},
				chat_bubbleList: [
					['第一次见面，我该怎么称呼你呢？'],
					['好滴呀!【用户昵称】,', '现在轮到你给二白起名字啦~', '乳名、 学名都得安排上， 悄悄提醒你,', '乳名一旦确定， 就不能修改， 要认真取哦～'],
					['对啦!【用户昵称】,', '你希望【二白乳名】怎么喊你呢？', '是亲切的昵称还是专属暗号？'],
					['嗯～你的想法真不错~', '那快告诉【二白乳名】你现在在哪个城市？', '【二白乳名】会化身小雷达，', '偷偷帮你盯紧天气变化,', '刮风下雨都提前给你报信哦～'],
					['收到！对了对了,', '再悄悄把你的生日告诉【二白乳名】呗～', '说不定ta会给你一些小惊喜哦～'],
					['马上就大功告成啦，接下来,', '请哼一小段旋律呗，2-3秒就好,', '【二白乳名】会把你的声音当成独家珍藏，', '保存在“记忆芯片”里～'],
					['哇，你的声音好好听哎^o^~', '已经来到最后一步了！选两个你喜欢的颜色吧,', '它们会体现在二白Mini的身体上,', '想想就很期待吧?'],
					['其实在你第一次进入小程序界面,', '你就已经和你的二白见过面啦，', '它就偷偷藏在这里…']
				],
				chat_bubbleList1: [
					['第一次见面，我该怎么称呼你呢？'],
					['好滴呀!【用户昵称】,', '现在轮到你给二白起名字啦~', '乳名、 学名都得安排上， 悄悄提醒你,', '乳名一旦确定， 就不能修改， 要认真取哦～'],
					['对啦!【用户昵称】,', '你希望【二白乳名】怎么喊你呢？', '是亲切的昵称还是专属暗号？'],
					['嗯～你的想法真不错~', '那快告诉【二白乳名】你现在在哪个城市？', '【二白乳名】会化身小雷达，', '偷偷帮你盯紧天气变化,', '刮风下雨都提前给你报信哦～'],
					['收到！对了对了,', '再悄悄把你的生日告诉【二白乳名】呗～', '说不定ta会给你一些小惊喜哦～'],
					['马上就大功告成啦，接下来,', '请哼一小段旋律呗，2-3秒就好,', '【二白乳名】会把你的声音当成独家珍藏，', '保存在“记忆芯片”里～'],
					['哇，你的声音好好听哎^o^~', '已经来到最后一步了！选两个你喜欢的颜色吧,', '它们会体现在二白Mini的身体上,', '想想就很期待吧?'],
					['其实在你第一次进入小程序界面,', '你就已经和你的二白见过面啦，', '它就偷偷藏在这里…']
				],
				shili: [
					'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/example.MP3',
					'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/example1.MP3',
					'https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/example2.MP3'
				],
				shiliIndex: 0,
				recorderManager: null,
				luyinState: 0,
				errorState: false,
				btnState: true,
				defaultValue: '330102',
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
				maxSelected: 3,
				icons: [{
					name: "",
					url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/picture.png",
				}, ],
				show: false,
				show1: false,
				show2: true,
				show3: false,
				navHeight: 0,
				bottomSafeHeight: 0,

				timeShow: false,
				checkTime: ['1971', '01', '01'],
				time: 31507200000,

				bofangState: false,
				tempFilePath: '',
				isUploading: false,
				timer: null,
				luyinTime: 0,

				cityShow: false,
				provincesList: [],
				cityList: [],
				districtsList: [],
				arrList: [],
				checkCity: ['浙江省', '杭州市', '上城区'],

				mute: false,
				audioContext: null,
				audioContext1: null,
				audioSrc: '',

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
			var that = this
			this.recorderManager = uni.getRecorderManager();
			// 监听录音结束事件
			this.recorderManager.onStop((res) => {
				console.log("录音结束", res);
				this.tempFilePath = res.tempFilePath;
				this.luyinTime = 0
				clearInterval(this.timer);
				this.updataLuyin()
			});
			// 监听录音错误事件
			this.recorderManager.onError((err) => {
				console.error("录音失败", err);
				this.$msg('录音失败，请稍后重试')
				clearInterval(this.timer);
				this.luyinTime = 0
				this.bofangState = false
				if (err.errMsg.includes('auth')) {
					// 用户拒绝了授权
					uni.showModal({
						title: '提示',
						content: '需要麦克风权限才能录音，请前往设置开启',
						success(res) {
							if (res.confirm) {
								uni.openSetting();
							}
						}
					});
				}
			});
			this.audioContext1 = uni.createInnerAudioContext();
			this.audioContext1.volume = 0.6
			this.audioContext1.obeyMuteSwitch = false
			const systemInfo = uni.getSystemInfoSync();
			const menuButtonInfo = uni.getMenuButtonBoundingClientRect();

			const statusBarHeight = systemInfo.statusBarHeight;
			const titleBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
			const navBarHeight = statusBarHeight + titleBarHeight;
			const bottomSafeHeight = systemInfo.safeAreaInsets?.bottom || systemInfo.windowBottom || 0;
			this.bottomSafeHeight = bottomSafeHeight + 'px'
			this.navHeight = 'calc(100vh - ' + (bottomSafeHeight * 2 + 320) + 'rpx)'

			this.buttonTop = (statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) /
				systemInfo
				.pixelRatio) / 2) + 'px';
			this.provinces()
		},
		onShow() {},
		onHide() {
			clearInterval(this.timer);
			this.luyinTime = 0,
				this.recorderManager.stop();
		},
		onUnload() {
			// 页面卸载时销毁实例
			if (this.audioContext) {
				this.audioContext.destroy();
			}
			if (this.audioContext1) {
				this.audioContext1.destroy();
			}

		},
		methods: {
			checkText(e) {
				const regex = /^[\u4e00-\u9fa5]+$/;
				const regex1 = /^[\u4e00-\u9fa5\a-zA-Z]+$/;
				if (e == 0) {
					if (regex1.test(this.infos.nickNmae)) {
						if (this.infos.nickName.length > 5) {
							this.errorState = true
							this.infos.nickName = ''
						} else {
							if (this.infos.nickName == '') {
								this.btnState = true
							} else {
								this.btnState = false
								this.errorState = false
							}
						}
					} else {
						this.$msg('昵称仅限中/英文~')
					}

				} else if (e == 1) {
					const isValidA = this.validateInputA();
					const isValidB = this.validateInputB();
					this.btnState = !(isValidA && isValidB);
				} else if (e == 3) {
					if (regex1.test(this.infos.nickNmae)) {
						if (this.infos.addressToUser.length > 5) {
							this.errorState = true
							this.infos.addressToUser = ''
						} else {
							if (this.infos.addressToUser == '') {
								this.btnState = true
							} else {
								this.btnState = false
								this.errorState = false
							}
						}
					} else {
						this.$msg('称呼仅限中/英文~')
					}
				}
			},
			validateInputA() {
				if (!this.infos.petName) {
					return false;
				}
				if (!/^[\u4e00-\u9fa5]+$/.test(this.infos.petName)) {
					this.errorState = true
					return false;
				} else {
					this.errorState = false
				}
				if (this.infos.petName.length > 3) {
					this.$msg('乳名最长3个字哦')
					return false;
				}
				return true;
			},

			validateInputB() {
				if (!this.infos.officialName) {
					return false;
				}
				if (!/^[\u4e00-\u9fa5]+$/.test(this.infos.officialName)) {
					this.errorState = true
					return false;
				} else {
					this.errorState = false
				}
				if (this.infos.officialName.length > 5) {
					this.$msg('学名最长5个字哦')
					return false;
				}
				return true;
			},
			checkText1(text) {
				const keywords = ['爸', '妈', '父亲', '母亲', 'mom', 'dad', 'mommy', 'daddy', 'mother', 'father'];

				// 创建正则表达式，使用i标志进行不区分大小写匹配
				const pattern = new RegExp(keywords.join('|'), 'i');

				// 检测文本
				const hasKeyword = pattern.test(text);
				return hasKeyword
			},
			handleInput(e) {
				this.infos.nickName = this.infos.nickName.replace(/\s/g, "")
			},
			handleInput1(e) {
				this.infos.addressToUser = this.infos.addressToUser.replace(/\s/g, "")
			},
			changeCurrent(e) {
				let num = 0
				if (e == 0) {
					num = this.current - 1
					if (num >= 1) {
						this.current -= 1
						this.errorState = false
						this.btnState = false
						this.audioContext.stop()
						this.changeChat()
					} else {
						this.$msg('已经是第一步了哦')
					}
				} else {
					num = this.current + 1
					if (num <= 7) {
						if (this.checkText1(this.infos.nickName)) {
							this.show3 = true
							return
						}
						if (this.checkText1(this.infos.petName)) {
							this.show3 = true
							return
						}
						if (this.checkText1(this.infos.officialName)) {
							this.show3 = true
							return
						}
						if (this.checkText1(this.infos.addressToUser)) {
							this.show3 = true
							return
						}
						this.current += 1
						this.audioSrc = ''
						this.audioContext.src = ''
						this.audioContext.stop()
						this.changeChat()
						if (this.checkState()) {
							this.btnState = true
						} else {
							this.btnState = false
						}
					} else if (num == 8) {
						this.current += 1
						this.btnState = true
						this.audioContext.stop()
					} else {
						this.show = true
					}

				}

				this.errorState = false
				if (this.current == 6) {
					uni.getSetting({
						success(res) {
							if (res.authSetting['scope.record']) {
								console.log('已授权麦克风');
							} else {
								uni.authorize({
									scope: 'scope.record',
									success() {
										console.log('用户已授权麦克风');
										// 授权成功，可以调用录音功能
									},
									fail() {
										console.log('用户拒绝了麦克风授权');
										// 可以提示用户手动开启授权
										uni.showModal({
											title: '提示',
											content: '需要麦克风权限才能录音，请前往设置开启',
											success(res) {
												if (res.confirm) {
													// 打开设置页面
													uni.openSetting();
												}
											}
										});
									}
								});
							}
						},
						fail(err) {
							console.error('获取授权设置失败', err);
						}
					});
				}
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
			checkTost() {
				if (this.current == 8 && this.btnState) {
					this.$msg('完成领养前要先观看完彩蛋视频哦')
				}
			},
			changeChat() {
				if (this.current == 1) {
					this.chat_bubbleList1[this.current - 1] = ['第一次见面，我该怎么称呼你呢？']
				} else if (this.current == 2) {
					let text = this.chat_bubbleList[this.current - 1][0]
					const newText = text.replace(/【[^】]*】/g, this.infos.nickName);
					this.chat_bubbleList1[this.current - 1][0] = newText
				} else if (this.current == 3) {
					let text = this.chat_bubbleList[this.current - 1][0]
					let text1 = this.chat_bubbleList[this.current - 1][1]
					const newText = text.replace(/【[^】]*】/g, this.infos.nickName);
					const newText1 = text1.replace(/【[^】]*】/g, this.infos.petName);
					this.chat_bubbleList1[this.current - 1][0] = newText
					this.chat_bubbleList1[this.current - 1][1] = newText1
				} else if (this.current == 4) {
					let text = this.chat_bubbleList[this.current - 1][1]
					let text1 = this.chat_bubbleList[this.current - 1][2]
					const newText = text.replace(/【[^】]*】/g, this.infos.petName);
					const newText1 = text1.replace(/【[^】]*】/g, this.infos.petName);
					this.chat_bubbleList1[this.current - 1][1] = newText
					this.chat_bubbleList1[this.current - 1][2] = newText1
				} else if (this.current == 5) {
					let text = this.chat_bubbleList[this.current - 1][1]
					const newText = text.replace(/【[^】]*】/g, this.infos.petName);
					this.chat_bubbleList1[this.current - 1][1] = newText
				} else if (this.current == 6) {
					let text = this.chat_bubbleList[this.current - 1][2]
					const newText = text.replace(/【[^】]*】/g, this.infos.petName);
					this.chat_bubbleList1[this.current - 1][2] = newText
				}
				this.generateAudio(this.current - 1, 0, 1)
			},
			checkState() {
				let state = false
				const regex = /^[\u4e00-\u9fa5]+$/;
				if (this.current == 1) {
					if (this.infos.nickName.length > 5) {
						state = true
					} else {
						if (this.infos.nickName == '') {
							state = true
						} else {
							state = false
						}
					}
				}
				if (this.current == 2) {
					if (regex.test(this.infos.officialName)) {
						if (this.infos.officialName.length > 5) {
							state = true
						} else {
							if (this.infos.officialName == '') {
								state = true
							} else {
								if (this.infos.officialName != '') {
									state = false
								}
							}
						}
					} else {
						state = true
					}

				}
				if (this.current == 2) {
					if (regex.test(this.infos.petName)) {
						if (this.infos.petName.length > 3) {
							state = true
						} else {
							if (this.infos.petName == '') {
								state = true
							} else {
								if (this.infos.petName != '') {
									state = false
								}
							}
						}
					} else {
						state = true
					}
				}
				if (this.current == 3) {
					if (this.infos.addressToUser.length > 5) {
						state = true
					} else {
						if (this.infos.addressToUser == '') {
							state = true
						} else {
							state = false
						}
					}
				} else if (this.current == 4) {
					if (this.infos.city == '') {
						state = true
					} else {
						state = false
					}
				} else if (this.current == 5) {
					if (this.infos.ownerBirthday == '') {
						state = true
					} else {
						state = false
					}
				} else if (this.current == 6) {
					if (this.infos.melodyHum == '') {
						state = true
					} else {
						state = false
					}
				} else if (this.current == 7) {
					let arr = []
					for (var i = 0; i < this.colorList.length; i++) {
						if (this.colorList[i].isChecked) {
							arr.push(this.colorList[i].color)
						}
					}
					if (arr.length != 2) {
						state = true
					} else {
						state = false
					}
				}
				return state
			},
			luyin() {
				if (this.luyinState == 0) {
					this.luyinState = 1
					this.audioContext.volume = 0
					this.startRecord()
				} else {
					this.luyinState = 0
					this.stopRecord()
				}
			},
			startRecord() {
				let recordDuration = 0;
				var that = this
				// 开始录音
				// 初始化录音管理器
				this.recorderManager.start({
					format: "mp3", // 录音格式：aac/mp3/wav/pcm
					duration: 3000, // 最长录音时间（秒）
					sampleRate: 44100, // 采样率
					encodeBitRate: 192000, // 编码码率
					frameSize: 50 // 指定帧大小（KB）
				});
				recordDuration = 0;
				clearInterval(this.timer);
				this.luyinTime = 0
				this.bofangState = false

				// 启动计时器，每秒更新时长
				this.timer = setInterval(() => {
					recordDuration++;
					that.luyinTime = recordDuration

					// 可以在这里更新页面数据，例如：this.duration = recordDuration;
				}, 1000);
				this.$msg('开始录音')
			},
			stopRecord() {
				// 停止录音
				this.recorderManager.stop();
				this.$msg('录音已停止')
			},
			bofang() {
				this.audioContext.volume = 0
				this.audioContext.pause();
				this.audioContext.seek(0)
				this.audioContext1.play()
				this.$msg('播放录音')
			},
			async updataLuyin() {
				const base_url = 'https://shop.robot-by.com'
				const base_url1 = 'https://test.rby.show'
				let config = ''
				config = uni.getStorageSync('config')
				if (config == '') {
					config = 'prod'
				}
				this.luyinState = 0
				if (!this.tempFilePath) {
					uni.showToast({
						title: '未获取到录音文件',
						icon: 'none'
					});
					return;
				}

				if (this.isUploading) {
					uni.showToast({
						title: '上传中，请稍候',
						icon: 'none'
					});
					return;
				}

				this.isUploading = true;
				uni.showLoading({
					title: '上传中...',
					mask: true
				});

				try {
					const uploadRes = await new Promise((resolve, reject) => {
						uni.uploadFile({
							url: config == 'prod' ? base_url + '/api/robot/uploadAudio' : base_url1 +
								'/api/robot/uploadAudio',
							filePath: this.tempFilePath,
							name: 'file',
							header: {
								'Authorization': uni.getStorageSync('token'),
								'Content-Type': 'Content-Type: multipart/form-data;'
							},
							formData: {
								userId: uni.getStorageSync('userId'),
								timestamp: this.timestamp // 可附加时间戳防缓存
							},
							success: (res) => resolve(res),
							fail: (err) => reject(err)
						});
					});

					// 处理响应数据
					const response = JSON.parse(uploadRes.data);
					if (response.code === 200) {
						let timestamp = Date.now()
						const newUrl = `${response.data}?time=${timestamp}`
						this.audioContext1.src = ''
						this.infos.melodyHum = `${response.data}`;
						this.audioContext1.src = newUrl;
						this.errorState = false;
						this.btnState = false;
						this.bofangState = true
						uni.showToast({
							title: '录制成功',
							icon: 'success'
						});
						// this.initAudio(1); // 初始化音频（假设是播放逻辑）
					} else {
						throw new Error(response.message || '上传失败');
					}
				} catch (error) {
					console.error('上传异常:', error);
					uni.showToast({
						title: error.message || '上传失败',
						icon: 'error'
					});
				} finally {
					this.isUploading = false;
					uni.hideLoading();
				}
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
				let num = 0
				for (var i = 0; i < this.colorList.length; i++) {
					if (this.colorList[i].isChecked) {
						num += 1
					}
				}
				if (num == 2) {
					this.btnState = false
				} else {
					this.btnState = true
				}
			},
			jump() {
				let lastData = JSON.parse(uni.getStorageSync(this.infos.orderNumber))
				let color = ''
				let arr = []
				for (var i = 0; i < this.colorList.length; i++) {
					if (this.colorList[i].isChecked) {
						arr.push(this.colorList[i].color)
					}
				}
				color = arr.join(",")

				let data = {
					addressToUser: this.infos.addressToUser,
					city: this.infos.city,
					melodyHum: this.infos.melodyHum,
					nickName: this.infos.nickName,
					officialName: this.infos.officialName,
					ownerBirthday: this.infos.ownerBirthday,
					petName: this.infos.petName,
					robotBirthday: lastData.rbyBirthday,
					robotCharacter: lastData.robotKeyword1 + ',' + lastData.robotKeyword2 + ',' + lastData
						.robotKeyword3,
					robotColour: lastData.color + color,
					styleOfLanguage: lastData.styleOfLanguage,
					userId: uni.getStorageSync('userId'),
					orderNumber: this.infos.orderNumber,
					specifyName: lastData.specifyName,
					defaultCatchphrase: lastData.defaultCatchphrase
				}
				uni.setStorageSync(this.infos.orderNumber, JSON.stringify(data))
				uni.redirectTo({
					url: `/packageUser/pages/adopt/contract?orderNumber=${this.infos.orderNumber}&stata=${this.state}&orderId=${this.orderId}`
				})
			},
			generateAudio(e, state, state1) {
				uni.showLoading({
					title: '音频加载中'
				});
				let text = ''
				let texts = ['宝,终于见面啦~我是白妈海薇,', '接下来,让我们一起先花几分钟的时间,', '让你的二白开始认识你吧!', '第一次见面，我该怎么称呼你呢？']
				let texts1 = ['别着急走啊，最后肯定是有彩蛋的,', '其实在你第一次进入小程序界面,', '你就已经和你的二白见过面啦，', '它就偷偷藏在这里….']
				var that = this
				if (e == 0) {
					text = texts.join('')
				} else if (e == 7) {
					text = texts1.join('')
				} else {
					text = this.chat_bubbleList1[e].join('')
				}
				let data = {
					orderNumber: this.infos.orderNumber,
					textContent: text,
				}
				generateAudio(data).then(res => {
					// that.infos.melodyHum = res.data[0]
					if (res.code == 200) {
						if (state == 0) {
							this.audioSrc = ''
							this.audioSrc = res.data[0].audioLink
							this.initAudio(0, state1)
						}
						if (state1 == 0) {
							this.audioContext.stop()
						}
					}
				}).catch(err => {
					console.log(err);
				})
			},
			initAudio(e, state) {
				var that = this
				if (!this.audioContext) {
					this.audioContext = uni.createInnerAudioContext();
					this.audioContext.volume = 0.6
					this.audioContext.obeyMuteSwitch = false
					this.audioContext.src = this.audioSrc;
				} else {
					if (e == 0) {
						this.audioContext.seek(0)
						this.audioContext.src = this.audioSrc;
						this.audioContext.play()
					}
				}
				this.audioContext.onCanplay(() => {
					if (state == 0) {
						that.audioContext.play()
					}
					console.log("音频加载成功");
					uni.hideLoading();
				});
				this.audioContext.onEnded(() => {
					if (that.mute) {
						that.audioContext.volume = 0
					}
				})
				this.audioContext.onError((e) => {
					console.error("音频加载失败", e);
				});

				this.audioContext1.onCanplay(() => {
					console.log("音频加载成功");
					uni.hideLoading();
					if (that.infos.melodyHum != '' && that.current == 6) {
						that.bofangState = true
					}
				});
				this.audioContext1.onEnded(() => {
					if (that.mute) {
						that.audioContext1.volume = 0
					}
				})
				this.audioContext1.onError((e) => {
					console.error("音频加载失败", e);
				});
			},
			rpxToPx(rpx, windowWidth) {
				return (rpx / 750) * windowWidth;
			},
			show1Close(e) {
				this.show1 = e
			},
			sure(data) {
				const date = new Date(data.value);
				const year = date.getFullYear(); // 获取年份
				const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份（0-11，需要+1）
				const day = String(date.getDate()).padStart(2, '0'); // 日（1-31）
				this.infos.ownerBirthday = year + "-" + month + "-" + day
				this.checkTime = [year, month, day]

				if (this.infos.ownerBirthday != '') {
					this.btnState = false
					this.errorState = false
				}
				this.timeShow = false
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
				this.infos.city = ''
				this.checkCity = [e.value[0].name, e.value[1].name, e.value[2].name]
				this.infos.city = e.value[0].name + "-" + e.value[1].name + "-" + e.value[2].name
				if (e.value[1].name == undefined) {
					this.$msg('请先选择市区')
				}
				this.cityShow = false
				this.cityShow = false
				if (this.infos.city != '') {
					this.btnState = false
					this.errorState = false
				}
			},
			cancel() {
				this.timeShow = false
				this.cityShow = false
			},
			close() {
				this.show = false
				this.show2 = false
			},
			returnPage() {
				if (this.state == 0) {
					uni.redirectTo({
						url: '/pages/tabbar/homePage'
					})
				} else {
					uni.reLaunch({
						url: `/packageUser/pages/order/orderDetail?orderId=${this.orderId}`
					})
				}

			},
			isMute() {
				this.mute = !this.mute
				if (this.mute) {
					this.audioContext.volume = 0
				} else {
					this.audioContext.volume = 0.6
				}
			},
			checkVideo() {
				this.btnState = false
			},
			closeShow() {
				this.generateAudio(0, 0, 0)
				this.show2 = false

			},
			example() {
				this.audioContext.pause()
				this.audioContext.seek(0)
				this.audioContext.volume = 0.6
				this.audioContext.src = this.shili[this.shiliIndex];
				this.audioContext.play()
				if (this.shiliIndex < 2) {
					this.shiliIndex += 1
				} else {
					this.shiliIndex = 0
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

		.nav {
			display: flex;
			align-items: center;
			justify-content: space-between;
			flex-direction: column;

			.nav_head {
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				box-sizing: border-box;
				position: relative;

				.question {
					width: 60rpx;
					height: 60rpx;
					position: absolute;
					top: 10rpx;
					right: 20rpx;
				}

				.picture {
					width: 120rpx;
					height: 120rpx;
					margin-bottom: 20rpx;
				}

				.texts {
					display: flex;
					align-items: center;
					font-size: 32rpx;
					margin-bottom: 30rpx;

					.text1 {
						color: #F6D5B4;
					}

					.img {
						width: 30rpx;
						height: 30rpx;
						margin-left: 10rpx;
					}

					.img1 {
						width: 30rpx;
						height: 35rpx;
						margin-left: 10rpx;
					}

					.img2 {
						width: 40rpx;
						height: 50rpx;
					}
				}

				.texts1 {
					display: flex;
					align-items: center;
					font-size: 28rpx;
					color: #FFFFFFCC;

					.text {
						font-size: 30rpx;
						margin-right: 10rpx;
					}

					.right {
						padding: 5rpx 10rpx;
						font-size: 20rpx;
						border-radius: 8rpx;
						color: #FFF;
						background-color: #8c5beb;
					}
				}

				.line {
					width: 100%;
					height: 2rpx;
					background-color: rgba(209, 207, 218, 1);
				}

				.chat_bubble {
					width: 100%;
					padding: 40rpx;
					box-sizing: border-box;
					text-align: center;
					font-size: 30rpx;
					border-radius: 20rpx;
					border: 1rpx solid rgba(255, 255, 255, 0.5);
					position: relative;
					background: linear-gradient(94.12deg, #2A2659 6.02%, rgba(42, 38, 89, 0.2) 109.65%);
					margin-top: 40rpx;
					position: relative;

					.img {
						width: 50rpx;
						height: 20rpx;
						position: absolute;
						top: -20rpx;
						left: calc(50% - 25rpx);
					}
				}

			}

			.nav_footer {
				width: 100%;

				.item {
					.ipt {
						margin-bottom: 30rpx;
						position: relative;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-direction: column;


						.error {
							padding: 20rpx 70rpx;
							box-sizing: border-box;
							text-align: center;
							font-size: 30rpx;
							border-radius: 20rpx;
							border: 1rpx solid rgba(255, 255, 255, 0.5);
							margin-bottom: 30rpx;
							background: #FF84B333;
							color: #FF84B3CC;
							position: relative;

							.img {
								width: 40rpx;
								height: 14rpx;
								position: absolute;
								bottom: -15rpx;
								left: calc(50% - 20rpx);
							}
						}

						::v-deep .u-input {
							width: 100%;
							padding: 36rpx 0 !important;
							border: 2rpx solid rgba(255, 255, 255, 0.5) !important;
							border-radius: 100rpx !important;
							background: linear-gradient(96.08deg, #2A2659 5.83%, rgba(42, 38, 89, 0.2) 106.22%) !important;
						}

						::v-deep .u-input__content__field-wrapper__field {
							color: rgba(255, 255, 255, 0.5) !important;
							text-align: center !important;
						}
					}

					.picker {
						width: 100%;
						background: #000;
					}

					.picker1 {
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
					}

					.luyin {
						display: flex;
						align-items: center;
						justify-content: center;
						flex-direction: column;

						.text {
							width: 340rpx;
							height: 200rpx;
							position: relative;
							margin-bottom: 30rpx;

							.times {
								width: 30rpx;
								text-align: center;
								display: flex;
								align-items: flex-end;
								color: #FFF;
								position: absolute;
								bottom: 30rpx;
								left: calc(50% - 15rpx);

								.num {
									font-size: 40rpx;
									font-weight: 700;
									margin-right: 6rpx;
								}

								.tex {
									font-size: 24rpx;
									font-weight: 400;
								}
							}
						}

						.text1 {
							background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/adopt/luyin_time1.png');
							background-repeat: no-repeat;
							background-size: 100% 100%;
						}

						.img {
							width: 190rpx;
							height: 190rpx;
							margin-bottom: 30rpx;
						}

						.luyinIng {
							display: flex;
							align-items: center;
							justify-content: center;
							flex-direction: column;

							.luyinTime {
								display: flex;
								align-items: flex-end;
								color: #C877FF;
								margin-bottom: 20rpx;

								.txt {
									font-size: 36rpx;
								}

								.txt1 {
									font-size: 26rpx;
								}
							}

							.tet {
								font-size: 30rpx;
								margin-bottom: 20rpx;
							}
						}
					}

					.colorList {
						display: grid;
						grid-row-gap: 15rpx;
						grid-column-gap: 15rpx;
						grid-template-columns: repeat(4, 1fr);
						flex: 1;
						padding: 20rpx 40rpx;
						border-radius: 20rpx;
						border: 1rpx solid rgba(255, 255, 255, 0.5);
						background: linear-gradient(96.08deg, #2A2659 5.83%, rgba(42, 38, 89, 0.2) 106.22%);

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

					.video {
						.vid {
							width: 100%;
							height: 480rpx;
							border-radius: 20rpx;
							border: 1rpx solid #FFFFFF80;
						}
					}

					.text {
						text-align: center;
						font-size: 22rpx;
						color: rgba(255, 255, 255, 0.6);
					}

					.text1 {
						display: flex;
						align-items: center;
						justify-content: center;
						color: #f6d5b4;
						font-size: 24rpx;
						margin-top: 20rpx;

						.img {
							width: 30rpx;
							height: 30rpx;
							margin: 0 10rpx;
						}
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

			.img {
				width: 90rpx;
				height: 90rpx;
			}
		}

		.show {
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

		.show3 {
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