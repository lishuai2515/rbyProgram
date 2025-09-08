<template>
	<view class="content">
		<view class="header" v-if="productId == 1">
			<tricolor class="tricolor" v-if="tricolorState&&infos1.order.giftStatus != 2"></tricolor>
			<view class="header_head">
				<view class="state" :class="infos1.status == 4?'state1':infos1.status == 5?'state2':''">
					{{statusList[infos1.status].statusName}}
				</view>
				<view class="left">
					<image class="icons" v-if="!tricolorState" :src="icons[8].url" mode=""></image>
					<view class="name">
						二白Mini机器人
					</view>
					<view class="orderNumber" v-if="infos1.order.orderNumber != null">
						RBY-{{infos1.order.orderNumber}}
					</view>
					<view class="infos">
						<view class="infos_item" v-for="(item,index) in list" :key="index"
							@click="chooseClick(item,index)">
							<view class="infos_item1">
								<view class="text" :class="item.text == '赠送'?'text3':''">
									{{item.text}}
								</view>
								<view class="shu">

								</view>
								<view class="text1" :class="item.text =='赠送'?'text3':''">
									{{item.text1}}
								</view>
								<view class="text2" v-if="item.text2 != undefined">
									{{item.text2}}
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="right">
					<image class="rby" :src="icons[3].url" mode=""></image>
				</view>

			</view>
			<view class="header_foot" v-if="infos1.order.giftStatus != 1">
				<view class="left">
					实付金额
				</view>
				<view class="right">
					<view class="price">
						￥1599
					</view>
					<view class="price1">
						<!-- ￥{{infos.originalPrice}} -->
						1399
					</view>
				</view>
			</view>
		</view>
		<view class="header" v-if="productId != 1">
			<tricolor class="tricolor" v-if="tricolorState&&infos1.order.giftStatus != 2"></tricolor>
			<view class="header_head">
				<view class="state" v-if="productId == 3"
					:class="infos1.status == 4?'state1':infos1.status == 5?'state2':infos1.status==9||infos1.status==10?'state3':''">
					{{statusList[infos1.status].statusName}}
				</view>
				<view class="state" v-if="productId == 5&&infos1.status != 9"
					:class="infos1.status == 4?'state1':infos1.status == 5?'state2':infos1.status==9||infos1.status==10?'state3':''">
					{{statusList[infos1.status].statusName}}
				</view>
				<view class="state state3" v-if="productId == 5&&infos1.status == 9">
					待支付
				</view>
				<view class="left">
					<image class="icons" v-if="!tricolorState" :src="icons[8].url" mode=""></image>
					<view class="name">
						二白Mini机器人
					</view>
					<view class="orderNumber" v-if="infos1.order.orderNumber != null">
						RBY-{{infos1.order.orderNumber}}
					</view>
					<view class="infos">
						<view class="infos_item" v-for="(item,index) in list1" :key="index"
							@click="chooseClick(item,index)">
							<view class="infos_item1">
								<view class="text">
									{{item.text}}
								</view>
								<view class="shu">

								</view>
								<view class="text1" v-if="item.text1 != undefined">
									{{item.text1}}
								</view>
								<view class="text2" v-if="item.text2 != undefined">
									{{item.text2}}
								</view>
								<view class="text4" v-if="item.text == '发货'">
									<view class="txt" v-if="productId == 3">
										成功支付尾款后，你的发货顺序是
									</view>
									<view class="txt" v-if="productId == 5">
										成功支付后，你的发货顺序是
									</view>
									<view class="num">
										{{item.text3}}
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="right">
					<image class="rby" :src="icons[3].url" mode=""></image>
				</view>

			</view>
		</view>
		<view class="nav">
			<!-- <view class="nav_head" v-if="productId ==1">
				<image class="img" :src="'https://oss.robot-by.com/quanyi.png?time='+timestamp" mode="widthFix"></image>
			</view>
			<view class="image" v-if="imgState&&productId ==1">
				<image @error="checkImg" class="img" :src="'https://oss.robot-by.com/order_detail.png?time='+timestamp"
					mode="widthFix">
				</image>
			</view> -->
			<!-- (0)" -->
			<view class="address" v-if="infos1.addressInfo.id != undefined&&infos1.order.giftStatus != 2">
				<view class="infos">
					<view class="info">
						<view class="name">
							{{infos1.addressInfo.receiverName}}
						</view>
						<view class="phone">
							{{infos1.addressInfo.receiverPhone}}
						</view>
					</view>
					<view class="title">
						{{infos1.addressInfo.id != undefined?infos1.addressInfo.province+infos1.addressInfo.city+infos1.addressInfo.district+infos1.addressInfo.detailAddress:''}}
					</view>
					<view class="title title1"
						v-if="infos1.addressInfo.postcode != undefined||address.postcode != undefined">
						邮政编码:{{infos1.addressInfo.postcode != undefined?infos1.addressInfo.postcode:address.postcode}}
					</view>
					<view class="line"></view>
				</view>
				<view class="right" v-if="infos1.status !=2&&infos1.status !=3&&infos1.status !=4&&infos1.status !=5"
					@click.stop="addressEdit(2)">
					<image class="img" src="https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/edit.png"
						mode=""></image>
					<view class="text">
						编辑
					</view>
				</view>
			</view>
			<view class="address" v-if="infos1.addressInfo.id == undefined&&infos1.order.giftStatus != 2"
				@click="addressEdit(1)">
				<view class="infos">
					<view class="info">
						<view class="name">
							点击去添加收货地址
						</view>
					</view>
					<view class="title">
						你暂时还没有填写任何收货地址哦~
					</view>
					<view class="title title1">
						赶快去填写你的地址吧
					</view>
				</view>
			</view>
			<view class="price" v-if="(productId == 1||productId == 5)&&infos1.order.giftStatus != 1">
				<view class="price_head">
					<view class="text">
						总计需实付金额
					</view>
					<view class="num">
						￥{{productId ==1?'￥1399':infos1.items[0].productPrice}}
					</view>
				</view>
				<view class="price_nav">
					<view class="item" v-if="productId == 1">
						<view class="item_left">
							<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState1.png"
								mode=""></image>
							<view class="text">
								总金额
							</view>
							<view class="num">
								￥1399
							</view>
						</view>
						<view class="item_right">
							<view class="text">
								已支付
							</view>

						</view>
					</view>
					<view class="item" v-if="productId == 5">
						<view class="item_left">
							<image class="img" v-if="infos1.status==1||infos1.status==7"
								src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState1.png" mode=""></image>
							<image class="img" v-else src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState.png"
								mode=""></image>
							<view class="text">
								总金额
							</view>
							<view class="num">
								￥{{infos1.items[0].productPrice}}
							</view>
						</view>
						<view class="item_right">
							<view class="text" v-if="infos1.status == 1||infos1.status == 7">
								已支付
							</view>
							<view class="text1" v-else>
								未支付
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="price" v-if="productId == 3&&infos1.order.giftStatus != 1">
				<view class="price_head">
					<view class="text">
						总计需实付金额
					</view>
					<view class="num">
						￥1499
					</view>
				</view>
				<view class="price_nav">
					<view class="item">
						<view class="item_left">
							<image class="img"
								v-if="infos1.status == 6||infos1.status == 1||infos1.status == 7||infos1.status == 8||infos1.status==10"
								src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState1.png" mode=""></image>
							<image class="img" v-else src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState.png"
								mode=""></image>
							<view class="text">
								定金
							</view>
							<view class="num">
								￥100
							</view>
						</view>
						<view class="item_right">
							<view class="text"
								v-if="infos1.status == 6||infos1.status == 1||infos1.status == 7||infos1.status == 8 ||infos1.status==10">
								已支付
							</view>
							<view class="text1" v-else>
								未支付
							</view>
						</view>
					</view>
					<view class="line"></view>
					<view class="item">
						<view class="item_left">
							<image class="img" v-if="infos1.status == 7||infos1.status == 1"
								src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState1.png" mode=""></image>
							<image class="img" v-else src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/payState.png"
								mode=""></image>
							<view class="text">
								尾款
							</view>
							<view class="num">
								￥1399
							</view>
						</view>
						<view class="item_right">
							<view class="text" v-if="infos1.status == 7||infos1.status == 1">
								已支付
							</view>
							<view class="text1" v-else>
								未支付
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="gift" @click="jumpToGift(1)" v-if="infos1.order.giftStatus != null&&giftList.length>0">
				<view class="gift_head" :class="giftList[0].status==2||giftList[0].status==3?'gift_head1':''">
					<view class="text">
						礼物状态：
					</view>
					<view class="num" v-if="infos1.order.giftStatus != 2">
						{{giftList[0].status==0?'已送出':giftList[0].status==1?'已接收':giftList[0].status==2||giftList[0].status==3?'已失效':''}}
					</view>
					<view class="num" v-if="infos1.order.giftStatus == 2">
						已送出
					</view>
					<image v-if="giftList[0].status==0||giftList[0].status==1" class="img"
						src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/gift2.png" mode="">
					</image>
					<image v-if="giftList[0].status==2||giftList[0].status==3" class="img"
						src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/gift4.png" mode="">
					</image>
				</view>
				<view class="gift_nav">
					<view class="item" v-if="infos1.order.giftStatus != 1">
						<view class="item_left">
							<view class="image">
								<image v-if="giftList[0].receiverWxAvatar != null" class="img"
									:src="giftList[0].receiverWxAvatar" mode=""></image>
							</view>
							<view class="text text1" v-if="giftList[0].receiverWxNickname != null">
								{{giftList[0].receiverWxNickname}}
							</view>
						</view>
						<view class="item_right">
							<view class="text" v-if="giftList[0].status !=1">
								{{giftList[0].status==0?'待领取':giftList[0].status==2?'超时未领取':giftList[0].status==3?'已失效':''}}
							</view>
							<view class="text1" v-else>
								{{giftList[0].receiveTime}} 已领取
							</view>
						</view>
					</view>
					<view class="item" v-if="infos1.order.giftStatus == 1">
						<view class="item_left">
							<view class="text">
								来自
							</view>
							<view class="image">
								<image v-if="giftList[0].senderWxAvatar != null" class="img"
									:src="giftList[0].senderWxAvatar" mode=""></image>
							</view>
							<view class="text text1" v-if="giftList[0].senderWxNickname != null">
								{{giftList[0].senderWxNickname}}
							</view>
						</view>
						<view class="item_right">
							<view class="text" v-if="giftList[0].status !=1">
								{{giftList[0].status==0?'待领取':giftList[0].status==2?'超时未领取':giftList[0].status==3?'已失效':''}}
							</view>
							<view class="text1" v-else>
								{{giftList[0].receiveTime}} 已领取
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="give"
				v-if="infos1.order.giftStatus != null&&infos1.order.giftStatus != 2&&giftList[0].status != 1">
				<view class="give_right" @click="jumpToGift(0)">
					<view class="left">
						<image class="img" src="https://rby-shop.oss-cn-hangzhou.aliyuncs.com/donate/gift5.png" mode="">
						</image>
					</view>
					<view class="right">
						赠送给朋友
					</view>
				</view>
			</view>
		</view>
		<view class="footer" v-if="productId == 1&&infos1.order.giftStatus != 2">
			<view class="btn">
				<u-button v-if="infos1.status ==1||infos1.status ==2||infos1.status ==3" shape="circle"
					@click="jumpToProgress" text="进度"></u-button>
			</view>
			<view class="btn5" v-if="infos1.items[0].adoptStatus == 0&&infos1.order.status == 1">
				<u-button color="#A83FFF" type="primary" shape="circle" @click="adopt" text="领养你的二白"></u-button>
			</view>
			<view class="btn1" v-if="infos1.items[0].adoptStatus == 1&&infos1.order.status == 1">
				<u-button type="primary" shape="circle" @click="jumpToShare" text="查看我的二白"></u-button>
			</view>
		</view>
		<view class="footer" v-if="productId != 1&&infos1.order.giftStatus != 2">
			<view class="btn1" v-if="infos1.status == 9&&productId==3">
				<u-button type="primary" shape="circle" @click="buy(0)" text="支付定金￥100"></u-button>
			</view>
			<view class="btn1" v-if="infos1.status == 9&&productId==5">
				<u-button type="primary" shape="circle" @click="buy(0)" text="立即支付"></u-button>
			</view>
			<view class="btn">
				<u-button v-if="infos1.status ==1||infos1.status ==2||infos1.status ==3||infos1.status ==7"
					shape="circle" @click="jumpToProgress" text="进度"></u-button>
				<u-button v-else shape="circle" @click="show = true" text="售后"></u-button>
			</view>
			<view class="btn1"
				v-if="infos1.items[0].adoptStatus == 1&&(infos1.order.status == 1||infos1.order.status == 7)&&infos1.order.orderNumber != null">
				<u-button type="primary" shape="circle" @click="jumpToShare" text="查看我的二白"></u-button>
			</view>
			<view class="btn5"
				v-if="infos1.items[0].adoptStatus == 0&&(infos1.order.status == 1||infos1.order.status == 7)&&infos1.order.orderNumber != null">
				<u-button color="#A83FFF" type="primary" shape="circle" @click="adopt" text="领养你的二白"></u-button>
			</view>
			<view class="btn1" v-if="infos1.status == 1&&infos1.order.orderNumber == null">
				<u-button type="primary" shape="circle" @click="jumpToProgress" text="订单进度"></u-button>
			</view>
			<view class="btn1" v-if="infos1.status == 7&&infos1.order.orderNumber == null">
				<u-button type="primary" shape="circle" @click="jumpToProgress" text="订单进度"></u-button>
			</view>
			<view class="btn2 btn4" v-if="infos1.status == 8">
				<u-button type="primary" @click="show1 = true" shape="circle" text="超时未支付订单关闭"></u-button>
			</view>
			<view class="btn1 btn3" v-if="infos1.preSaleTimingInfo.canPay&&infos1.status == 10" @click="buy(1)">
				<view class="text">
					尾款￥1399 立即支付
				</view>
				<view class="tex">
					<view class="text">
						距结束:
					</view>
					<u-count-down :time="downTime" format="DD:HH:mm:ss" autoStart millisecond @change="onChange">
						<view class="time">
							<text class="time__item">{{ timeData.days }}天</text>
							<text class="time__item">{{ timeData.hours>9?timeData.hours:'0'+timeData.hours}}时</text>
							<text
								class="time__item">{{ timeData.minutes>9?timeData.minutes:"0"+timeData.minutes }}分</text>
							<text
								class="time__item">{{ timeData.seconds>9?timeData.seconds:"0"+timeData.seconds }}秒</text>
						</view>
					</u-count-down>
				</view>
			</view>
			<view class="btn2 btn4" v-if="infos1.status == 6">
				<u-button @click="btnClick(0)" type="primary" shape="circle" :text="infos1.buttonText"></u-button>
			</view>

		</view>
		<u-popup :show="show" round="20" :safeAreaInsetBottom="false" mode="center" @close="close">
			<view class="show">
				<image class="rby_img" :src="'https://oss.robot-by.com/rby_img3.png?time='+timestamp" mode=""></image>
				<view class="show_nav">
					<image show-menu-by-longpress class="img" :src="serviceState==0?icons[6].url:icons[7].url" mode="">
					</image>
					<view class="text">
						长按识别添加客服小助手
					</view>
				</view>
			</view>
		</u-popup>
		<u-popup :show="show1" mode="center" :safeAreaInsetBottom="false" round="20">
			<view class="show1">
				<view class="show_nav">
					<view class="title">
						订单提醒
					</view>
					<view class="texts">
						<view class="text">
							当前订单已超时未支付
						</view>
						<view class="text">
							是否重启支付？
						</view>

					</view>
				</view>
				<view class="show_bottom show_bottom1">
					<view class="btn">
						<u-button @click="show1 = false" type="primary" :plain="true"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="取消"></u-button>
					</view>
					<view class="btn1">
						<u-button @click="buy(1)" type="primary"
							color="linear-gradient(270deg, #EB72C2 5.11%, #8C5BEB 100%)" shape="circle"
							text="重启支付"></u-button>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		getOrderDetail,
		final,
		repay,
		deposit,
		getDefault,
		getAdoptPoster,
		giftOrder,
		create,
		canGift
	} from '../../../js/request/api'
	import tricolor from "@/components/tricolor/index.vue"
	export default {
		components: {
			tricolor
		},
		data() {
			return {
				productId: 1,
				orderId: "",
				timestamp: '',
				infos: {
					receiverName: '',
					receiverAddress: '',
					receiverPhone: "",
					status: 0,
				},
				infos1: {
					order: {
						giftStatus: undefined,
					}
				},
				giftList: [],
				address: "",
				preSaleTimingInfo: {},
				timeData: {},
				statusList: [],
				list: [{
						text: '版本',
						text1: 'Mini2025创始版'
					},
					{
						text: '颜色',
						text1: '二白本白'
					},
					{
						text: '配饰',
						text1: '萌新户外服 标准版'
					},
					{
						text: '优惠',
						text1: '创始版限时立减',
						text2: '-￥200'
					},
					{
						text: '折扣',
						text1: '会员费用抵扣',
						text2: '-￥0'
					},
					{
						text: '订单',
						text1: ''
					},
					{
						text: '时间',
						text1: ''
					},
					{
						text: '赠送',
						text1: '价值499创始大礼包'
					},
				],
				list1: [{
						text: '版本',
						text1: 'Mini2025限定版'
					},
					{
						text: '颜色',
						text1: '二白本白'
					},
					{
						text: '配饰',
						text1: '萌新户外服 标准版'
					},
					{
						text: '锁单',
						text1: '预订定金',
						text2: '-￥100'
					},
					{
						text: '优惠',
						text1: '尾款享折扣',
						text2: '-￥100'
					},
					{
						text: '订单',
						text1: ''
					},
					{
						text: '时间',
						text1: ''
					},
					{
						text: '状态',
						text1: '二白的数字空间正在构建中（等待领养后开放）'
					},
					{
						text: '发货',
						text3: '',
					}
				],

				icons: [{
						name: "流量",
						text: "流量畅享",
						text1: "2GB/月",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/流量.png"
					},
					{
						name: "对话",
						text: "对话时长",
						text1: "3600分钟/月",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/对话.png"
					},
					{
						name: "电机",
						text: "维修服务",
						text1: "伺服电机",
						text2: "一年免费换新",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/电机.png"
					}, {
						name: "rby_img",
						text: "二白形象",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rby_img.png"
					},
					{
						name: "paid",
						text: "已支付",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/paid.png"
					},
					{
						name: "rby_img3",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/rby_img3.png"
					},
					{
						name: "wx",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/wx.png"
					},
					{
						name: "dy",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/dy.png"
					},
					{
						name: "bg_dian",
						url: "https://robot-rby.oss-cn-hangzhou.aliyuncs.com/rbyProgram/img/bg_dian.png"
					},
					{
						name: "no_bg",
						url: "https://rby-shop.oss-cn-hangzhou.aliyuncs.com/no_bg.png"
					}
				],
				show: false,
				show1: false,
				imgState: true,
				btnState: 0,
				downTime: 0,
				serviceState: 0,
				visitsCount: 0,
				tricolorState: false,
			}
		},

		onLoad(option) {
			this.timestamp = Date.now();
			if (option.orderId != undefined) {
				this.orderId = option.orderId
				this.init()
			}
			if (uni.getStorageSync('platform') == 'wx') {
				this.serviceState = 0
			} else {
				this.serviceState = 1
			}
		},
		onShow() {
			var visitsCount = this.visitsCount;
			if (visitsCount > 0) {
				this.init();
			}
			this.visitsCount = visitsCount + 1;
		},
		methods: {
			init() {
				this.getOrderDetail()
				this.giftOrder()
			},
			getOrderDetail() {
				let data = {
					orderId: this.orderId
				}
				getOrderDetail(data).then(res => {
					if (res.code == 200) {
						this.productId = Number(res.data.items[0].productId)
						this.infos = res.data.order
						this.infos1 = res.data
						this.statusList = res.data.statusList
						this.preSaleTimingInfo = res.data.preSaleTimingInfo
						let nowTime = Date.now();
						if (this.productId == 1) {
							for (var i = 0; i < this.list.length; i++) {
								if (this.list[i].text == '订单') {
									this.list[i].text1 = this.infos.orderNo
								}
								if (this.list[i].text == '时间') {
									this.list[i].text1 = this.infos.createTime
								}

							}
							for (var i = 0; i < this.list.length; i++) {
								if (this.infos.giftStatus == 1) {
									if (this.list[i].text == '优惠') {
										this.list.splice(i, 1);
									}
									if (this.list[i].text == '折扣') {
										this.list.splice(i, 1);
									}
								}
							}
						}
						if (this.productId == 3) {
							if (this.preSaleTimingInfo.finalPayStartTime > nowTime) {
								this.downTime = Number(this.preSaleTimingInfo.finalPayStartTime) - Number(nowTime)
								this.btnState = 0
							} else {
								if (this.preSaleTimingInfo.finalPayEndTime > nowTime) {
									this.downTime = Number(this.preSaleTimingInfo.finalPayEndTime) - Number(
										nowTime)
									this.btnState = 1
								} else {
									if (this.preSaleTimingInfo.finalPayDeadline > nowTime) {
										this.downTime = Number(this.preSaleTimingInfo.finalPayDeadline) - Number(
											nowTime)
										this.btnState = 2
									}
								}
							}
							for (var i = 0; i < this.list1.length; i++) {
								if (this.list1[i].text == '订单') {
									this.list1[i].text1 = this.infos.orderNo
								}
								if (this.list1[i].text == '时间') {
									this.list1[i].text1 = this.infos.createTime
								}
								if (this.list1[i].text == '发货') {
									this.list1[i].text3 = res.data.shipSequenceInfo.message
								}
							}
							for (var i = 0; i < this.list1.length; i++) {
								if (this.infos1.order.giftStatus == 1) {
									if (this.list1[i].text == '锁单') {
										this.list1.splice(i, 1);
									}
									if (this.list1[i].text == '优惠') {
										this.list1.splice(i, 1);
									}
								}
								if (this.infos1.status == 9) {
									if (this.list1[i].text === '状态') {
										this.list1.splice(i, 1);
									}
									if (this.list1[i].text === '发货') {
										this.list1.splice(i, 1);
									}
								}
							}
							if (this.infos1.status == 4) {
								this.list1.pop();
							}
						}
						if (this.productId == 5) {
							for (var i = 0; i < this.list1.length; i++) {
								if (this.list1[i].text == '订单') {
									this.list1[i].text1 = this.infos.orderNo
								}
								if (this.list1[i].text == '时间') {
									this.list1[i].text1 = this.infos.createTime
								}
								if (this.list1[i].text == '发货') {
									this.list1[i].text3 = res.data.shipSequenceInfo.message
								}
							}
							for (var i = 0; i < this.list1.length; i++) {
								if (this.list1[i].text === '锁单') {
									this.list1.splice(i, 1);
								}
								if (this.infos1.status == 9) {
									if (this.list1[i].text === '状态') {
										this.list1.splice(i, 1);
									}
									if (this.list1[i].text === '发货') {
										this.list1.splice(i, 1);
									}
								}
								if (this.list1[i].text === '优惠') {
									if (this.infos1.order.giftStatus == 1) {
										this.list1.splice(i, 1);
									} else {
										this.list1[i].text1 = '限定版限时立减'
									}
								}
							}
						}
						if (this.infos1.items[0].adoptStatus == 1) {
							this.getAdoptPoster(this.infos1.order.orderNumber)
						}
						this.$forceUpdate()
					} else {
						this.$msg("系统异常，请稍后重试")
						setTimeout(() => {
							uni.navigateBack()
						}, 1500)
					}
				}).catch(err => {
					console.log(err);
				})
			},
			giftOrder() {
				let data = {
					orderId: this.orderId
				}
				giftOrder(data).then(res => {
					if (res.code == 200) {
						this.giftList = res.data
					}
				}).catch(err => {
					console.log(err);
				})
			},
			getDefault() {
				getDefault().then(res => {
					if (res.code == 200) {
						this.address = res.data
					} else {
						this.address = ''
					}
				}).catch(err => {
					console.log(err);
				})
			},
			getAdoptPoster(orderNumber) {
				let data = {
					orderNumber: String(orderNumber)
				}
				getAdoptPoster(data).then(res => {
					if (res.code == 200) {
						this.colors =
							uni.setStorageSync('colors', res.data.robotColour.split(','))
						this.tricolorState = true
					}
				}).catch(err => {
					console.log(err);
				})
			},
			repay() {
				let data = {
					orderId: this.infos.id
				}
				repay(data).then(res => {
					if (res.data.code == 200) {

					}
				}).catch(err => {
					console.log(err);
				})
			},
			jumpToProgress() {
				uni.navigateTo({
					url: `/packageUser/pages/order/progress?orderId=${this.orderId}`
				})
			},
			adopt() {
				uni.navigateTo({
					url: `/packageUser/pages/adopt/history?orderNumber=${this.infos1.order.orderNumber}&orderId=${this.infos.id}&state=1`
				})
			},
			jumpToShare() {
				uni.navigateTo({
					url: `/packageUser/pages/adopt/share?orderNumber=${this.infos1.order.orderNumber}&orderId=${this.infos.id}&state=1`
				})
			},
			addressEdit(e) {
				if (e == 1) {
					if (this.infos1.status == 2 || this.infos1.status == 3 || this.infos1.status == 4 || this.infos1
						.status == 5) {
						this.$msg('当前订单状态不支持修改地址，请联系客服')
						return
					} else {
						uni.navigateTo({
							url: `/packageUser/pages/address/address?orderId=${this.orderId}&state=2`
						})
					}
				} else {
					uni.navigateTo({
						url: `/packageUser/pages/address/add?id=${this.infos1.addressInfo.id}&state=2`
					})
				}
			},
			jumpToGift(e) {
				if (e == 0) {
					let data = {
						orderId: this.orderId
					}
					canGift(data).then(res => {
						if (res.code == 200 && res.data) {
							uni.navigateTo({
								url: `/packageUser/pages/donate/giftNotice?orderId=${this.orderId}&state=${e}`
							})
						} else {
							this.$msg('该订单不可赠送')
						}
					}).catch(err => {
						console.log(err);
					})
				} else {
					uni.navigateTo({
						url: `/packageUser/pages/donate/giftNotice?orderId=${this.orderId}&state=${e}`
					})
				}
			},
			buy(e) {
				var that = this
				let addressId = ''
				// if (this.infos1.status != 0 || this.info.status == 9) {
				// 	if (this.infos.addressId == null) {
				// 		if (this.address.id == undefined) {
				// 			this.$msg('请先填写地址信息')
				// 			return
				// 		} else {
				// 			addressId = this.address.id
				// 		}
				// 	} else {
				// 		addressId = this.infos.addressId
				// 	}
				// }
				if (e == 0) {
					let data = {
						orderId: this.infos.id,
						paymentMethod: uni.getStorageSync('platform') == 'wx' ? 'WECHAT' : 'DOUYIN'
					}
					repay(data).then(res => {
						if (res.code == 200) {
							if (uni.getStorageSync('platform') == 'wx') {

								uni.requestPayment({
									provider: 'wxpay',
									timeStamp: String(res.data.wechatPayParams.timeStamp),
									nonceStr: res.data.wechatPayParams.nonceStr,
									package: res.data.wechatPayParams.packageValue,
									signType: res.data.wechatPayParams.signType,
									paySign: res.data.wechatPayParams.paySign,
									success: (result) => {
										let url = ''
										if (this.productId == 3) {
											url =
												`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=${100}&productId=${this.productId}&state=1`
										} else if (this.productId == 5) {
											url =
												`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=1499&productId=${this.productId}&state=3`
										}
										uni.redirectTo({
											url: url
										});
									},
									fail: (err) => {
										that.$msg("您取消了支付");
										return false;
									}
								});
							} else {
								uni.requestPayment({
									provider: 'toutiao',
									orderInfo: {
										order_id: res.data.data.order_id,
										order_token: res.data.data.order_token,
									},
									service: 5,
									success: function(res) {
										if (res.code === 0) {
											let url = ''
											if (this.productId == 3) {
												url =
													`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=${100}&productId=${this.productId}&state=1`
											} else if (this.productId == 5) {
												url =
													`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=1499&productId=${this.productId}&state=3`
											}
											uni.redirectTo({
												url: url
											});
										} else {
											this.$msg('支付失败')
											console.log('支付未完成，状态码:', res.code)
										}
									},
									fail: (err) => {
										console.log(err);
										that.$msg("您取消了支付");
										return false;
									}
								});
							}
						} else {
							uni.showToast({
								title: res.message,
								duration: 3000
							})
						}
					}).catch(err => {
						console.log(err);
					})
				} else if (e == 1) {
					let data = {
						parentOrderId: Number(this.orderId),
						// addressId: addressId,
						paymentMethod: "WECHAT"
					}
					final(data).then(res => {
						if (res.code == 200) {
							if (uni.getStorageSync('platform') == 'wx') {
								uni.requestPayment({
									provider: 'wxpay',
									timeStamp: String(res.data.wechatPayParams.timeStamp),
									nonceStr: res.data.wechatPayParams.nonceStr,
									package: res.data.wechatPayParams.packageValue,
									signType: res.data.wechatPayParams.signType,
									paySign: res.data.wechatPayParams.paySign,
									success: (result) => {
										let url = ''
										if (this.productId == 3) {
											url =
												`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=${100}&productId=${this.productId}&state=1`
										} else if (this.productId == 5) {
											url =
												`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=1499&productId=${this.productId}&state=3`
										}
										uni.redirectTo({
											url: url
										});
									},
									fail: (err) => {
										that.$msg("您取消了支付");
										return false;
									}
								});
							}
						} else {
							uni.requestPayment({
								provider: 'toutiao',
								orderInfo: {
									order_id:  res.data.data.order_id,
									order_token:  res.data.data.order_token,
								},
								service: 5,
								success: function(res) {
									if (res.code === 0) {
										let url = ''
										if (this.productId == 3) {
											url =
												`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=${100}&productId=${this.productId}&state=1`
										} else if (this.productId == 5) {
											url =
												`/packageUser/pages/order/success?orderId=${res.data.orderId}&price=1499&productId=${this.productId}&state=3`
										}
										uni.redirectTo({
											url: url
										});
									} else {
										this.$msg('支付失败')
										console.log('支付未完成，状态码:', res.code)
									}
								},
								fail: (err) => {
									console.log(err);
									that.$msg("您取消了支付");
									return false;
								}
							});
						}
					}).catch(err => {
						console.log(err);
					})
				}
			},
			checkImg() {
				this.imgState = false
			},
			close() {
				this.show = false
				// console.log('close');
			},
			btnClick(e) {
				if (e == 0) {
					this.$msg('尾款支付还未开始')
				} else {
					this.$msg('超时未支付尾款订单关闭，请联系客服')
				}
			},
			onChange(e) {
				this.timeData = e
			},
			chooseClick(data, index) {
				if (data.text == '订单') {
					this.fuzhi(index)
				}
			},
			fuzhi(e) {
				let text = ''
				if (this.productId == 1) {
					text = this.list[e].text1
				} else {
					text = this.list1[e].text1
				}
				uni.setClipboardData({
					data: text, // 要复制的文本
					success: () => {
						this.$msg('复制成功')
					},
					fail: (err) => {
						this.$msg('复制失败')
					}
				});
			},

		}
	}
