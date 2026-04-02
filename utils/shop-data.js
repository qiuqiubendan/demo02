const recommendedCategories = [
  {
    id: 'beauty',
    name: '化妆品',
    tag: '爆款类目',
    status: '今日热度 TOP 1',
    focus: '护肤 / 彩妆 / 个护',
    linkText: '进入分类',
    summary: '主打护肤、彩妆与个人护理好物。',
    recommendation: '适合作为首页的高转化分类入口。'
  },
  {
    id: 'aesthetics',
    name: '医美',
    tag: '高意向',
    status: '咨询增长 32%',
    focus: '轻医美 / 皮肤管理',
    linkText: '进入分类',
    summary: '适合承接预约咨询与到院服务。',
    recommendation: '适合展示专业背书、案例和预约流程。'
  },
  {
    id: 'home',
    name: '家居',
    tag: '回购稳定',
    status: '客单价提升中',
    focus: '收纳 / 装饰 / 小家电',
    linkText: '进入分类',
    summary: '适合家居场景搭配与凑单营销。',
    recommendation: '可以用于承接专题推荐与组合活动。'
  },
  {
    id: 'food',
    name: '食品',
    tag: '同城热销',
    status: '当日订单增长',
    focus: '零食 / 生鲜 / 礼盒',
    linkText: '进入分类',
    summary: '适合休闲零食、生鲜与礼盒组合营销。',
    recommendation: '可结合社区团购、时效配送和节日促销。'
  }
]

const stores = [
  {
    id: 'beauty-lab',
    categoryId: 'beauty',
    name: '玫瑰护肤研究室',
    tag: '明星单品',
    status: '近 7 天上新 8 款',
    area: '上海美妆馆',
    linkText: '查看店铺',
    summary: '主打温和修护与敏感肌护理。',
    recommendation: '适合新客首单与套盒营销。',
    notice: '当前支持 48 小时内发货。',
    highlights: ['敏感肌可用', '种草素材齐全', '套盒转化高']
  },
  {
    id: 'makeup-room',
    categoryId: 'beauty',
    name: '光感彩妆屋',
    tag: '种草热销',
    status: '好评率 97%',
    area: '广州美妆专供',
    linkText: '查看店铺',
    summary: '口红、底妆和眼妆组合齐全。',
    recommendation: '适合大促和种草内容联动。',
    notice: '部分单品支持次日达。',
    highlights: ['视觉素材强', '爆款集中', '客单价空间明显']
  },
  {
    id: 'medical-skin',
    categoryId: 'aesthetics',
    name: '润颜皮肤管理中心',
    tag: '专业机构',
    status: '在线预约火热',
    area: '杭州医美直营',
    linkText: '查看店铺',
    summary: '主打水光、皮肤检测和光电项目。',
    recommendation: '适合展示案例、医生背书与预约流程。',
    notice: '到院前需预约，支持在线咨询。',
    highlights: ['可连接预约', '专业感强', '详情路径清晰']
  },
  {
    id: 'light-aesthetics',
    categoryId: 'aesthetics',
    name: '轻奢医美美学馆',
    tag: '轻医美',
    status: '本周客资提升',
    area: '深圳私享美学',
    linkText: '查看店铺',
    summary: '聚焦抗衰、轮廓管理和水润护理。',
    recommendation: '适合设置咨询入口和限时套餐。',
    notice: '支持分时段预约。',
    highlights: ['私域转化强', '套餐包装清晰', '适合高客单价']
  },
  {
    id: 'wood-home',
    categoryId: 'home',
    name: '木意家居生活馆',
    tag: '场景搭配',
    status: '凑单转化高',
    area: '苏州家居供应',
    linkText: '查看店铺',
    summary: '以桌面收纳、餐厨器具和居家装饰为主。',
    recommendation: '适合做房间场景专题与凑单推荐。',
    notice: '部分商品支持预售。',
    highlights: ['场景感强', '凑单想象空间大', '图文展示容易']
  },
  {
    id: 'smart-living',
    categoryId: 'home',
    name: '智选居家电器馆',
    tag: '智能好物',
    status: '搜索热度上升',
    area: '宁波电器专供',
    linkText: '查看店铺',
    summary: '涵盖清洁电器、厨房小电和智能家居。',
    recommendation: '适合结合测评内容与体验对比。',
    notice: '大促期间提供延保服务。',
    highlights: ['测评内容易展开', '高客单价', '季节性强']
  },
  {
    id: 'snack-box',
    categoryId: 'food',
    name: '零食研究所',
    tag: '休闲食品',
    status: '今日加购增长',
    area: '杭州零食仓',
    linkText: '查看店铺',
    summary: '集中展示礼盒、零食和节日组合。',
    recommendation: '适合闪购、礼盒专题和节日营销。',
    notice: '支持同城次日达。',
    highlights: ['礼盒视觉强', '低门槛下单', '节日氛围足']
  },
  {
    id: 'fresh-market',
    categoryId: 'food',
    name: '每日鲜选市集',
    tag: '新鲜时效',
    status: '同城订单稳定',
    area: '南京社区供应',
    linkText: '查看店铺',
    summary: '以水果、轻食和家常食材为主。',
    recommendation: '适合结合同城配送与社区运营。',
    notice: '当日 18:00 前下单优先配送。',
    highlights: ['新鲜感强', '履约时效明确', '回购频次高']
  }
]

