const { syncCustomTabBar } = require('../../utils/tabbar')

Page({
  data: {
  "heroTitle": "购物车页已接入",
  "heroSubtitle": "这里可以继续接商品明细、优惠和结算。",
  "emptyTitle": "购物车还是空的",
  "emptyText": "当前先保留为导航结构占位页。"
},
  onShow() {
    syncCustomTabBar(this, 3)
  }
})