</script>


<style lang="scss" scoped>
	.content {
		overflow-x: hidden;
		position: relative;

		.tricolor {
			position: absolute;
			top: -280rpx;
			left: 0;
			z-index: 1;
		}

		.header {

			border-radius: 40rpx;
			border: 1px solid rgba(255, 255, 255, 0.35);
			box-sizing: border-box;
			background-color: #1f1d2b;
			position: relative;
			margin-bottom: 60rpx;

			.state {
				width: 200rpx;
				height: 60rpx;
				line-height: 60rpx;
				text-align: center;
				font-size: 26rpx;
				font-weight: bold;
				background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/paid.png');
				background-repeat: no-repeat;
				background-size: 100% 100%;
				position: absolute;
				left: 0;
				top: 0;
				color: #000;
			}

			.state1 {
				background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/paid1.png');
			}

			.state2 {
				background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/paid2.png');
			}

			.state3 {
				width: 250rpx;
				background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/paid3.png');
			}

			.header_head {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 0 40rpx;
				padding-bottom: 50rpx;
				position: relative;

				.left {
					padding-top: 100rpx;
					position: relative;

					.icons {
						width: 295rpx;
						height: 275rpx;
						position: absolute;
						left: 40rpx;
						top: -60rpx;
					}

					.name {
						font-size: 46rpx;
						font-weight: 600;
						margin-bottom: 20rpx;
					}

					.orderNumber {
						width: 200rpx;
						height: 50rpx;
						line-height: 50rpx;
						background-image: url('https://rby-shop.oss-cn-hangzhou.aliyuncs.com/no_bg.png');
						background-repeat: no-repeat;
						background-size: 100% 100%;
						margin-bottom: 40rpx;
						text-align: center;
						font-size: 28rpx;
						font-weight: bold;
						color: #000;
					}

					.infos {
						.infos_item {
							.infos_item1 {
								display: flex;
								align-items: center;
								margin-bottom: 20rpx;
								font-size: 22rpx;

								.text {
									font-weight: 250;
									color: #d3d6da;
								}

								.shu {
									height: 20rpx;
									border: 1px solid #d3d6d9;
									margin: 0 10rpx;
								}

								.text1 {
									font-weight: 400;
									color: #d3d6d9;
									margin-right: 10rpx;
								}

								.text3 {
									color: #c187f8;
								}

								.text4 {
									display: flex;
									align-items: center;
									color: #d3d6d9;

									.num {
										color: #7ece65;
									}
								}
							}
						}
					}
				}

				.right {
					position: absolute;
					top: 40rpx;
					right: 20rpx;

					.rby {
						width: 230rpx;
						height: 386rpx;
					}
				}

			}

			.header_foot {
				height: 110rpx;
				border-bottom-left-radius: 40rpx;
				border-bottom-right-radius: 40rpx;
				background-color: #1e304a;
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 0 40rpx;
				box-sizing: border-box;

				.left {
					font-size: 26rpx;
				}

				.right {
					display: flex;
					align-items: center;

					.price {
						font-size: 38rpx;
						color: #d2d5da;
						margin-right: 10rpx;
						position: relative;
					}

					.price::after {
						content: "";
						position: absolute;
						top: 50%;
						left: -5%;
						right: -5%;
						height: 4px;
						background-color: #92f77f;
						transform: rotate(170deg);
					}

					.price1 {
						font-size: 56rpx;
						color: #92f77f;
					}
				}
			}
		}

		.nav {
			margin-bottom: 200rpx;

			.nav_head {
				width: 100%;

				.img {
					width: 100%;
				}
			}

			.address {
				border: 1rpx solid rgba(255, 255, 255, 0.35);
				border-radius: 40rpx;
				padding: 40rpx;
				padding-bottom: 30rpx;
				margin-bottom: 40rpx;
				box-sizing: border-box;
				background-color: #1e1d29;
				display: flex;
				align-items: flex-end;
				justify-content: space-between;

				.infos {
					.info {
						display: flex;
						align-items: center;
						margin-bottom: 15rpx;

						.name {
							font-size: 32rpx;
							font-weight: 700;
							margin-right: 20rpx;
						}

						.phone {
							font-size: 26rpx;
						}
					}

					.title {
						font-size: 22rpx;
						color: #FFFFFFCC;
					}

					.title1 {
						margin-bottom: 20rpx;
					}

				}

				.right {
					display: flex;
					align-items: center;

					.img {
						width: 20rpx;
						height: 20rpx;
						margin-right: 10rpx;
					}

					.text {
						font-size: 22rpx;
						color: #d4d3d9;
					}
				}
			}

			.price {
				width: 100%;
				border-radius: 40rpx;
				margin-bottom: 30rpx;

				.price_head {
					height: 80rpx;
					padding: 0 50rpx;
					font-size: 26rpx;
					display: flex;
					align-items: center;
					border-top-left-radius: 40rpx;
					border-top-right-radius: 40rpx;
					background: #213259;

					.text {
						font-weight: 100;
					}

					.num {
						font-weight: bold;
					}
				}

				.price_nav {
					padding: 0 50rpx;
					background-color: #201f31;
					border-bottom-left-radius: 40rpx;
					border-bottom-right-radius: 40rpx;

					.item {
						padding: 30rpx 0;
						display: flex;
						align-items: center;
						justify-content: space-between;

						.item_left {
							display: flex;
							align-items: center;

							.img {
								width: 22rpx;
								height: 22rpx;
							}

							.text {
								font-size: 22rpx;
								margin-left: 15rpx;
							}

							.num {
								font-size: 32rpx;
								font-weight: bold;
							}
						}

						.item_right {
							font-size: 26rpx;

							.text {
								color: #96fa74;
							}

							.text1 {
								color: #ff6b3a;
							}
						}
					}

					.line {
						width: 100%;
						height: 1rpx;
						background-color: #585766;
					}
				}
			}

			.give {
				display: flex;
				align-items: center;
				justify-content: flex-end;

				.give_right {
					width: 300rpx;
					height: 80rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;
					background: #202b1c;
					border: 2rpx solid #7CFF51;
					border-radius: 100rpx;
					margin-bottom: 30rpx;
					padding: 0 10rpx;

					.left {
						background-color: #08061B;
						border-radius: 100rpx;
						padding: 10rpx;

						.img {
							width: 40rpx;
							height: 40rpx;
						}
					}

					.right {
						font-size: 30rpx;
						margin-right: 50rpx;
					}
				}
			}

			.gift {
				width: 100%;
				border-radius: 40rpx;
				margin-bottom: 30rpx;

				.gift_head {
					height: 80rpx;
					padding: 0 50rpx;
					font-size: 26rpx;
					display: flex;
					align-items: center;
					border-top-left-radius: 40rpx;
					border-top-right-radius: 40rpx;
					background-color: #213259;
					position: relative;

					.text {
						font-weight: 100;
					}

					.num {
						font-weight: bold;
					}

					.img {
						width: 77rpx;
						height: 75rpx;
						position: absolute;
						right: 46rpx;
						bottom: -8rpx;
					}
				}

				.gift_head1 {
					background-color: #C4C4C426;
				}

				.gift_nav {
					padding: 0 30rpx;
					background-color: #201f31;
					border-bottom-left-radius: 40rpx;
					border-bottom-right-radius: 40rpx;

					.item {
						padding: 40rpx 0;
						display: flex;
						align-items: center;
						justify-content: space-between;

						.item_left {
							display: flex;
							align-items: center;

							.image {
								width: 70rpx;
								height: 70rpx;
								background-color: #223259;
								border-radius: 100rpx;
								margin: 0 10rpx;

								.img {
									width: 70rpx;
									height: 70rpx;
									border-radius: 100rpx;
								}
							}


							.text {
								font-size: 22rpx;
							}

							.text1 {
								width: 100rpx;
								white-space: nowrap;
								overflow: hidden;
								text-overflow: ellipsis;
							}
						}

						.item_right {
							font-size: 26rpx;

							.text {
								color: #FFF;
							}

							.text1 {
								color: #96fa74;
							}
						}
					}
				}
			}
		}

		.footer {
			width: calc(100% - 60rpx);
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin: 30rpx 0;
			position: fixed;
			bottom: 50rpx;
			left: 30rpx;

			::v-deep .u-button__text {
				font-size: 42rpx !important;
			}

			.btn {
				::v-deep .u-button {
					width: 200rpx !important;
					height: 110rpx !important;
					background-color: #22213a !important;
					border: 1px solid #2186FD !important;
					color: #2186FD !important;
				}
			}

			.btn1 {
				::v-deep .u-button {
					width: 460rpx !important;
					height: 110rpx !important;
					color: #FFF !important;
					background: linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%) !important;
				}
			}

			.btn2 {
				::v-deep .u-button {
					width: 460rpx !important;
					height: 110rpx !important;
					color: #b1b1c1 !important;
					background: #3d3a54 !important;
					border: 1px solid #3d3a54 !important;

				}
			}

			.btn3 {
				width: 460rpx;
				height: 110rpx;
				display: flex;
				align-items: center;
				flex-direction: column;
				justify-content: center;
				background: linear-gradient(92.6deg, #3FA0FF -0.17%, #0069FC 100.39%) !important;
				border-radius: 100rpx;

				.text {
					font-size: 32rpx;
					font-weight: bold;
				}

				.tex {
					display: flex;
					align-items: center;

					.text {
						font-size: 20rpx;
						font-weight: normal;
					}
				}

				.time {
					font-size: 20rpx;
					display: flex;
					align-items: center;

					::v-deep .time__item {
						font-size: 20rpx !important;
						color: #FFF !important;
					}
				}
			}

			.btn4 {
				::v-deep .u-button__text {
					font-size: 32rpx !important;
				}
			}

			.btn5 {
				::v-deep .u-button {
					width: 460rpx !important;
					height: 110rpx !important;
					color: #FFF !important;
					border: 1rpx solid #A83FFF !important;
				}
			}
		}

		.show {
			width: 440rpx;
			height: 575rpx;
			position: relative;

			.rby_img {
				width: 350rpx;
				height: 500rpx;
				position: absolute;
				top: -300rpx;
				left: calc(50% - 125rpx);
			}

			.show_nav {
				width: 440rpx;
				height: 575rpx;
				border-radius: 40rpx;
				background-color: #FFF;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				position: absolute;
				z-index: 100;
				top: 0rpx;
				left: 0;

				.img {
					width: 410rpx;
					height: 450rpx;
					margin-bottom: 30rpx;
				}

				.text {
					font-size: 30rpx;
					font-weight: 600rpx;
					color: rgba(0, 0, 0, 0.8);
				}
			}

		}

		.show1 {
			width: 550rpx;
			height: 400rpx;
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
						white-space: nowrap;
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
		}
	}
</style>