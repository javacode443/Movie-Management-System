// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
    follow,
    faceMatch,
    session,
    rubbish,
    baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    baseURL:'',
    sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

    dianyingmingcheng:"",
    haibao:"",
        dianyingfenleiList:"${column.customize}".split(','),
        dianyingfenleiIndex:null,
    daoyan:"",
    zhuyan:"",
    shangyingriqi:"请选择日期",
    pianzhang:"",
    pingfen:"",
    dianyingyugao:"",
    changci:"请选择时间",
showchangci:false,
        fangyingtingList:"${column.customize}".split(','),
        fangyingtingIndex:null,
storeupnum: '0',
price: '0',
    number:"",
        yingyuanmingchengIndex: null,
        yingyuanmingchengList: [],
    dizhi:"",
    lianxifangshi:"",
selected:"",
},

    // 监听 yiwanjiage 字段的变化
    watch: {

    },
/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
    if(!this.data.userid){
        let nowTable = wx.getStorageSync("nowTable");
        const res = await session(nowTable)
        getApp().globalData.userInfo=res.data
    }
    let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
    this.setData({
        refid:id,
        baseURL
    })
//人脸识别
const dianyingfenleires = await option('dianyingfenlei/dianyingfenlei')
        dianyingfenleires.data.unshift('请选择电影分类')
this.setData({
        dianyingfenleiList: dianyingfenleires.data
})
const fangyingtingres = await option('fangyingting/fangyingting')
        fangyingtingres.data.unshift('请选择放映厅')
this.setData({
        fangyingtingList: fangyingtingres.data
})
const yingyuanmingchengres = await option('yingyuanxinxi/yingyuanmingcheng')
        yingyuanmingchengres.data.unshift('请选择影院名称')
