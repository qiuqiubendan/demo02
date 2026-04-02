const { getCategoryById, getAllStores, getStoresByCategoryId } = require('../../utils/shop-data')

Page({
  data: {
    pageTitle: '分类详情',
    highlightsTitle: '分类亮点',
    listTitle: '推荐店铺',
    allStoresTitle: '全部店铺',
    category: getCategoryById(),
    stores: getStoresByCategoryId(),
    allStores: getAllStores()
  },

  onStoreTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: '/pages/storeDetail/storeDetail?id=' + id
    })
  },

  onLoad(options) {
    const id = options && options.id ? options.id : ''
    const category = getCategoryById(id)
    const stores = getStoresByCategoryId(id)
    const allStores = getAllStores()

    wx.setNavigationBarTitle({
      title: category.name
    })

    this.setData({
      category,
      stores,
      allStores
    })
  }
})
