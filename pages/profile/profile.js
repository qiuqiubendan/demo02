const { syncCustomTabBar } = require('../../utils/tabbar')

Page({
  data: {
  "heroTitle": "切换身份",
  "heroSubtitle": "这里可以继续接订单、资料和客服。",
  "sectionTitle": "个人中心",
  "menus": [
    {
      "tag": "账号",
      "title": "个人资料",
      "desc": "可以接头像、昵称和地址。"
    },
    {
      "tag": "订单",
      "title": "我的订单",
      "desc": "可以接待付款、待发货和售后。"
    }
  ]
},
  onShow() {
    syncCustomTabBar(this, 4)
  }
})