this.setData({
        yingyuanmingchengList: yingyuanmingchengres.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
for (var o in obj){
if(o=='dianyingmingcheng'){
this.setData({
  'ruleForm.dianyingmingcheng' : obj[o],
})
ro.dianyingmingcheng = true;
continue;
}
if(o=='haibao'){
this.setData({
  haibaoPath :baseURL+ obj[o].split(",")[0],
})
ro.haibao = true;
continue;
}
if(o=='dianyingfenlei'){
this.setData({
  'ruleForm.dianyingfenlei' : obj[o],
})
ro.dianyingfenlei = true;
continue;
}
if(o=='daoyan'){
this.setData({
  'ruleForm.daoyan' : obj[o],
})
ro.daoyan = true;
continue;
}
if(o=='zhuyan'){
this.setData({
  'ruleForm.zhuyan' : obj[o],
})
ro.zhuyan = true;
continue;
}
if(o=='shangyingriqi'){
this.setData({
  'ruleForm.shangyingriqi' : obj[o],
})
ro.shangyingriqi = true;
continue;
}
if(o=='pianzhang'){
this.setData({
  'ruleForm.pianzhang' : obj[o],
})
ro.pianzhang = true;
continue;
}
if(o=='pingfen'){
this.setData({
  'ruleForm.pingfen' : obj[o],
})
ro.pingfen = true;
continue;
}
if(o=='dianyingyugao'){
this.setData({
  'ruleForm.dianyingyugao' : obj[o],
})
ro.dianyingyugao = true;
continue;
}
if(o=='dianyingjianjie'){
this.setData({
  'ruleForm.dianyingjianjie' : obj[o],
})
ro.dianyingjianjie = true;
continue;
}
if(o=='changci'){
this.setData({
  'ruleForm.changci' : obj[o],
})
ro.changci = true;
continue;
}
if(o=='fangyingting'){
this.setData({
  'ruleForm.fangyingting' : obj[o],
})
ro.fangyingting = true;
continue;
}
if(o=='storeupnum'){
this.setData({
  'ruleForm.storeupnum' : obj[o],
})
ro.storeupnum = true;
continue;
}
if(o=='clicktime'){
this.setData({
  'ruleForm.clicktime' : obj[o],
})
ro.clicktime = true;
continue;
}
if(o=='price'){
this.setData({
  'ruleForm.price' : obj[o],
})
ro.price = true;
continue;
}
if(o=='number'){
this.setData({
  'ruleForm.number' : obj[o],
})
ro.number = true;
continue;
}
if(o=='selected'){
this.setData({
  'ruleForm.selected' : obj[o],
})
ro.selected = true;
continue;
}
if(o=='clicknum'){
this.setData({
  'ruleForm.clicknum' : obj[o],
})
ro.clicknum = true;
continue;
}
if(o=='thumbsupnum'){
this.setData({
  'ruleForm.thumbsupnum' : obj[o],
})
ro.thumbsupnum = true;
continue;
}
if(o=='crazilynum'){
this.setData({
  'ruleForm.crazilynum' : obj[o],
})
ro.crazilynum = true;
continue;
}
if(o=='yingyuanmingcheng'){
this.setData({
  'ruleForm.yingyuanmingcheng' : obj[o],
})
ro.yingyuanmingcheng = true;
continue;
}
if(o=='dizhi'){
this.setData({
  'ruleForm.dizhi' : obj[o],
})
ro.dizhi = true;
continue;
}
if(o=='lianxifangshi'){
this.setData({
  'ruleForm.lianxifangshi' : obj[o],
})
ro.lianxifangshi = true;
continue;
}
}
  let  statusColumnName=wx.getStorageSync('statusColumnName');
    statusColumnName=statusColumnName.replace('[',"").replace(']',"");
    this.setData({
        ro,
        cross:options?.cross,
        statusColumnName
    })
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
        dianyingfenleires.data.map((item, index) => {
        if (item == data.dianyingfenlei) {
            this.setData({
                    dianyingfenleiIndex: index,
                    dianyingfenlei: item
            })
        }else if (this.data.dianyingfenleiList.length == 1) {
            this.setData({
                    dianyingfenleiIndex: 0,
                    dianyingfenlei: v
            })
        }
    })


        fangyingtingres.data.map((item, index) => {
        if (item == data.fangyingting) {
            this.setData({
                    fangyingtingIndex: index,
                    fangyingting: item
            })
        }else if (this.data.fangyingtingList.length == 1) {
            this.setData({
                    fangyingtingIndex: 0,
                    fangyingting: v
            })
        }
    })


        yingyuanmingchengres.data.map((item, index) => {
        if (item == data.yingyuanmingcheng) {
            this.setData({
                    yingyuanmingchengIndex: index,
                    yingyuanmingcheng: item
            })
        }else if (this.data.yingyuanmingchengList.length == 1) {
            this.setData({
                    yingyuanmingchengIndex: 0,
                    yingyuanmingcheng: v
            })
        }
    })




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
this.setData({
detailList,
     dianyingmingcheng: data.dianyingmingcheng,
        haibao:data?.haibao?.split(',')[0],
        haibaoPath:baseURL+data?.haibao?.split(',')[0],
     daoyan: data.daoyan,
     zhuyan: data.zhuyan,
     shangyingriqi: data.shangyingriqi,
     pianzhang: data.pianzhang,
     pingfen: data.pingfen,
     dianyingyugao: data.dianyingyugao,
     dianyingjianjie: data.dianyingjianjie,
        changci:utils.getCurrentDate("yMDhms"),
        storeupnum: '0',

        clicktime:utils.getCurrentDate("yMDhms"),
        price: '0',

     number: data.number,
     selected: data.selected,
        clicknum: '0',

        thumbsupnum: '0',

        crazilynum: '0',

     yingyuanmingcheng: data.yingyuanmingcheng,

});
//ss读取
let c = this.data
this.setData({
});

}else {
    this.setData({
    })
}



// ss读取
let sessionReadArr=[]

this.setData({
cross:options?.cross,
ro,
id,
 sessionReadArr

})




},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {























},





















uploadhaibao() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
    const tempFilePaths = res.tempFilePaths;
    // 本地临时图片的路径
    this.setData({
            haibaoPath: tempFilePaths[0]
    })
    let _this = this;
    // 上传网络图片
    const baseURL = wx.getStorageSync('baseURL')
    wx.uploadFile({
        url: `${baseURL}/file/upload`,
        filePath: res.tempFilePaths[0],
        name: 'file',
        header: {
            'Token': wx.getStorageSync('token')
        },
        success: (uploadFileRes) => {
            let result = JSON.parse(uploadFileRes.data);
            // result.file是上传成功为网络图片的名称
            if (result.code == 0) {
                this.setData({
                        haibao: 'file/' + result.file
                })
            } else {
                wx.showToast({
                    title: result.msg,
                    icon: 'none',
                    duration: 2000
                });
            }
        }
    })

    this.setData({
        face: tempFilePaths[0]
    });

}
})
},








