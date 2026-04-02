const { syncCustomTabBar } = require('../../utils/tabbar')

Page({
  data: {
  "heroTitle": "中间主按钮已改成“我要开店”",
  "heroSubtitle": "这是一个正常的 tab 页面入口。",
  "sectionTitle": "开店流程",
  "pageNote": "后续如果你需要，可以继续接入入驻表单。",
  "steps": [
    {
      "tag": "STEP 01",
      "title": "提交资料",
      "desc": "可以接店铺名称与联系人。"
    },
    {
      "tag": "STEP 02",
      "title": "完善信息",
      "desc": "可以接经营类目和发货方式。"
    }
  ]
},
  onShow() {
    syncCustomTabBar(this, 2)
  }
})