const demoProducts = [
  {
    id: 'beauty-serum',
    storeId: 'beauty-lab',
    name: '玫瑰小棕瓶精华',
    price: '¥299',
    tag: '明星爆款',
    summary: '温和修护与提亮肤色。',
    specs: ['30ml', '敏感肌可用', '日夜同护'],
    highlights: ['质地轻薄', '适合首单', '组合好搭配']
  },
  {
    id: 'beauty-cream',
    storeId: 'beauty-lab',
    name: '舒缓屏障面霜',
    price: '¥229',
    tag: '回购主推',
    summary: '保湿维稳护理一步到位。',
    specs: ['50g', '保湿', '无酒精'],
    highlights: ['秋冬常备', '护肤套装', '复购稳定']
  },
  {
    id: 'makeup-lip',
    storeId: 'makeup-room',
    name: '云雾唇釉套组',
    price: '¥188',
    tag: '种草必入',
    summary: '含人气三色，日常好搭配。',
    specs: ['3 支装', '哑光', '不易沾杯'],
    highlights: ['颜色丰富', '视觉好看', '适合大促']
  },
  {
    id: 'makeup-base',
    storeId: 'makeup-room',
    name: '光感持妆粉底液',
    price: '¥259',
    tag: '人气底妆',
    summary: '自然遮瑕与长效持妆。',
    specs: ['35ml', '长效持妆', '自然遮瑕'],
    highlights: ['底妆服帖', '日常好用', '套组好搭配']
  },
  {
    id: 'medical-waterlight',
    storeId: 'medical-skin',
    name: '润肤水光管理',
    price: '¥980',
    tag: '热门项目',
    summary: '主打补水与亮肤体验。',
    specs: ['60 分钟', '预约到院', '包含检测'],
    highlights: ['体验门槛低', '咨询路径清晰', '礼遇类项目']
  },
  {
    id: 'medical-repair',
    storeId: 'medical-skin',
    name: '维稳修护项目',
    price: '¥1280',
    tag: '维稳人气',
    summary: '适合敏感期与换季护理。',
    specs: ['75 分钟', '医师分析', '补水修护'],
    highlights: ['信任感强', '疗程思路清晰', '适合复购']
  },
  {
    id: 'light-face',
    storeId: 'light-aesthetics',
    name: '轮廓精致管理',
    price: '¥1680',
    tag: '高客单',
    summary: '突出轮廓提升与线条管理。',
    specs: ['90 分钟', '到院面诊', '专人服务'],
    highlights: ['案例好展示', '咨询路径清晰', '高价值套餐']
  },
  {
    id: 'light-care',
    storeId: 'light-aesthetics',
    name: '轻奢水润护理',
    price: '¥880',
    tag: '入门体验',
    summary: '作为新客体验项目很合适。',
    specs: ['50 分钟', '快速预约', '新客友好'],
    highlights: ['门槛低', '适合引流', '便于联动套餐']
  },
  {
    id: 'home-storage',
    storeId: 'wood-home',
    name: '原木桌面收纳组',
    price: '¥369',
    tag: '场景凑单',
    summary: '卧室与桌面收纳一套搞定。',
    specs: ['3 件套', '原木色', '可直接使用'],
    highlights: ['搭配感强', '家居图文适配', '客单价提升']
  },
  {
    id: 'home-tableware',
    storeId: 'wood-home',
    name: '质感餐厨礼盒',
    price: '¥429',
    tag: '礼盒组合',
    summary: '适合节日送礼和购物专题。',
    specs: ['6 件套', '礼盒包装', '场景摆拍'],
    highlights: ['假日营销', '礼盒印象强', '可连带推荐']
  },
  {
    id: 'smart-cleaner',
    storeId: 'smart-living',
    name: '智能扫拖一体机',
    price: '¥1899',
    tag: '智能家电',
    summary: '支持自动扫拖与远程控制。',
    specs: ['自动扫拖', '地图规划', '远程控制'],
    highlights: ['测评感强', '家庭刚需', '高客单价']
  },
  {
    id: 'smart-kitchen',
    storeId: 'smart-living',
    name: '多功能空气炸锅',
    price: '¥599',
    tag: '厨房热销',
    summary: '日常做菜和轻食搭配都合适。',
    specs: ['5L 容量', '触控面板', '多种菜单'],
    highlights: ['常见场景容易演示', '价格友好', '适合搭配食谱']
  },
  {
    id: 'snack-gift',
    storeId: 'snack-box',
    name: '节日零食礼盒',
    price: '¥158',
    tag: '礼盒爆款',
    summary: '整合多款热门零食，适合送礼。',
    specs: ['12 款零食', '礼盒包装', '支持祝福卡'],
    highlights: ['视觉强', '礼盒氛围足', '分享性好']
  },
  {
    id: 'snack-mix',
    storeId: 'snack-box',
    name: '追剧零食混合装',
    price: '¥89',
    tag: '快速下单',
    summary: '价格门槛低，适合日常回购。',
    specs: ['8 款搭配', '小包装', '便于分享'],
    highlights: ['快速转化', '搭配方便', '适合闪购']
  },
  {
    id: 'fresh-fruit',
    storeId: 'fresh-market',
    name: '当日鲜切水果盒',
    price: '¥39',
    tag: '同城速达',
    summary: '当日制作，适合下午茶与健康轻食。',
    specs: ['500g', '冰鲜配送', '当日制作'],
    highlights: ['新鲜感强', '履约时效好', '社区运营适配']
  },
  {
    id: 'fresh-pack',
    storeId: 'fresh-market',
    name: '家常轻食套餐',
    price: '¥96',
    tag: '回购款',
    summary: '沙拉、谷物与轻食搭配组合。',
    specs: ['3 人食', '当日配送', '内含谷物'],
    highlights: ['复购频次高', '搭配清晰', '客群明确']
  }
]