async dianyingfenleiChange(e) {
    const selectedIndex = e.detail.value;
    let  dianyingfenlei=this.data.dianyingfenleiList[selectedIndex]
    this.setData({
            dianyingfenleiIndex: selectedIndex,
            dianyingfenlei
    });},
























shangyingriqiChange(e) {
this.setData({
    shangyingriqi: e.detail.value
})
},
























uploaddianyingyugao() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
    const tempFilePaths = res.tempFilePaths;
    // 本地临时图片的路径
    this.setData({
            dianyingyugaoPath: tempFilePaths[0]
    })
    let _this = this;
    // 上传网络图片
    const baseURL = wx.getStorageSync('baseURL')
    wx.uploadFile({
        url: `${baseURL}/file/upload`,
        filePath: res.tempFilePaths[0],
        name: 'file',
        header: {
            'Token': wx.getStorageSync('token')
        },
        success: (uploadFileRes) => {
            let result = JSON.parse(uploadFileRes.data);
            // result.file是上传成功为网络图片的名称
            if (result.code == 0) {
                this.setData({
                        dianyingyugao: 'file/' + result.file
                })
            } else {
                wx.showToast({
                    title: result.msg,
                    icon: 'none',
                    duration: 2000
                });
            }
        }
    })

    this.setData({
        face: tempFilePaths[0]
    });

}
})
},
















onchangciTap(){
this.setData({
    showchangci: true,
})
},
changciTap(e) {
this.setData({
    changci: e.detail.data
})

},








async fangyingtingChange(e) {
    const selectedIndex = e.detail.value;
    let  fangyingting=this.data.fangyingtingList[selectedIndex]
    this.setData({
            fangyingtingIndex: selectedIndex,
            fangyingting
    });},
















onclicktimeTap(){
this.setData({
    showclicktime: true,
})
},
clicktimeTap(e) {
this.setData({
    clicktime: e.detail.data
})

},
























selectedInput(e) {
this.setData({
        selected: e.detail.value // 每次输入变化时更新文本框的值
});
},

































async yingyuanmingchengChange(e) {
const selectedIndex = e.detail.value;
let  yingyuanmingcheng=this.data.yingyuanmingchengList[selectedIndex]
this.setData({
        yingyuanmingchengIndex: selectedIndex,
        yingyuanmingcheng
});
const {
data
} = await follow('yingyuanxinxi/yingyuanmingcheng', yingyuanmingcheng)
    if(data.dizhi){
        this.setData({
                dizhi:data.dizhi
        })
    }
    if(data.lianxifangshi){
        this.setData({
                lianxifangshi:data.lianxifangshi
        })
    }

},






















