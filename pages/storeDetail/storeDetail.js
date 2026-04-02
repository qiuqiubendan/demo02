const { getStoreById, getProductsByStoreId } = require('../../utils/shop-data')

Page({
  data: {
    pageTitle: '店铺详情',
    highlightsTitle: '推荐亮点',
    noticeTitle: '店铺说明',
    productListTitle: 'Demo 商品',
    productListCaption: '点击查看详情',
    productLinkText: '查看详情',
    store: getStoreById(),
    products: []
  },
  onProductTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: '/pages/productDetail/productDetail?id=' + id
    })
  },
  onLoad(options) {
    const id = options && options.id ? options.id : ''
    const store = getStoreById(id)
    const products = getProductsByStoreId(store.id)
    wx.setNavigationBarTitle({
      title: store.name
    })
    this.setData({
      store,
      products
    })
  }
})