const fallbackCategory = {
  id: 'fallback-category',
  name: '默认分类',
  tag: '暂无分类',
  status: '暂无更多数据',
  focus: '暂无分类关键词',
  linkText: '返回首页',
  summary: '未找到对应的分类信息。',
  recommendation: '可以从首页重新选择分类。'
}

const fallbackStore = {
  id: 'fallback-store',
  categoryId: 'fallback-category',
  name: '默认店铺',
  tag: '暂无标签',
  status: '暂无更多数据',
  area: '默认区域',
  linkText: '返回分类',
  summary: '未找到对应的店铺信息。',
  recommendation: '可以重新选择店铺查看。',
  notice: '后续可以继续接入真实数据。',
  highlights: ['暂无对应店铺', '保留详情页占位', '支持后续对接接口']
}

const fallbackProduct = {
  id: 'fallback-product',
  storeId: 'fallback-store',
  name: '默认商品',
  price: '¥0',
  tag: '暂无标签',
  summary: '未找到对应的商品信息。',
  specs: ['暂无规格', '等待补充'],
  highlights: ['暂无对应商品', '保留商品页占位', '支持后续接入真实数据']
}

function getCategoryById(id) {
  const category = recommendedCategories.find((item) => item.id === id)
  return category || fallbackCategory
}

function getStoresByCategoryId(categoryId) {
  const categoryStores = stores.filter((item) => item.categoryId === categoryId)
  return categoryStores.length ? categoryStores : [fallbackStore]
}

function getAllStores() {
  return stores.length ? stores : [fallbackStore]
}

function getStoreById(id) {
  const store = stores.find((item) => item.id === id)
  return store || fallbackStore
}

function getProductsByStoreId(storeId) {
  const matchedProducts = demoProducts.filter((item) => item.storeId === storeId)
  return matchedProducts.length ? matchedProducts : [fallbackProduct]
}

function getProductById(id) {
  const product = demoProducts.find((item) => item.id === id)
  return product || fallbackProduct
}

module.exports = {
  recommendedCategories,
  fallbackCategory,
  fallbackStore,
  fallbackProduct,
  getCategoryById,
  getAllStores,
  getStoresByCategoryId,
  getStoreById,
  getProductsByStoreId,
  getProductById
}