async submit() {
    let that = this
    var query = wx.createSelectorQuery();
    // 在 Page 中的某个方法中调用

    query.select('#selected').boundingClientRect();
    query.exec(function (res) {
        //res就是 所有标签为v1的元素的信息 的数组
        that.setData({
        selected: res[0].dataset.info
        })
    })






if(this.data.shangyingriqi=="请选择上映日期"){
this.setData({
        shangyingriqi:""
})

}





if(this.data.changci=="请选择场次"){
this.setData({
        changci:""
})

}



if(this.data.clicktime=="请选择最近点击时间"){
this.setData({
        clicktime:""
})

}










    const baseURL = wx.getStorageSync('baseURL') + "/"
    const regex = new RegExp(baseURL, "g");
const obj={
    dianyingmingcheng: this.data. dianyingmingcheng,
        haibao:this.data.haibao?.replace(regex, ""),
    dianyingfenlei: this.data. dianyingfenlei,
    daoyan: this.data. daoyan,
    zhuyan: this.data. zhuyan,
    pianzhang: this.data. pianzhang,
    pingfen: this.data. pingfen,
    dianyingyugao: this.data. dianyingyugao,
        dianyingjianjie: getApp().globalData.editorContent,
    changci: this.data. changci,
    fangyingting: this.data. fangyingting,
    storeupnum: this.data. storeupnum,
    price: this.data. price,
    number: this.data. number,
    yingyuanmingcheng: this.data. yingyuanmingcheng,
    dizhi: this.data. dizhi,
    lianxifangshi: this.data. lianxifangshi,
    selected:this.data. selected,
}
const detailId= getApp().globalData.detailId
const tableName= `dianyingxinxi`

//跨表计算判断
    var obj2;
    var  ruleForm=obj
    obj2 = ruleForm
    this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
    ruleForm['userid']=getApp().globalData.userInfo.id
    var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
                            ruleForm['dianyingmingcheng']=this.data.dianyingmingcheng











                            ruleForm['dianyingfenlei']=this.data.dianyingfenlei



    if(this.data.dianyingfenleiList[this.data.dianyingfenleiIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `电影分类不能为空`,
        })
        return
    }
































   let dianyingjianjie=  getApp().globalData.editorContent
    ruleForm['dianyingjianjie']=getApp().globalData.editorContent
    if(dianyingjianjie==='' ){
        wx.showToast({
            icon: "none",
            title: `电影简介不能为空`,
        })
        return
    }




    if(this.data.fangyingtingList[this.data.fangyingtingIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `放映厅不能为空`,
        })
        return
    }




































    if(this.data.yingyuanmingchengList[this.data.yingyuanmingchengIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `影院名称不能为空`,
        })
        return
    }















    //更新跨表属性
    var crossuserid;
    var crossrefid;
    var crossoptnum;

    if(this.data.cross) {
        wx.setStorageSync('crossCleanType', true);
        var statusColumnName = wx.getStorageSync('statusColumnName');
        if (statusColumnName != '') {
                obj2 = wx.getStorageSync('crossObj');
            if (!statusColumnName.startsWith("[")) {
                for (var o in obj2) {
                    if (o == statusColumnName) {
                        obj2[o] = statusColumnValue;
                    }

                }
                var table = wx.getStorageSync('crossTable');
                 await update(table, obj2)
            } else {

                crossuserid =getApp().globalData.userInfo.id
                crossrefid =  this.data.id
                crossoptnum = wx.getStorageSync('statusColumnName');
                crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
                            }
        }
    }
    this.data.cross ? (crossrefid = this.data.id, crossuserid = getApp().globalData.userInfo.id) : ""

        if(crossrefid && crossuserid) {
            ruleForm['crossuserid'] = getApp().globalData.userInfo.id
            ruleForm['crossrefid'] =this.data.id

            this.setData({
                ruleForm
            })
            let params = {
                page: 1,
                limit: 10,
                crossuserid: crossuserid,
                crossrefid: crossrefid,
            }
                        const tips = wx.getStorageSync('tips')
            let corssRes = await list(`dianyingxinxi`, params)
            crossoptnum = wx.getStorageSync('statusColumnName');
            crossoptnum = crossoptnum.match(/\d+/g);
            if (corssRes.data.total >= parseInt(crossoptnum)) {
                wx.showToast({
                    icon: "none",
                    title: tips,
                })
                                wx.removeStorageSync('crossCleanType');
                return ;
            }
            else {


//跨表计算























if (ruleForm.id) {
await update(`dianyingxinxi`, ruleForm)
}
else {
await add(`dianyingxinxi`, ruleForm)
            }
        }


        }
        else {


//跨表计算
if (ruleForm.id) {
await update(`dianyingxinxi`, ruleForm)
}
else {
await add(`dianyingxinxi`, ruleForm)
            }
        }
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})

            const preId = getApp().globalData.detailId
            let res = await detail(table, preId)
            getApp().globalData.detailList = res.data
            wx.navigateBack({
                delta: 1,
                complete: () => {
                    // 触发事件通知，传递需要更新的数据
                    const pages = getCurrentPages();
                    if (pages.length >= 1) {
                        const prePage = pages[pages.length - 1];
                        prePage.onLoad(); //
                    }
                }
            })













 },

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})