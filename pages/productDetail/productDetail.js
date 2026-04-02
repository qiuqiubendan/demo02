const { getProductById } = require('../../utils/shop-data')

Page({
  data: {
    pageTitle: '商品详情',
    specsTitle: '规格信息',
    highlightsTitle: '商品亮点',
    buttonText: '立即了解',
    product: getProductById()
  },
  onLoad(options) {
    const id = options && options.id ? options.id : ''
    const product = getProductById(id)
    wx.setNavigationBarTitle({
      title: product.name
    })
    this.setData({
      product
    })
  }
})
