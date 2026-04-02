Component({
  data: {
    selected: 0,
    tabs: [
  {
    "text": "首页",
    "path": "/pages/index/index",
    "icon": "/assets/tabbar/home.svg",
    "selectedIcon": "/assets/tabbar/home-active.svg"
  },
  {
    "text": "商品分类",
    "path": "/pages/category/category",
    "icon": "/assets/tabbar/category.svg",
    "selectedIcon": "/assets/tabbar/category-active.svg"
  },
  {
    "text": "我要开店",
    "path": "/pages/store/store",
    "icon": "/assets/tabbar/store-center.svg"
  },
  {
    "text": "购物车",
    "path": "/pages/cart/cart",
    "icon": "/assets/tabbar/cart.svg",
    "selectedIcon": "/assets/tabbar/cart-active.svg"
  },
  {
    "text": "我的",
    "path": "/pages/profile/profile",
    "icon": "/assets/tabbar/profile.svg",
    "selectedIcon": "/assets/tabbar/profile-active.svg"
  }
]
  },
  methods: {
    switchTab(e) {
      const { path, index } = e.currentTarget.dataset
      const nextIndex = Number(index)
      if (!path) {
        return
      }

      this.setData({
        selected: nextIndex
      })

      wx.switchTab({
        url: path
      })
    }
  }
})
