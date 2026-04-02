const { syncCustomTabBar } = require('../../utils/tabbar')

Page({
  data: {
  "heroTitle": "商品分类页已接入",
  "heroSubtitle": "这里可以继续接真实分类树和筛选。",
  "sectionTitle": "分类模块",
  "groups": [
    {
      "tag": "分类",
      "title": "新品专区",
      "desc": "适合接入上新模块。"
    },
    {
      "tag": "筛选",
      "title": "品牌筛选",
      "desc": "可以继续补充价格和标签。"
    }
  ]
},
  onShow() {
    syncCustomTabBar(this, 1)
  }
})
