const {
deleteData,
update,
add,
page,
list,
detail,
save
} = require("../../api/index.js")
const utils = require("../../utils/index.js")
Page({
data: {
token:  '',
baseURL:'',
id: getApp().globalData.detailId,
userId:getApp().globalData.userInfo.id,
detailList: {},
payAuth:"",
picture:"",
priceVisible:false,
goodname:"",

buyNumber:1,
seatList:[],
activeSeat:[],

islike: false,
thumbsupnumShow: false,
crazilynumShow: false,
predetailList: "",
commmentList: [],

},
async    onLoad(option) {

this.setData({
id:getApp().globalData.detailId.id,
token:   wx.getStorageSync('token'),
baseURL:   wx.getStorageSync('baseURL') + '/'
})
this.handleUpdateData()
},
selectTap(e) {
const index = e.currentTarget.dataset.index;
const seatList = this.data.seatList
const selected = this.data.detailList.selected
let activeSeat = this.data.activeSeat
const number = seatList[index].name.split('号')[0]
// const curSel = seatList[index].name.split('号')[0]
if (selected.includes(number)) {
wx.showToast({
    title: '该座位已被预定',
    icon: "none"
})
return
} else {
if (seatList[index].selected) {
    seatList[index].selected = false
    activeSeat.map((v, index) => {
        if (v == number) {
            activeSeat.splice(index, 1)
        }
    })
} else {
    seatList[index].selected = true

    activeSeat.push(number)
}
}

this.setData({
seatList,
activeSeat
// 'predetailList.selected': selected //提交预订座位数据
})
console.log('activeSeat', activeSeat);
},

//创建订单id
createOrderId(){
let orderId = ''
let now = new Date()
orderId += now.getFullYear();
orderId += now.getMonth() + 1;
orderId += now.getDate();
orderId += now.getHours();
orderId += now.getMinutes();
orderId += now.getSeconds();
orderId += now.getMilliseconds();
return orderId
},
//立即预订
orderTap(){
if (this.data.activeSeat.length <= 0) {
wx.showToast({
title: '请选择需要预订的位置',
icon: 'none'
})
return
}
const userInfo=getApp().globalData.userInfo
const activeSeat = this.data.activeSeat.join(',') + ',' + this.data.detailList.selected
let data = {
orderid: this.createOrderId(),
tablename: 'dianyingxinxi',
userid:userInfo.id,
goodid: this.data.detailList.id,
    goodname:  this.data.detailList.dianyingmingcheng,
buynumber:  this.data.activeSeat.length,
total: 0,
discounttotal: 0,
address: this.data.activeSeat,
status: '已支付',
discountprice: this.data.detailList.vipprice,
picture:  this.data.picture[0],
goodtype: this.data.detailList.dianyingfenlei,
}
if(this.data.detailList.price){
data['status'] = '未支付'
data['price'] = this.data.detailList.price
data['total'] = parseFloat(data['price'] * activeSeat.length).toFixed(2)
wx.showModal({
title: '提示',
content: '是否预订选中座位',
complete: async (res) => {
if (res.confirm) {
    wx.setStorageSync('orderGoods',[data])
    wx.setStorageSync('options',{type:1,seat:1})
    wx.navigateTo({
        url: "/pages/shop-orders/orders-confirm"
    })
}
}
})
}

}
,

authTap() {
    if (!this.data.token) {
        wx.showToast({
            title: '请先登陆',
            icon: 'none'
        })
        return
    }
},
async handleUpdateData() {
// 更新当前页面的数据
var that = this
const id = getApp().globalData.detailId
if (id) {
const {
data
} = await detail("dianyingxinxi",id)
this.setData({
payAuth:utils.isAuthFront('dianyingxinxi','支付')
})

data["price"] = data?.price?.toFixed(2)
const predetailList = Object.assign({}, data)
this.setData({
predetailList
})
const detailList = data
this.setData({
detailList,
picture: detailList.haibao.split(','),
})

if (!this.data.token) {
return
}


await this.searchList("isStoreup")
await this.searchList("isthumbsupb")
await this.searchList("isCrazily")
}
const commentData = {
page: 1,
limit: 10,
refid: getApp().globalData.detailId
}
const commentRes = await list("discussdianyingxinxi", commentData)
this.setData({
commmentList: commentRes.data?.list
})

// 座位
const number = this.data.detailList.number
const selected = this.data.detailList.selected.split(',').map(v => v * 1)
const seatList = []
for (let i = 1; i <= number; i++) {
if (selected.includes(i)) {
    seatList.push({
        selected: true,
        name: i + '号'
    })

} else {
    seatList.push({
        selected: false,
        name: i + '号'
    })
}
}
this.setData({
seatList
})
},

onUnload: function () {
getApp().globalData.detailList = {}
console.log('页面被卸载，执行销毁操作');
},
async addCommentap() {

if (!this.data.token) {
return
}
let params = {
page: 1,
limit: 1,
status: '已完成',
goodid: this.data.detailList.id
}
let res=  await page('orders', params)
if(res.data.list.length==0) {
wx.showToast({
    title: '请完成订单后再评论',
    icon: "none"
})
return;
}

getApp().globalData.detailId=this.data.detailList.id
wx.setStorageSync('tableName',"dianyingxinxi" )
wx.navigateTo({
url: `/pages/discussdianyingxinxi/update-and-add`,
})
console.log("uusuer", getApp().globalData.userInfo);
},
async listAdd(anyType) {
const userid = getApp().globalData.userInfo.id
const data = {
            name: this.data.detailList.dianyingmingcheng,
        picture:  this.data.detailList.haibao,
    inteltype:this.data.detailList.dianyingfenlei,
    tablename: `dianyingxinxi`,
// type 收藏是1 关注是41
refid:getApp().globalData.detailId,
userid,
type: anyType
}
await add("storeup", data)
},
async searchList(name) {
const userid = getApp().globalData.userInfo.id
const searchData = {
page: 1,
limit: 1,
refid:getApp().globalData.detailId,
tablename: "dianyingxinxi",
userid,
// 1收藏 %2%点赞
type: 1
}
if (name == "isStoreup" ) {
const storeupRes = await list("storeup", searchData)
if (storeupRes?.data?.list?.length > 0) {
    // 收藏
    this.setData({
        islike: true
    })
    const id = [storeupRes?.data?.list[0]?.id]
    return id
}
else {
    this.setData({
        islike: false
    })
}
}
if (name == "isthumbsupb") {
searchData.type = "%2%"
const isthumbRes = await list("storeup", searchData)
if (isthumbRes.data.list.length > 0) {
    this.setData({
        // 点赞
        thumbsupnumShow: true,
        crazilynumShow: false,
    })
    const id = [isthumbRes.data.list[0].id]
    return id
}
else {
    this.setData({
        thumbsupnumShow: false
    })
}
}
if (name == "isCrazily") {
searchData.type = "22"
const crazilyRes = await list("storeup", searchData)
if (crazilyRes?.data?.list?.length > 0) {
    // 踩
    this.setData({
        thumbsupnumShow: false,
        crazilynumShow: true
    })
    const id = [crazilyRes.data?.list[0].id]
    return id
}
else {
    this.setData({
        crazilynumShow: false,
    })
}

}
},
likeTap() {

if (!this.data.token) {
return
}
wx.showModal({
title: '提示',
content: '是否收藏',
complete: async (res) => {
if (res.confirm) {
    // 添加收藏
    await this.listAdd(1)
    await this.listUpdate('islike')
    await this.searchList("isStoreup")
}
}
})

},
cancelLikeTap() {

if (!this.data.token) {
return
}
wx.showModal({
title: '提示',
content: '是否取消收藏',
complete: async (res) => {
if (res.cancel) {}
if (res.confirm) {
    const id = await this.searchList("isStoreup")
    // 删除收藏
    await deleteData('storeup', id)
    await this.listUpdate('cancelislike')
    this.searchList("isStoreup")
}
}
})

},
thumbsupnumTap() {

if (!this.data.token) {
return
}
wx.showModal({
title: '提示',
content: '是否点赞',
complete: async (res) => {
if (res.confirm) {
    await this.listAdd("21")
    await this.listUpdate("thumbsupnum")
    await this.searchList("isthumbsupb")
}
}
})
},
canceThumbsupnumTap() {

if (!this.data.token) {
return
}
wx.showModal({
title: '提示',
content: '是否取消点赞',
complete: async (res) => {
if (res.confirm) {
    const id = await this.searchList("isthumbsupb")
    // 取消点赞
    console.log("id", id);
    await deleteData('storeup', id)
    await this.listUpdate("cancelthumb")
    await this.searchList("isthumbsupb")
}
}
})

},
crazilynumTap() {

if (!this.data.token) {
return
}
wx.showModal({
title: '提示',
content: '是否踩点',
complete: async (res) => {
if (res.confirm) {
    await this.listAdd("22")
    await this.listUpdate("crazilynum")
    await this.searchList("isCrazily")
}
}
})
},
cancelCrazilynumTap() {

if (!this.data.token) {
return
}
wx.showModal({
title: '提示',
content: '是否取消点踩',
complete: async (res) => {
if (res.confirm) {
    const id = await this.searchList("isCrazily")
    await deleteData('storeup', id)
    await this.listUpdate("cancelCrazily")
    await this.searchList("isCrazily")

}
}
})
},
async listUpdate(name) {
const predetailList = this.data.predetailList
const detailList = this.data.detailList
predetailList.shangpintupian = this.data.picture[0]
if (name == "thumbsupnum") {
// 点赞
predetailList.thumbsupnum = predetailList.thumbsupnum + 1
detailList.thumbsupnum = detailList.thumbsupnum + 1
}
if (name == "cancelthumb") {
// 取消点赞
predetailList.thumbsupnum = predetailList.thumbsupnum - 1
detailList.thumbsupnum = detailList.thumbsupnum - 1
}
if (name == "crazilynum") {
predetailList.crazilynum = predetailList.crazilynum + 1
detailList.crazilynum = detailList.crazilynum + 1
}
if (name == "cancelCrazily") {
predetailList.crazilynum = predetailList?.crazilynum - 1
detailList.crazilynum = detailList.crazilynum - 1
}
if (name == 'cancelislike') {
predetailList.storeupnum = predetailList.storeupnum - 1
detailList.storeupnum = detailList.storeupnum - 1

}
if (name == "islike") {
predetailList.storeupnum = predetailList.storeupnum + 1
detailList.storeupnum = detailList.storeupnum + 1
}
this.setData({
detailList
})
const resUpdate = await update('dianyingxinxi', predetailList)
if (resUpdate.code == 0) {
this.setData({
predetailList,
"detailList.crazilynum": predetailList.crazilynum
})

}


},




onPayTap()  {

if (!this.data.token) {
return
}
const baseURL=  wx.getStorageSync('baseURL')
let data=this.data.detailList
data["haibao"] = data.haibao
data['buynumber']=1
wx.setStorageSync('payObject',data);
wx.setStorageSync('paytable','dianyingxinxi');
wx.setStorageSync('options',{type:1})

wx.navigateTo({
url: "/pages/shop-recharge/pay-confirm"
})
},


onSHTap() {
this.selectComponent('#bottomFrame').showFrame();
},
canlreply() {
this.selectComponent('#bottomFrame').hideFrame();
},
async reply() {
const detailList = this.data.detailList
const res = await update("dianyingxinxi", detailList)
if (res.code == 0) {
setTimeout(function () {
wx.showToast({
title: '回复成功',
icon: "none"
})
}, 1000)

this.handleUpdateData()
}
this.selectComponent('#bottomFrame').hideFrame();
},
onBuyTap() {

if (!this.data.token) {
return
}
const data={
tablename: 'dianyingxinxi',
goodid: this.data.detailList.id,
goodname: this.data.detailList.dianyingmingcheng,
picture:   this.data.picture[0],
goodtype: this.data.detailList.dianyingfenlei,
buynumber: 1,
price: this.data.detailList.price,
discountprice: this.data.detailList.vipprice
}

wx.setStorageSync('orderGoods',[data])
wx.setStorageSync('options',{type:1})
getApp().globalData.total=this.data.detailList.price
wx.navigateTo({
url: "/pages/shop-orders/orders-confirm"
})
},


async onShow() {
},

// 下载
    download(e) {
let url = e.currentTarget.dataset.url
url = wx.getStorageSync('baseURL') + '/' + url;
wx.downloadFile({
    url: url,
    success: (res) => {
        if (res.statusCode === 200) {
            wx.showToast({
                title: '下载成功',
                icon: "none"
            })
            window.open(url);
        }
    }
});
},
// 跨表

                                                                

})